require("dotenv").config();

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Product = require("../src/model/product.model");

const args = new Set(process.argv.slice(2));
const apply = args.has("--apply");
const sourcePath = path.resolve(__dirname, "../../dataset/products_200.json");
const backupDir = path.resolve(__dirname, "../backups");

const slugify = (value) => String(value || "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const toStatus = (value, stock) => {
  if (Number(stock || 0) <= 0 || value === "Out of Stock") return "Out of Stock";
  if (Number(stock || 0) <= 5 || value === "Limited Stock") return "Low Stock";
  return "In Stock";
};

const toProductUpdate = (item) => {
  const stock = item.price_status === "Out of Stock" ? 0 : 10;
  const gallery = [...new Set([
    item.primary_image_url,
    ...(Array.isArray(item.additional_image_urls) ? item.additional_image_urls : []),
  ].filter(Boolean))];

  return {
    datasetProductId: item.product_id,
    name: item.product_name,
    description: item.short_description || item.product_name,
    detailedDescription: item.technical_specifications || item.short_description || item.product_name,
    price: Number(item.selling_price),
    mrp: Number(item.mrp),
    currency: item.currency || "INR",
    category: item.category,
    subcategory: item.subcategory,
    brand: item.brand,
    manufacturer: item.manufacturer,
    modelNumber: item.model_number,
    sku: item.sku,
    slug: slugify(`${item.brand}-${item.product_name}-${item.model_number}`),
    imageUrl: item.primary_image_url,
    gallery,
    imageSource: item.image_source,
    imageVerified: item.image_verified === true,
    imageCollectedAt: item.image_collected_at ? new Date(item.image_collected_at) : undefined,
    imageQualityScore: item.derived?.image_quality_score,
    specifications: item.specifications || {},
    keyFeatures: item.key_features || [],
    colors: item.color && item.color !== "Standard" ? [item.color] : [],
    variants: item.variant && item.variant !== "Standard" ? [{ name: item.variant }] : [],
    warranty: item.warranty,
    tags: [item.brand, item.category, item.subcategory].filter(Boolean),
    sourcePlatform: item.source_platform,
    sourceProductUrl: item.product_url,
    dataCollectedAt: item.data_collected_at ? new Date(item.data_collected_at) : undefined,
    datasetQualityScore: item.data_quality_score,
    rating: Number(item.rating || 0),
    numReviews: Number(item.review_count || 0),
    stock,
    availabilityStatus: toStatus(item.price_status, stock),
    discountPercentage: Number(item.discount_percentage || 0),
    featured: Number(item.derived?.quality_score || 0) >= 85,
  };
};

const findSource = (existing, source, index) => {
  const byId = existing.find((item) => item.datasetProductId === source.product_id);
  if (byId) return byId;
  const bySku = existing.find((item) => item.sku && item.sku === source.sku);
  if (bySku) return bySku;
  const byName = existing.find((item) => item.name === source.product_name);
  if (byName) return byName;
  return existing[index];
};

async function main() {
  const source = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
  if (!Array.isArray(source) || source.length === 0) throw new Error("Source dataset is empty");
  if (!source.every((item) => item.product_id && item.product_name && item.sku && item.primary_image_url)) {
    throw new Error("Every source record must have product_id, product_name, sku, and primary_image_url");
  }
  if (source.some((item) => Number(item.selling_price) > Number(item.mrp))) {
    throw new Error("Source contains selling prices above MRP");
  }

  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is not configured");
  await mongoose.connect(process.env.MONGO_URI);
  const existing = await Product.find({}).lean();

  const operations = [];
  const usedIds = new Set();
  const plan = source.map((item, index) => {
    const target = findSource(existing, item, index);
    if (target?._id) usedIds.add(String(target._id));
    const update = toProductUpdate(item);
    operations.push(target?._id
      ? { updateOne: { filter: { _id: target._id }, update: { $set: update } } }
      : { updateOne: { filter: { datasetProductId: item.product_id }, update: { $set: update }, upsert: true } });
    return { source: item.product_id, target: target?._id ? String(target._id) : "new", name: item.product_name };
  });

  const report = {
    mode: apply ? "apply" : "dry-run",
    existingProducts: existing.length,
    sourceProducts: source.length,
    plannedUpdates: plan.filter((item) => item.target !== "new").length,
    plannedInserts: plan.filter((item) => item.target === "new").length,
    untouchedExistingProducts: existing.filter((item) => !usedIds.has(String(item._id))).length,
    categories: [...new Set(source.map((item) => item.category))].sort(),
    sample: plan.slice(0, 10),
  };

  if (apply) {
    fs.mkdirSync(backupDir, { recursive: true });
    const backupPath = path.join(backupDir, `products-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
    fs.writeFileSync(backupPath, JSON.stringify(existing, null, 2));
    const result = await Product.bulkWrite(operations, { ordered: false });
    report.backupPath = backupPath;
    report.result = {
      matched: result.matchedCount,
      modified: result.modifiedCount,
      upserted: result.upsertedCount,
    };
  }

  console.log(JSON.stringify(report, null, 2));
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(`Product migration ${apply ? "failed" : "dry-run failed"}:`, error.message);
  await mongoose.disconnect().catch(() => {});
  process.exitCode = 1;
});

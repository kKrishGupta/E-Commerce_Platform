require("dotenv").config();

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const connectDB = require("../src/config/db");
const Product = require("../src/model/product.model");

const datasetPath = path.resolve(__dirname, "../../dataset/products_200.json");

const asDate = (value) => (value ? new Date(value) : undefined);

const toStorefrontProduct = (item) => ({
  datasetProductId: item.product_id,
  name: item.product_name,
  description: item.short_description || item.technical_specifications || item.product_name,
  price: item.selling_price,
  category: item.category,
  imageUrl: item.primary_image_url,
  brand: item.brand,
  manufacturer: item.manufacturer,
  modelNumber: item.model_number,
  sku: item.sku,
  subcategory: item.subcategory,
  mrp: item.mrp,
  currency: item.currency || "INR",
  rating: item.rating,
  numReviews: item.review_count,
  stock: item.price_status === "Out of Stock" ? 0 : 10,
  specifications: item.specifications || {},
  keyFeatures: item.key_features || [],
  sourcePlatform: item.source_platform,
  sourceProductUrl: item.product_url,
  imageSource: item.image_source,
  imageVerified: item.image_verified === true,
  imageCollectedAt: asDate(item.image_collected_at),
  imageQualityScore: item.derived?.image_quality_score,
  dataCollectedAt: asDate(item.data_collected_at),
  datasetQualityScore: item.data_quality_score,
});

async function main() {
  const dataset = JSON.parse(fs.readFileSync(datasetPath, "utf8"));
  if (!Array.isArray(dataset) || dataset.length === 0) {
    throw new Error(`Dataset is empty or invalid: ${datasetPath}`);
  }

  const invalidImages = dataset.filter(
    (item) =>
      item.image_verified !== true ||
      !item.primary_image_url ||
      !/^https:\/\//i.test(item.primary_image_url)
  );
  if (invalidImages.length) {
    throw new Error(`${invalidImages.length} dataset records do not have a verified HTTPS image URL`);
  }

  await connectDB();

  const operations = dataset.map((item) => ({
    updateOne: {
      // Match imported records first, while also upgrading an older storefront
      // record that was created before datasetProductId was introduced.
      filter: {
        $or: [
          { datasetProductId: item.product_id },
          { sku: item.sku },
          { name: item.product_name },
        ],
      },
      update: { $set: toStorefrontProduct(item) },
      upsert: true,
    },
  }));

  const result = await Product.bulkWrite(operations, { ordered: false });
  console.log(`Imported ${dataset.length} real products with verified image URLs.`);
  console.log(JSON.stringify({
    matched: result.matchedCount,
    modified: result.modifiedCount,
    upserted: result.upsertedCount,
  }, null, 2));
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error("Dataset import failed:", error.message);
  await mongoose.disconnect().catch(() => {});
  process.exitCode = 1;
});

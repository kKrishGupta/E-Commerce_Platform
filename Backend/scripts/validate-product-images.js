const fs = require("fs");
const path = require("path");

const sourcePath = path.resolve(__dirname, "../../dataset/products_200.json");
const outputPath = path.resolve(__dirname, "../../dataset/image_validation_report.json");
const records = JSON.parse(fs.readFileSync(sourcePath, "utf8"));

const readUInt24 = (buffer, offset) => buffer.readUIntBE(offset, 3);

const getDimensions = (buffer, mime) => {
  if (mime.includes("png") && buffer.toString("ascii", 1, 4) === "PNG") {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  if (mime.includes("webp") && buffer.toString("ascii", 0, 4) === "RIFF") {
    if (buffer.toString("ascii", 8, 12) === "WEBP" && buffer.toString("ascii", 12, 16) === "VP8X") {
      return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
    }
  }
  if (mime.includes("jpeg") || mime.includes("jpg")) {
    let offset = 2;
    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) { offset += 1; continue; }
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
        return { width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5) };
      }
      offset += 2 + length;
    }
  }
  return null;
};

async function validate(item) {
  const result = { productId: item.product_id, productName: item.product_name, url: item.primary_image_url };
  try {
    const response = await fetch(item.primary_image_url, {
      headers: { "user-agent": "ShopNest-product-image-validator/1.0" },
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const mime = response.headers.get("content-type") || "";
    const bytes = Buffer.from(await response.arrayBuffer());
    const dimensions = getDimensions(bytes, mime);
    result.status = response.status;
    result.mime = mime;
    result.bytes = bytes.length;
    result.dimensions = dimensions;
    result.valid = response.ok && mime.startsWith("image/") && dimensions && dimensions.width >= 300 && dimensions.height >= 300;
    if (!result.valid) result.issue = "HTTP status, MIME type, dimensions, or image bytes failed validation";
  } catch (error) {
    result.valid = false;
    result.issue = error.message;
  }
  return result;
}

async function main() {
  const duplicateMap = new Map();
  for (const item of records) {
    const list = duplicateMap.get(item.primary_image_url) || [];
    list.push(item.product_id);
    duplicateMap.set(item.primary_image_url, list);
  }

  const results = [];
  for (const item of records) {
    results.push(await validate(item));
    process.stdout.write(`Validated ${results.length}/${records.length}\r`);
  }
  process.stdout.write("\n");

  const report = {
    generatedAt: new Date().toISOString(),
    total: records.length,
    valid: results.filter((item) => item.valid).length,
    invalid: results.filter((item) => !item.valid).length,
    duplicateImageGroups: [...duplicateMap.entries()]
      .filter(([, ids]) => ids.length > 1)
      .map(([url, productIds]) => ({ url, productIds })),
    unresolved: results.filter((item) => !item.valid),
    results,
  };
  fs.writeFileSync(outputPath, JSON.stringify(report, null, 2));
  console.log(JSON.stringify({
    total: report.total,
    valid: report.valid,
    invalid: report.invalid,
    duplicateImageGroups: report.duplicateImageGroups.length,
    report: outputPath,
  }, null, 2));
}

main().catch((error) => {
  console.error("Image validation failed:", error.message);
  process.exitCode = 1;
});

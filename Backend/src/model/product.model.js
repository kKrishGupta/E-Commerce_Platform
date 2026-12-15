const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
    // Fields imported from dataset/products_200.json. Keeping these alongside
    // the storefront fields makes the source image and product facts traceable.
    datasetProductId: { type: String, index: true },
    brand: { type: String, trim: true },
    manufacturer: { type: String, trim: true },
    modelNumber: { type: String, trim: true },
    sku: { type: String, trim: true, index: true },
    subcategory: { type: String, trim: true },
    mrp: { type: Number },
    currency: { type: String, default: "INR" },
    specifications: { type: mongoose.Schema.Types.Mixed },
    keyFeatures: [{ type: String }],
    slug: { type: String, index: true },
    detailedDescription: { type: String },
    gallery: [{ type: String }],
    colors: [{ type: String }],
    variants: [{ type: mongoose.Schema.Types.Mixed }],
    warranty: { type: String },
    tags: [{ type: String }],
    featured: { type: Boolean, default: false },
    availabilityStatus: { type: String, enum: ["In Stock", "Low Stock", "Out of Stock"] },
    discountPercentage: { type: Number, default: 0 },
    sourcePlatform: { type: String },
    sourceProductUrl: { type: String },
    imageSource: { type: String },
    imageVerified: { type: Boolean, default: false },
    imageCollectedAt: { type: Date },
    imageQualityScore: { type: Number },
    dataCollectedAt: { type: Date },
    datasetQualityScore: { type: Number },
    name:{
      type:String,
      required:true,
      trim:true,
    },
    description:{
      type:String,
      required:true,
    },
    price:{
      type:Number,
      required:true,
    },
    category:{
      type:String,
      required:true,
    },
    imageUrl:{
      type:String,
      required:true,
    },
    rating:{
      type:Number,
      default:0,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    numReviews:{
      type:Number,
      default:0,
    },

},{
  timestamps:true,
});

module.exports = mongoose.model("Product",productSchema);

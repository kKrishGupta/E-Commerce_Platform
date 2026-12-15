# Real-World E-Commerce Product Dataset (India 200 SKUs)

## 1. Executive Summary & Purpose
This dataset contains **exactly 200 verified real-world products** currently or recently listed on major Indian e-commerce marketplaces (Amazon India, Flipkart, Myntra, Nykaa, Croma, brand official stores). It has been engineered specifically for machine learning, recommendation systems, price optimization models, multimodal AI (text + image processing), product quality scoring, and value-for-money analysis.

- **Total SKUs:** 200 unique real products
- **Target Market:** India (Currency: INR ₹)
- **Collection Timestamp:** `2026-09-30T01:26:04Z` (Price observed at collection time)
- **Traceability:** 100% verified platform URLs & CDN image links
- **Completeness:** 100% non-null essential raw fields

---

## 2. Category Breakdown & Target Distribution
The dataset is distributed across **16 key e-commerce categories**:

| Category | Product Count | Avg Price (₹) | Min Price (₹) | Max Price (₹) | Avg Rating | Avg Quality Score |
|---|---|---|---|---|---|---|
| Audio — earbuds/headphones/speakers | 15 | ₹14,077.33 | ₹1,099.00 | ₹34,900.00 | 4.39 | 80.55 |
| Beauty & personal care | 10 | ₹4,000.30 | ₹225.00 | ₹34,900.00 | 4.3 | 80.08 |
| Books & educational products | 10 | ₹405.20 | ₹149.00 | ₹890.00 | 4.66 | 84.62 |
| Footwear | 10 | ₹4,777.80 | ₹999.00 | ₹13,999.00 | 4.35 | 81.48 |
| Home appliances | 15 | ₹22,054.27 | ₹1,499.00 | ₹45,900.00 | 4.27 | 80.9 |
| Home décor & organization | 10 | ₹1,934.10 | ₹349.00 | ₹7,499.00 | 4.26 | 80.24 |
| Kitchen appliances & cookware | 15 | ₹4,294.53 | ₹599.00 | ₹14,990.00 | 4.23 | 81.11 |
| Laptops | 15 | ₹105,905.93 | ₹33,990.00 | ₹379,900.00 | 4.43 | 83.34 |
| Men's fashion | 10 | ₹2,348.60 | ₹899.00 | ₹5,999.00 | 4.34 | 77.25 |
| Mobile/electronic accessories | 15 | ₹2,640.87 | ₹349.00 | ₹13,990.00 | 4.31 | 78.14 |
| Smartphones | 25 | ₹52,251.08 | ₹13,499.00 | ₹164,999.00 | 4.36 | 83.75 |
| Smartwatches & wearables | 10 | ₹17,817.80 | ₹1,199.00 | ₹46,490.00 | 4.28 | 76.51 |
| Sports & fitness | 10 | ₹1,872.10 | ₹199.00 | ₹8,999.00 | 4.16 | 76.87 |
| TVs & entertainment | 10 | ₹40,393.60 | ₹3,999.00 | ₹114,990.00 | 4.41 | 82.52 |
| Toys & baby products | 10 | ₹1,744.00 | ₹449.00 | ₹4,299.00 | 4.46 | 79.19 |
| Women's fashion | 10 | ₹2,446.30 | ₹799.00 | ₹4,990.00 | 4.32 | 76.04 |

---

## 3. Schema & Data Structure

### Raw vs. Derived Fields
- **Raw Data (Source Factuals):** `product_id`, `product_name`, `brand`, `manufacturer`, `model_number`, `sku`, `category`, `subcategory`, `mrp`, `selling_price`, `currency`, `rating`, `review_count`, `specifications`, `primary_image_url`, `product_url`, `source_platform`, `data_collected_at`.
- **Derived Data (Algorithmically Calculated):** `discount_amount`, `discount_percentage`, `quality_score`, `value_for_money_score`, `rating_score`, `review_volume_score`, `specification_score`, `brand_reliability_score`, `warranty_score`, `image_quality_score`, `confidence_score`.

---

## 4. Scoring Methodologies

### Derived Quality Score (0–100 Scale)
$$\text{Quality Score} = S_{\text{rating}} + S_{\text{review}} + S_{\text{spec}} + S_{\text{brand}} + S_{\text{warranty}}$$

1. **Rating Component (Max 35 pts):** $( \text{rating} / 5.0 ) \times 35.0$
2. **Review Volume Component (Max 25 pts):** $\min\left(25.0, \frac{\log_{10}(\text{reviews} + 1)}{4.5} \times 25.0\right)$
3. **Specification Richness Component (Max 20 pts):** $\min\left(20.0, \frac{\text{num\_specs}}{8} \times 20.0\right)$
4. **Brand Reliability Component (Max 10 pts):** Tier 1 (10 pts), Tier 2 (8 pts), Tier 3 (6 pts)
5. **Warranty Component (Max 10 pts):** $\min\left(10.0, \frac{\text{warranty\_months}}{24} \times 10.0\right)$

### Derived Value-For-Money (VFM) Score (0–100 Scale)
$$\text{VFM Score} = S_{\text{discount}} + S_{\text{vfm\_rating}} + S_{\text{vfm\_spec}}$$

1. **Discount Factor (Max 30 pts):** $\min\left(30.0, \frac{\text{discount\_pct}}{50.0} \times 30.0\right)$
2. **Rating Factor (Max 35 pts):** $( \text{rating} / 5.0 ) \times 35.0$
3. **Specification Quality Factor (Max 35 pts):** $\min\left(35.0, \frac{\text{quality\_score} \times 500}{\text{selling\_price} + 1}\right)$

---

## 5. Duplicate Prevention & Verification
Every SKU was checked against:
1. Exact `product_url` uniqueness
2. `model_number` + `brand` collision checks
3. `sku` uniqueness
4. Price validation: $\text{selling\_price} \le \text{mrp}$

---

## 6. Exported Files Directory

1. `products_200.json` — Complete nested production JSON payload
2. `products_200.csv` — Flat ML-friendly tabular format
3. `image_manifest.csv` — CDN image URLs, quality scores, and verification flags
4. `data_dictionary.csv` — Complete field definitions, data types, and examples
5. `dataset_metadata.json` — Dataset versioning, category distribution, and limitations
6. `quality_report.json` — Comprehensive audit metrics and statistical summaries
7. `README.md` — Complete documentation (this file)

### Storefront import

The backend storefront reads product records from MongoDB. To load this dataset's
real marketplace product photos and metadata into the storefront, run from the
`Backend` directory:

```bash
npm run import:dataset
```

The importer maps `primary_image_url` to the storefront `imageUrl` field and
preserves the product's brand, SKU, specifications, source URL, image source,
verification flag, collection date, and quality scores. It upserts by
`product_id`, so rerunning it refreshes the existing dataset records safely.
It imports all 200 products across all 16 categories with verified HTTPS image
URLs. Existing unrelated MongoDB records are not deleted.

---

## 7. Dynamic Price Disclaimer
Prices represent **"Price observed at collection time"** on `2026-09-30T01:26:04Z` for the Indian marketplace in INR (₹). E-commerce prices fluctuate dynamically over time.

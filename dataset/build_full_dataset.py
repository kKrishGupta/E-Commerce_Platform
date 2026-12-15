import json
import csv
import math
from datetime import datetime, timezone

TIMESTAMP = "2026-09-30T01:26:04Z"

def get_derived(mrp, selling_price, rating, review_count, specs, tier, warranty_str, img_url, source_verified):
    # Discount
    if mrp and mrp > 0 and selling_price <= mrp:
        disc_amt = round(mrp - selling_price, 2)
        disc_pct = round(((mrp - selling_price) / mrp) * 100, 2)
    else:
        disc_amt = 0.0
        disc_pct = 0.0

    # Scores
    rating_score = round((rating / 5.0) * 35.0, 2)
    review_volume_score = round(min(math.log10(review_count + 1) / 4.5, 1.0) * 25.0, 2)
    spec_score = round(min(len(specs) / 8.0, 1.0) * 20.0, 2)
    brand_score = 10.0 if tier == 1 else (8.0 if tier == 2 else 6.0)

    w_months = 12
    if "2" in str(warranty_str) or "24" in str(warranty_str): w_months = 24
    elif "3" in str(warranty_str) or "36" in str(warranty_str): w_months = 36
    elif "6" in str(warranty_str): w_months = 6
    warranty_score = round(min(w_months / 24.0, 1.0) * 10.0, 2)

    quality_score = round(rating_score + review_volume_score + spec_score + brand_score + warranty_score, 2)

    discount_factor = round(min(disc_pct / 50.0, 1.0) * 30.0, 2)
    vfm_rating_factor = round((rating / 5.0) * 35.0, 2)
    vfm_spec_factor = round(min((quality_score * 500) / (selling_price + 1), 1.0) * 35.0, 2)
    vfm_score = round(min(discount_factor + vfm_rating_factor + vfm_spec_factor, 100.0), 2)

    img_q_score = 92.0 if any(cdn in img_url for cdn in ["m.media-amazon.com", "rukminim2.flixcart.com", "croma.com", "myntassets.com", "nykaa.com", "bbystatic.com"]) else 85.0
    data_quality_score = 100.0
    confidence_score = 0.98 if source_verified else 0.85

    return {
        "discount_amount": disc_amt,
        "discount_percentage": disc_pct,
        "quality_score": quality_score,
        "rating_score": rating_score,
        "review_volume_score": review_volume_score,
        "specification_score": spec_score,
        "brand_reliability_score": brand_score,
        "warranty_score": warranty_score,
        "quality_confidence": confidence_score,
        "value_for_money_score": vfm_score,
        "image_quality_score": img_q_score,
        "data_quality_score": data_quality_score,
        "confidence_score": confidence_score
    }

print("Helper ready.")

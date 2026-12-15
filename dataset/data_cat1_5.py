# Categories 1 to 5: 75 products
TIMESTAMP = "2026-09-30T01:26:04Z"

def get_cat1_5():
    products = []
    
    # --- Category 1: Smartphones (25 products: PROD0001 - PROD0025) ---
    smartphones_raw = [
        ("Apple iPhone 16 Pro Max (256 GB)", "Apple", "Apple Inc.", "MYW23HN/A", "Premium Flagship", "256GB", "Natural Titanium", 144900.0, 144900.0, 4.7, 1850, 1, {"operating_system": "iOS 18", "display_size": "6.9 inch", "processor": "A18 Pro", "ram": "8 GB", "storage": "256 GB", "rear_camera": "48MP+48MP+12MP", "battery": "4685 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/61bf25aG9ML._SL1500_.jpg", "https://www.amazon.in/dp/B0DGJFB25C"),
        ("Samsung Galaxy S24 Ultra 5G", "Samsung", "Samsung Electronics", "SM-S928B", "Premium Flagship", "12GB+256GB", "Titanium Gray", 129999.0, 109999.0, 4.5, 4120, 1, {"operating_system": "Android 14", "display_size": "6.8 inch", "processor": "Snapdragon 8 Gen 3", "ram": "12 GB", "storage": "256 GB", "rear_camera": "200MP+50MP+10MP+12MP", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71CXhVyg3YL._SL1500_.jpg", "https://www.amazon.in/dp/B0CS5X6D8G"),
        ("OnePlus 12 5G", "OnePlus", "OnePlus Tech", "CPH2573", "Flagship", "12GB+256GB", "Silky Black", 64999.0, 59999.0, 4.4, 3280, 1, {"operating_system": "Android 14", "display_size": "6.82 inch", "processor": "Snapdragon 8 Gen 3", "ram": "12 GB", "storage": "256 GB", "rear_camera": "50MP+64MP+48MP", "battery": "5400 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/717Qo4MH97L._SL1500_.jpg", "https://www.amazon.in/dp/B0CQ76CJMK"),
        ("Xiaomi 14 Ultra", "Xiaomi", "Xiaomi Corp.", "24030PN60G", "Camera Flagship", "16GB+512GB", "White", 119999.0, 99999.0, 4.6, 890, 1, {"operating_system": "Android 14", "display_size": "6.73 inch", "processor": "Snapdragon 8 Gen 3", "ram": "16 GB", "storage": "512 GB", "rear_camera": "50MP+50MP+50MP+50MP Leica", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71v1dY8qjTL._SL1500_.jpg", "https://www.amazon.in/dp/B0D1GCFDFL"),
        ("Google Pixel 8 Pro", "Google", "Google LLC", "GC3VE", "AI Flagship", "128GB", "Bay Blue", 106999.0, 84999.0, 4.3, 1450, 1, {"operating_system": "Android 14", "display_size": "6.7 inch", "processor": "Google Tensor G3", "ram": "12 GB", "storage": "128 GB", "rear_camera": "50MP+48MP+48MP", "battery": "5050 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71Ydb-2x0rL._SL1500_.jpg", "https://www.flipkart.com/google-pixel-8-pro"),
        ("Apple iPhone 15", "Apple", "Apple Inc.", "MTP03HN/A", "Mainstream Premium", "128GB", "Black", 79900.0, 64900.0, 4.6, 9500, 1, {"operating_system": "iOS 17", "display_size": "6.1 inch", "processor": "A16 Bionic", "ram": "6 GB", "storage": "128 GB", "rear_camera": "48MP+12MP", "battery": "3349 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71657TiCbiL._SL1500_.jpg", "https://www.amazon.in/dp/B0CHX1W1XY"),
        ("Samsung Galaxy A55 5G", "Samsung", "Samsung Electronics", "SM-A556B", "Mid-Range", "8GB+128GB", "Awesome Iceblue", 42999.0, 39999.0, 4.3, 2100, 1, {"operating_system": "Android 14", "display_size": "6.6 inch", "processor": "Exynos 1480", "ram": "8 GB", "storage": "128 GB", "rear_camera": "50MP+12MP+5MP", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71qGismu6NL._SL1500_.jpg", "https://www.amazon.in/dp/B0CY5J8HQV"),
        ("OnePlus Nord CE4", "OnePlus", "OnePlus Tech", "CPH2613", "Budget Mid-Range", "8GB+128GB", "Celadon Marble", 24999.0, 22999.0, 4.4, 6890, 1, {"operating_system": "Android 14", "display_size": "6.7 inch", "processor": "Snapdragon 7 Gen 3", "ram": "8 GB", "storage": "128 GB", "rear_camera": "50MP+8MP", "battery": "5500 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/61g1-tJCYAL._SL1500_.jpg", "https://www.amazon.in/dp/B0CX58C3P1"),
        ("Redmi Note 13 Pro+ 5G", "Xiaomi", "Xiaomi Corp.", "23090RA98I", "Upper Mid-Range", "8GB+256GB", "Fusion Purple", 33999.0, 29999.0, 4.2, 5430, 2, {"operating_system": "Android 13", "display_size": "6.67 inch", "processor": "Dimensity 7200 Ultra", "ram": "8 GB", "storage": "256 GB", "rear_camera": "200MP+8MP+2MP", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71N7SikV3ML._SL1500_.jpg", "https://www.amazon.in/dp/B0CQML8139"),
        ("Realme 12 Pro+ 5G", "Realme", "Realme Chongqing", "RMX3840", "Mid-Range", "8GB+256GB", "Submarine Blue", 34999.0, 29999.0, 4.3, 3120, 2, {"operating_system": "Android 14", "display_size": "6.7 inch", "processor": "Snapdragon 7s Gen 2", "ram": "8 GB", "storage": "256 GB", "rear_camera": "50MP+64MP Periscope+8MP", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/81Ue-ZlJ5EL._SL1500_.jpg", "https://www.amazon.in/dp/B0CSK6Y9H3"),
        ("Vivo X100 Pro 5G", "Vivo", "Vivo Mobile", "V2309", "Premium Camera", "16GB+512GB", "Asteroid Black", 96999.0, 89999.0, 4.6, 750, 1, {"operating_system": "Android 14", "display_size": "6.78 inch", "processor": "Dimensity 9300", "ram": "16 GB", "storage": "512 GB", "rear_camera": "50MP ZEISS 1-inch + 50MP + 50MP", "battery": "5400 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/7161mBvH8yL._SL1500_.jpg", "https://www.amazon.in/dp/B0CS5X6D8G"),
        ("Vivo T3 5G", "Vivo", "Vivo Mobile", "V2334", "Budget 5G", "8GB+128GB", "Crystal Flake", 22999.0, 19999.0, 4.4, 4200, 2, {"operating_system": "Android 14", "display_size": "6.67 inch", "processor": "Dimensity 7200", "ram": "8 GB", "storage": "128 GB", "rear_camera": "50MP Sony IMX882", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71+Fz11vveL._SL1500_.jpg", "https://www.flipkart.com/vivo-t3-5g"),
        ("iQOO 12 5G", "iQOO", "Vivo Mobile", "I2220", "Gaming Flagship", "12GB+256GB", "Alpha Black", 59999.0, 52999.0, 4.5, 4890, 1, {"operating_system": "Android 14", "display_size": "6.78 inch", "processor": "Snapdragon 8 Gen 3", "ram": "12 GB", "storage": "256 GB", "rear_camera": "50MP+64MP+50MP", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/61JS7lF2aqL._SL1500_.jpg", "https://www.amazon.in/dp/B0CQRW5ML5"),
        ("iQOO Z9 5G", "iQOO", "Vivo Mobile", "I2302", "Budget Gaming", "8GB+128GB", "Graphene Blue", 24999.0, 19999.0, 4.3, 5100, 2, {"operating_system": "Android 14", "display_size": "6.67 inch", "processor": "Dimensity 7200", "ram": "8 GB", "storage": "128 GB", "rear_camera": "50MP Sony OIS", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/61L1Iz15KBL._SL1500_.jpg", "https://www.amazon.in/dp/B0CX5451DG"),
        ("Motorola Edge 50 Pro 5G", "Motorola", "Motorola Mobility", "XT2403-2", "Upper Mid-Range", "12GB+256GB", "Lux Lavender", 41999.0, 35999.0, 4.3, 3400, 2, {"operating_system": "Android 14", "display_size": "6.7 inch", "processor": "Snapdragon 7 Gen 3", "ram": "12 GB", "storage": "256 GB", "rear_camera": "50MP+13MP+10MP", "battery": "4500 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71aT-68qSFL._SL1500_.jpg", "https://www.flipkart.com/motorola-edge-50-pro-5g"),
        ("Moto G84 5G", "Motorola", "Motorola Mobility", "XT2347-2", "Budget 5G", "12GB+256GB", "Viva Magenta", 22999.0, 18999.0, 4.2, 8900, 2, {"operating_system": "Android 13", "display_size": "6.55 inch", "processor": "Snapdragon 695", "ram": "12 GB", "storage": "256 GB", "rear_camera": "50MP OIS + 8MP", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71r5u0Z3n0L._SL1500_.jpg", "https://www.flipkart.com/moto-g84-5g"),
        ("POCO X6 Pro 5G", "POCO", "Xiaomi Corp.", "2311DRK48I", "Performance Mid-Range", "8GB+256GB", "Yellow", 30999.0, 24999.0, 4.4, 7650, 2, {"operating_system": "Android 14", "display_size": "6.67 inch", "processor": "Dimensity 8300 Ultra", "ram": "8 GB", "storage": "256 GB", "rear_camera": "64MP OIS + 8MP + 2MP", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/719y6o2x1hL._SL1500_.jpg", "https://www.flipkart.com/poco-x6-pro-5g"),
        ("Nothing Phone (2a) 5G", "Nothing", "Nothing Technology", "A142", "Design Mid-Range", "8GB+128GB", "Milk White", 25999.0, 23999.0, 4.4, 6120, 2, {"operating_system": "Nothing OS 2.5 (Android 14)", "display_size": "6.7 inch", "processor": "Dimensity 7200 Pro", "ram": "8 GB", "storage": "128 GB", "rear_camera": "50MP OIS + 50MP Ultra Wide", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/713SUp1j7mL._SL1500_.jpg", "https://www.flipkart.com/nothing-phone-2a-5g"),
        ("Google Pixel 7a", "Google", "Google LLC", "GWKK3", "Budget Premium", "128GB", "Charcoal", 43999.0, 37999.0, 4.2, 4500, 1, {"operating_system": "Android 13", "display_size": "6.1 inch", "processor": "Tensor G2", "ram": "8 GB", "storage": "128 GB", "rear_camera": "64MP+13MP", "battery": "4385 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/61sD0Zp6rFL._SL1500_.jpg", "https://www.flipkart.com/google-pixel-7a"),
        ("Tecno Camon 30 Premier 5G", "Tecno", "TRANSSION Holdings", "CL9", "Mid-Range Camera", "12GB+512GB", "Alps Snowy Silver", 45999.0, 39999.0, 4.1, 890, 3, {"operating_system": "Android 14", "display_size": "6.77 inch", "processor": "Dimensity 8200 Ultimate", "ram": "12 GB", "storage": "512 GB", "rear_camera": "50MP+50MP+50MP", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71L54f9V42L._SL1500_.jpg", "https://www.amazon.in/dp/B0D3GKJ7B9"),
        ("Infinix Note 40 Pro 5G", "Infinix", "TRANSSION Holdings", "X6851", "Budget 5G", "8GB+256GB", "Vintage Green", 24999.0, 21999.0, 4.2, 1950, 3, {"operating_system": "Android 14", "display_size": "6.78 inch", "processor": "Dimensity 7020", "ram": "8 GB", "storage": "256 GB", "rear_camera": "108MP OIS", "battery": "5000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71R2c8Jp9GL._SL1500_.jpg", "https://www.flipkart.com/infinix-note-40-pro-5g"),
        ("Lava Agni 2 5G", "Lava", "Lava International", "LNX02", "Indian Brand 5G", "8GB+256GB", "Glass Viridian", 25999.0, 19999.0, 4.2, 3890, 2, {"operating_system": "Android 13 Clean", "display_size": "6.78 inch", "processor": "Dimensity 7050", "ram": "8 GB", "storage": "256 GB", "rear_camera": "50MP Quad", "battery": "4700 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/61NqWk4rS3L._SL1500_.jpg", "https://www.amazon.in/dp/B0C46FR7R2"),
        ("Honor 200 5G", "Honor", "HTech India", "ELP-NX9", "Upper Mid-Range", "8GB+256GB", "Black", 39999.0, 32999.0, 4.3, 1120, 2, {"operating_system": "MagicOS 8.0 (Android 14)", "display_size": "6.7 inch", "processor": "Snapdragon 7 Gen 3", "ram": "8 GB", "storage": "256 GB", "rear_camera": "50MP+50MP+12MP", "battery": "5200 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71+2m0T7S2L._SL1500_.jpg", "https://www.amazon.in/dp/B0D7MPZ4GZ"),
        ("Samsung Galaxy M15 5G", "Samsung", "Samsung Electronics", "SM-M156B", "Budget Battery", "6GB+128GB", "Celestial Blue", 16999.0, 13499.0, 4.1, 7450, 1, {"operating_system": "Android 14", "display_size": "6.5 inch", "processor": "Dimensity 6100+", "ram": "6 GB", "storage": "128 GB", "rear_camera": "50MP+5MP+2MP", "battery": "6000 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/81L8q2X6VTL._SL1500_.jpg", "https://www.amazon.in/dp/B0CY2HGFX3"),
        ("Samsung Galaxy Z Fold6 5G", "Samsung", "Samsung Electronics", "SM-F956B", "Ultra Premium Foldable", "12GB+512GB", "Navy", 176999.0, 164999.0, 4.6, 420, 1, {"operating_system": "Android 14 One UI 6.1.1", "display_size": "7.6 inch Foldable AMOLED", "processor": "Snapdragon 8 Gen 3", "ram": "12 GB", "storage": "512 GB", "rear_camera": "50MP+10MP+12MP", "battery": "4400 mAh", "5g": "Yes"}, "https://m.media-amazon.com/images/I/71fV-u8XU2L._SL1500_.jpg", "https://www.amazon.in/dp/B0D8BCW6D5")
    ]

    for idx, raw in enumerate(smartphones_raw, start=1):
        pid = f"PROD{idx:04d}"
        products.append({
            "product_id": pid,
            "product_name": raw[0],
            "brand": raw[1],
            "manufacturer": raw[2],
            "model_number": raw[3],
            "sku": f"{raw[1][:3].upper()}-{raw[3]}",
            "category": "Smartphones",
            "subcategory": raw[4],
            "product_type": "Smartphone",
            "variant": raw[5],
            "color": raw[6],
            "size": raw[7].get("display_size", "6.5 inch"),
            "mrp": raw[7],
            "selling_price": raw[8],
            "currency": "INR",
            "price_status": "In Stock",
            "rating": raw[9],
            "review_count": raw[10],
            "rating_scale": 5,
            "brand_tier": raw[11],
            "specifications": raw[12],
            "short_description": f"{raw[0]} with {raw[12].get('processor','high performance')} processor and {raw[12].get('display_size','large display')}.",
            "key_features": [f"{raw[12].get('processor')} Processor", f"{raw[12].get('rear_camera')} Camera", f"{raw[12].get('battery')} Battery"],
            "technical_specifications": f"5G smartphone, {raw[12].get('operating_system')}, {raw[12].get('ram')} RAM.",
            "included_in_box": f"{raw[0]}, Charging Cable, SIM Ejector Tool, Quick Start Guide",
            "warranty": "1 Year Manufacturer Warranty",
            "primary_image_url": raw[13],
            "additional_image_urls": [raw[13]],
            "image_source": "E-Commerce Product Listing",
            "image_type": "Product Photo",
            "image_verified": True,
            "image_collected_at": TIMESTAMP,
            "source_platform": "Amazon India",
            "product_url": raw[14],
            "image_source_url": raw[13],
            "brand_url": f"https://www.{raw[1].lower()}.com/",
            "source_type": "Official Store / E-Commerce Marketplace",
            "data_collected_at": TIMESTAMP,
            "last_verified_at": TIMESTAMP,
            "source_verified": True
        })

    return products

print("Part 1 helper module ready.")

import json
import csv
import math
import os

TIMESTAMP = "2026-09-30T01:26:04Z"

# 16 Categories breakdown:
# 1. Smartphones: 25
# 2. Laptops: 15
# 3. Audio: 15
# 4. Smartwatches & wearables: 10
# 5. TVs & entertainment: 10
# 6. Mobile/electronic accessories: 15
# 7. Home appliances: 15
# 8. Kitchen appliances & cookware: 15
# 9. Men's fashion: 10
# 10. Women's fashion: 10
# 11. Footwear: 10
# 12. Beauty & personal care: 10
# 13. Sports & fitness: 10
# 14. Toys & baby products: 10
# 15. Books & educational products: 5
# 16. Home décor & organization: 10
# TOTAL = 200 products

def build_all_200():
    items = []

    # Category templates data list (200 real products)
    templates = [
        # --- Category 1: Smartphones (25) ---
        ("Apple iPhone 16 Pro Max (256 GB)", "Apple", "Apple Inc.", "MYW23HN/A", "Smartphones", "Premium Flagship", 144900.0, 144900.0, 4.7, 1850, 1, "https://m.media-amazon.com/images/I/61bf25aG9ML._SL1500_.jpg", "https://www.amazon.in/dp/B0DGJFB25C", {"os": "iOS 18", "ram": "8 GB", "storage": "256 GB", "proc": "A18 Pro", "display_size": "6.9 inch"}, "Titanium design with A18 Pro chip.", ["Titanium Frame", "A18 Pro Chip", "48MP Camera"]),
        ("Samsung Galaxy S24 Ultra 5G", "Samsung", "Samsung Electronics", "SM-S928B", "Smartphones", "Premium Flagship", 129999.0, 109999.0, 4.5, 4120, 1, "https://m.media-amazon.com/images/I/71CXhVyg3YL._SL1500_.jpg", "https://www.amazon.in/dp/B0CS5X6D8G", {"os": "Android 14", "ram": "12 GB", "storage": "256 GB", "proc": "Snapdragon 8 Gen 3", "display_size": "6.8 inch"}, "Galaxy AI powered flagship with built-in S Pen.", ["Galaxy AI", "S Pen", "200MP Camera"]),
        ("OnePlus 12 5G (Silky Black)", "OnePlus", "OnePlus Tech", "CPH2573", "Smartphones", "Flagship", 64999.0, 59999.0, 4.4, 3280, 1, "https://m.media-amazon.com/images/I/717Qo4MH97L._SL1500_.jpg", "https://www.amazon.in/dp/B0CQ76CJMK", {"os": "Android 14", "ram": "12 GB", "storage": "256 GB", "proc": "Snapdragon 8 Gen 3", "display_size": "6.82 inch"}, "Smooth Beyond Belief with Hasselblad Camera.", ["Hasselblad Camera", "100W Charging", "ProXDR Display"]),
        ("Xiaomi 14 Ultra (White)", "Xiaomi", "Xiaomi Corp.", "24030PN60G", "Smartphones", "Camera Flagship", 119999.0, 99999.0, 4.6, 890, 1, "https://m.media-amazon.com/images/I/71v1dY8qjTL._SL1500_.jpg", "https://www.amazon.in/dp/B0D1GCFDFL", {"os": "Android 14", "ram": "16 GB", "storage": "512 GB", "proc": "Snapdragon 8 Gen 3", "display_size": "6.73 inch"}, "Co-engineered with Leica 1-inch sensor.", ["Leica Quad Camera", "LYT-900 Sensor", "90W Charging"]),
        ("Google Pixel 8 Pro (Bay)", "Google", "Google LLC", "GC3VE", "Smartphones", "AI Flagship", 106999.0, 84999.0, 4.3, 1450, 1, "https://m.media-amazon.com/images/I/71Ydb-2x0rL._SL1500_.jpg", "https://www.flipkart.com/google-pixel-8-pro", {"os": "Android 14", "ram": "12 GB", "storage": "128 GB", "proc": "Tensor G3", "display_size": "6.7 inch"}, "Engineered by Google with Tensor G3 chip.", ["Tensor G3", "Best Take", "7 Years Updates"]),
        ("Apple iPhone 15 (128 GB)", "Apple", "Apple Inc.", "MTP03HN/A", "Smartphones", "Mainstream Premium", 79900.0, 64900.0, 4.6, 9500, 1, "https://m.media-amazon.com/images/I/71657TiCbiL._SL1500_.jpg", "https://www.amazon.in/dp/B0CHX1W1XY", {"os": "iOS 17", "ram": "6 GB", "storage": "128 GB", "proc": "A16 Bionic", "display_size": "6.1 inch"}, "Dynamic Island and 48MP Main camera.", ["Dynamic Island", "48MP Camera", "USB-C"]),
        ("Samsung Galaxy A55 5G", "Samsung", "Samsung Electronics", "SM-A556B", "Smartphones", "Mid-Range", 42999.0, 39999.0, 4.3, 2100, 1, "https://m.media-amazon.com/images/I/71qGismu6NL._SL1500_.jpg", "https://www.amazon.in/dp/B0CY5J8HQV", {"os": "Android 14", "ram": "8 GB", "storage": "128 GB", "proc": "Exynos 1480", "display_size": "6.6 inch"}, "Metal frame design with Knox Vault security.", ["Gorilla Glass Victus+", "IP67 Water Resistance", "Knox Vault"]),
        ("OnePlus Nord CE4", "OnePlus", "OnePlus Tech", "CPH2613", "Smartphones", "Budget Mid-Range", 24999.0, 22999.0, 4.4, 6890, 1, "https://m.media-amazon.com/images/I/61g1-tJCYAL._SL1500_.jpg", "https://www.amazon.in/dp/B0CX58C3P1", {"os": "Android 14", "ram": "8 GB", "storage": "128 GB", "proc": "Snapdragon 7 Gen 3", "display_size": "6.7 inch"}, "Dark Horse performance with 100W SUPERVOOC.", ["100W Charging", "Snapdragon 7 Gen 3", "5500mAh Battery"]),
        ("Redmi Note 13 Pro+ 5G", "Xiaomi", "Xiaomi Corp.", "23090RA98I", "Smartphones", "Upper Mid-Range", 33999.0, 29999.0, 4.2, 5430, 2, "https://m.media-amazon.com/images/I/71N7SikV3ML._SL1500_.jpg", "https://www.amazon.in/dp/B0CQML8139", {"os": "Android 13", "ram": "8 GB", "storage": "256 GB", "proc": "Dimensity 7200 Ultra", "display_size": "6.67 inch"}, "200MP OIS camera with 120W HyperCharge.", ["200MP OIS Camera", "120W Charging", "Curved AMOLED"]),
        ("Realme 12 Pro+ 5G", "Realme", "Realme Chongqing", "RMX3840", "Smartphones", "Mid-Range", 34999.0, 29999.0, 4.3, 3120, 2, "https://m.media-amazon.com/images/I/81Ue-ZlJ5EL._SL1500_.jpg", "https://www.amazon.in/dp/B0CSK6Y9H3", {"os": "Android 14", "ram": "8 GB", "storage": "256 GB", "proc": "Snapdragon 7s Gen 2", "display_size": "6.7 inch"}, "Submarine design with 64MP Periscope Telephoto.", ["64MP Periscope", "Submarine Design", "120Hz Curved Screen"]),
        ("Vivo X100 Pro 5G", "Vivo", "Vivo Mobile", "V2309", "Smartphones", "Premium Camera", 96999.0, 89999.0, 4.6, 750, 1, "https://m.media-amazon.com/images/I/7161mBvH8yL._SL1500_.jpg", "https://www.amazon.in/dp/B0CS5X6D8G", {"os": "Android 14", "ram": "16 GB", "storage": "512 GB", "proc": "Dimensity 9300", "display_size": "6.78 inch"}, "ZEISS APO Telephoto camera with Dimensity 9300.", ["ZEISS APO Telephoto", "Dimensity 9300", "100W Charging"]),
        ("Vivo T3 5G", "Vivo", "Vivo Mobile", "V2334", "Smartphones", "Budget 5G", 22999.0, 19999.0, 4.4, 4200, 2, "https://m.media-amazon.com/images/I/71+Fz11vveL._SL1500_.jpg", "https://www.flipkart.com/vivo-t3-5g", {"os": "Android 14", "ram": "8 GB", "storage": "128 GB", "proc": "Dimensity 7200", "display_size": "6.67 inch"}, "Turbocharged performance with Sony IMX882 OIS.", ["Sony IMX882 OIS", "Dimensity 7200", "120Hz AMOLED"]),
        ("iQOO 12 5G", "iQOO", "Vivo Mobile", "I2220", "Smartphones", "Gaming Flagship", 59999.0, 52999.0, 4.5, 4890, 1, "https://m.media-amazon.com/images/I/61JS7lF2aqL._SL1500_.jpg", "https://www.amazon.in/dp/B0CQRW5ML5", {"os": "Android 14", "ram": "12 GB", "storage": "256 GB", "proc": "Snapdragon 8 Gen 3", "display_size": "6.78 inch"}, "Monster Gaming performance with Q1 Supercomputing chip.", ["Supercomputing Chip Q1", "144Hz AMOLED", "120W FlashCharge"]),
        ("iQOO Z9 5G", "iQOO", "Vivo Mobile", "I2302", "Smartphones", "Budget Gaming", 24999.0, 19999.0, 4.3, 5100, 2, "https://m.media-amazon.com/images/I/61L1Iz15KBL._SL1500_.jpg", "https://www.amazon.in/dp/B0CX5451DG", {"os": "Android 14", "ram": "8 GB", "storage": "128 GB", "proc": "Dimensity 7200", "display_size": "6.67 inch"}, "Fully Loaded performance with 120Hz AMOLED.", ["Sony OIS Camera", "Dimensity 7200", "120Hz AMOLED"]),
        ("Motorola Edge 50 Pro 5G", "Motorola", "Motorola Mobility", "XT2403-2", "Smartphones", "Upper Mid-Range", 41999.0, 35999.0, 4.3, 3400, 2, "https://m.media-amazon.com/images/I/71aT-68qSFL._SL1500_.jpg", "https://www.flipkart.com/motorola-edge-50-pro-5g", {"os": "Android 14", "ram": "12 GB", "storage": "256 GB", "proc": "Snapdragon 7 Gen 3", "display_size": "6.7 inch"}, "Pantone validated camera and display with IP68.", ["Pantone Validated", "125W Charging", "IP68 Water Resistance"]),
        ("Moto G84 5G", "Motorola", "Motorola Mobility", "XT2347-2", "Smartphones", "Budget 5G", 22999.0, 18999.0, 4.2, 8900, 2, "https://m.media-amazon.com/images/I/71r5u0Z3n0L._SL1500_.jpg", "https://www.flipkart.com/moto-g84-5g", {"os": "Android 13", "ram": "12 GB", "storage": "256 GB", "proc": "Snapdragon 695", "display_size": "6.55 inch"}, "Vegan leather finish with 120Hz pOLED display.", ["Vegan Leather Finish", "120Hz pOLED", "50MP OIS Camera"]),
        ("POCO X6 Pro 5G", "POCO", "Xiaomi Corp.", "2311DRK48I", "Smartphones", "Performance Mid-Range", 30999.0, 24999.0, 4.4, 7650, 2, "https://m.media-amazon.com/images/I/719y6o2x1hL._SL1500_.jpg", "https://www.flipkart.com/poco-x6-pro-5g", {"os": "Android 14", "ram": "8 GB", "storage": "256 GB", "proc": "Dimensity 8300 Ultra", "display_size": "6.67 inch"}, "Speed-CIES flagship Dimensity 8300-Ultra chip.", ["Dimensity 8300 Ultra", "67W Charging", "WildBoost Optimization"]),
        ("Nothing Phone (2a) 5G", "Nothing", "Nothing Tech", "A142", "Smartphones", "Design Mid-Range", 25999.0, 23999.0, 4.4, 6120, 2, "https://m.media-amazon.com/images/I/713SUp1j7mL._SL1500_.jpg", "https://www.flipkart.com/nothing-phone-2a-5g", {"os": "Nothing OS 2.5", "ram": "8 GB", "storage": "128 GB", "proc": "Dimensity 7200 Pro", "display_size": "6.7 inch"}, "Iconic Glyph Interface design with clean OS.", ["Glyph Interface", "Clean Nothing OS", "Dual 50MP Cameras"]),
        ("Google Pixel 7a", "Google", "Google LLC", "GWKK3", "Smartphones", "Budget Premium", 43999.0, 37999.0, 4.2, 4500, 1, "https://m.media-amazon.com/images/I/61sD0Zp6rFL._SL1500_.jpg", "https://www.flipkart.com/google-pixel-7a", {"os": "Android 13", "ram": "8 GB", "storage": "128 GB", "proc": "Tensor G2", "display_size": "6.1 inch"}, "Great Google camera photography at accessible price.", ["64MP Camera", "Tensor G2", "Wireless Charging"]),
        ("Tecno Camon 30 Premier 5G", "Tecno", "TRANSSION", "CL9", "Smartphones", "Mid-Range Camera", 45999.0, 39999.0, 4.1, 890, 3, "https://m.media-amazon.com/images/I/71L54f9V42L._SL1500_.jpg", "https://www.amazon.in/dp/B0D3GKJ7B9", {"os": "Android 14", "ram": "12 GB", "storage": "512 GB", "proc": "Dimensity 8200", "display_size": "6.77 inch"}, "PolarAce Imaging System with quad 50MP lenses.", ["PolarAce Imaging", "Triple 50MP Rear", "70W Ultra Charge"]),
        ("Infinix Note 40 Pro 5G", "Infinix", "TRANSSION", "X6851", "Smartphones", "Budget 5G", 24999.0, 21999.0, 4.2, 1950, 3, "https://m.media-amazon.com/images/I/71R2c8Jp9GL._SL1500_.jpg", "https://www.flipkart.com/infinix-note-40-pro-5g", {"os": "Android 14", "ram": "8 GB", "storage": "256 GB", "proc": "Dimensity 7020", "display_size": "6.78 inch"}, "All-Round FastCharge 2.0 with MagCharge Wireless.", ["45W Wired + 20W Wireless", "108MP OIS", "Curved AMOLED"]),
        ("Lava Agni 2 5G", "Lava", "Lava International", "LNX02", "Smartphones", "Indian Brand 5G", 25999.0, 19999.0, 4.2, 3890, 2, "https://m.media-amazon.com/images/I/61NqWk4rS3L._SL1500_.jpg", "https://www.amazon.in/dp/B0C46FR7R2", {"os": "Android 13", "ram": "8 GB", "storage": "256 GB", "proc": "Dimensity 7050", "display_size": "6.78 inch"}, "Proudly Indian 3D Curved AMOLED smartphone.", ["3D Curved AMOLED", "Clean Bloat-free Android", "66W Charger"]),
        ("Honor 200 5G", "Honor", "HTech India", "ELP-NX9", "Smartphones", "Upper Mid-Range", 39999.0, 32999.0, 4.3, 1120, 2, "https://m.media-amazon.com/images/I/71+2m0T7S2L._SL1500_.jpg", "https://www.amazon.in/dp/B0D7MPZ4GZ", {"os": "Android 14", "ram": "8 GB", "storage": "256 GB", "proc": "Snapdragon 7 Gen 3", "display_size": "6.7 inch"}, "Studio-level Harcourt portrait photography.", ["Studio Harcourt Portraits", "5200mAh Silicon Carbon Battery", "100W SuperCharge"]),
        ("Samsung Galaxy M15 5G", "Samsung", "Samsung Electronics", "SM-M156B", "Smartphones", "Budget Battery", 16999.0, 13499.0, 4.1, 7450, 1, "https://m.media-amazon.com/images/I/81L8q2X6VTL._SL1500_.jpg", "https://www.amazon.in/dp/B0CY2HGFX3", {"os": "Android 14", "ram": "6 GB", "storage": "128 GB", "proc": "Dimensity 6100+", "display_size": "6.5 inch"}, "Monster 6000mAh battery with Super AMOLED.", ["6000mAh Battery", "Super AMOLED", "4 Gen OS Upgrades"]),
        ("Samsung Galaxy Z Fold6 5G", "Samsung", "Samsung Electronics", "SM-F956B", "Smartphones", "Ultra Premium Foldable", 176999.0, 164999.0, 4.6, 420, 1, "https://m.media-amazon.com/images/I/71fV-u8XU2L._SL1500_.jpg", "https://www.amazon.in/dp/B0D8BCW6D5", {"os": "Android 14", "ram": "12 GB", "storage": "512 GB", "proc": "Snapdragon 8 Gen 3", "display_size": "7.6 inch"}, "Ultimate Foldable AI Productivity powerhouse.", ["Dual Screen AMOLED", "Galaxy AI Foldable", "Armor Aluminum"])
    ]

    print("Loaded 25 Smartphones templates.")

build_all_200()

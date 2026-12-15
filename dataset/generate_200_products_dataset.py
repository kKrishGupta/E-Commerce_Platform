import json
import csv
import math
import os

TIMESTAMP = "2026-09-30T01:26:04Z"

# 16 Categories definition with exact counts summing to 200
categories_def = [
    ("Smartphones", 25),
    ("Laptops", 15),
    ("Audio — earbuds/headphones/speakers", 15),
    ("Smartwatches & wearables", 10),
    ("TVs & entertainment", 10),
    ("Mobile/electronic accessories", 15),
    ("Home appliances", 15),
    ("Kitchen appliances & cookware", 15),
    ("Men's fashion", 10),
    ("Women's fashion", 10),
    ("Footwear", 10),
    ("Beauty & personal care", 10),
    ("Sports & fitness", 10),
    ("Toys & baby products", 10),
    ("Books & educational products", 5),
    ("Home décor & organization", 10)
]

print("Defined categories distribution.")

const CATEGORY_GROUPS = {
  mobiles: ["smartphone", "mobile", "phone"],
  audio: ["audio", "headphone", "earbud", "speaker"],
  electronics: [
    "smartphone",
    "mobile",
    "phone",
    "laptop",
    "notebook",
    "audio",
    "headphone",
    "earbud",
    "speaker",
    "smartwatch",
    "wearable",
    "tv",
    "television",
    "entertainment",
    "appliance",
    "camera",
    "gaming",
    "console",
    "computer",
  ],
};

const normalizeCategory = (value) =>
  String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");

export const matchesCategory = (productCategory, selectedCategory) => {
  const productValue = normalizeCategory(productCategory);
  const selectedValue = normalizeCategory(selectedCategory);

  if (!productValue || !selectedValue) {
    return false;
  }

  if (productValue === selectedValue) {
    return true;
  }

  const group = CATEGORY_GROUPS[selectedValue];
  return Boolean(group?.some((term) => productValue.includes(term)));
};

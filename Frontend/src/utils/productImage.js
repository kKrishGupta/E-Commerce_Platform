export const PRODUCT_IMAGE_FALLBACK = "/product-placeholder.svg";

const KNOWN_PHONE_IMAGES = [
  {
    model: /iphone\s*16\s*pro\s*max/i,
    imageUrl: "https://m.media-amazon.com/images/I/61bf25aG9ML._SL1500_.jpg",
  },
  {
    model: /galaxy\s*s24\s*ultra/i,
    imageUrl: "https://m.media-amazon.com/images/I/71CXhVyg3YL._SL1500_.jpg",
  },
  {
    model: /oneplus\s*12\b/i,
    imageUrl: "https://m.media-amazon.com/images/I/717Qo4MH97L._SL1500_.jpg",
  },
  {
    model: /xiaomi\s*14\s*ultra/i,
    imageUrl: "https://m.media-amazon.com/images/I/71v1dY8qjTL._SL1500_.jpg",
  },
  {
    model: /pixel\s*8\s*pro/i,
    imageUrl: "https://m.media-amazon.com/images/I/71Ydb-2x0rL._SL1500_.jpg",
  },
  {
    model: /iphone\s*15\b/i,
    imageUrl: "https://m.media-amazon.com/images/I/71657TiCbiL._SL1500_.jpg",
  },
  {
    model: /galaxy\s*a55/i,
    imageUrl: "https://m.media-amazon.com/images/I/71qGismu6NL._SL1500_.jpg",
  },
  {
    model: /oneplus\s*nord\s*ce4/i,
    imageUrl: "https://m.media-amazon.com/images/I/61g1-tJCYAL._SL1500_.jpg",
  },
];

export const getProductImage = (product = {}) => {
  const productName = String(product?.name || "");
  const knownPhone = KNOWN_PHONE_IMAGES.find(({ model }) =>
    model.test(productName)
  );

  return knownPhone?.imageUrl || product?.imageUrl || PRODUCT_IMAGE_FALLBACK;
};

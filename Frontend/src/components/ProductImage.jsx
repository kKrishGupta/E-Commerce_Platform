import React from "react";
import {
  getProductImage,
  PRODUCT_IMAGE_FALLBACK,
} from "../utils/productImage";

const ProductImage = ({ product, alt, ...imageProps }) => {
  const handleError = (event) => {
    const image = event.currentTarget;
    if (image.getAttribute("src") === PRODUCT_IMAGE_FALLBACK) return;

    image.src = PRODUCT_IMAGE_FALLBACK;
  };

  return (
    <img
      {...imageProps}
      src={getProductImage(product)}
      alt={alt || product?.name || "Product"}
      onError={handleError}
    />
  );
};

export default ProductImage;

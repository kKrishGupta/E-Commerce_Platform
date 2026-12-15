import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaHeart, FaShoppingCart, FaEye, FaCheck } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import ProductImage from "./ProductImage";
import { getProductImage } from "../utils/productImage";
import "../styles/productCard.css";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart?.cartItems || []);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);

  const isInCart = cartItems.some((item) => item._id === product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ ...product, imageUrl: getProductImage(product), quantity: 1 }));
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 1800);
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const formattedPrice = Number(product.price || 0).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <div className="product-card">
      <div className="product-badge-group">
        {product.stock <= 5 && product.stock > 0 && (
          <span className="stock-badge low-stock">
            🔥 Only {product.stock} Left
          </span>
        )}
        {product.stock === 0 && (
          <span className="stock-badge out-of-stock">
            Out of Stock
          </span>
        )}
      </div>

      <button
        className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
        onClick={toggleWishlist}
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <FaHeart />
      </button>

      <div className="product-image-container">
        <Link to={`/product/${product._id}`}>
          <ProductImage
            product={product}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
        </Link>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <span className="product-category">{product.category || "General"}</span>
          <div className="rating-pill">
            <FaStar className="star-icon" />
            <span>{product.rating || 4.5}</span>
          </div>
        </div>

        <h3 className="product-title">
          <Link to={`/product/${product._id}`}>{product.name}</Link>
        </h3>

        <div className="product-price-row">
          <span className="product-price">{formattedPrice}</span>
        </div>

        <div className="product-buttons">
          <button
            className={`cart-btn ${addedNotice || isInCart ? "added" : ""}`}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {addedNotice ? (
              <>
                <FaCheck /> Added
              </>
            ) : (
              <>
                <FaShoppingCart /> Add to Cart
              </>
            )}
          </button>

          <Link to={`/product/${product._id}`} className="details-btn" title="View details">
            <FaEye />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaShippingFast,
  FaShieldAlt,
  FaStar,
  FaHeadset,
  FaGem,
  FaFire,
  FaMobileAlt,
  FaLaptop,
  FaHeadphones,
  FaTv,
  FaCheckCircle
} from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import "../styles/Home.css";
import { API_URL } from "../config/api";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`);

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();
        setProducts(data.products?.slice(0, 8) || []);
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    { name: "Mobiles", icon: <FaMobileAlt />, count: "120+ Items", query: "mobiles" },
    { name: "Laptops", icon: <FaLaptop />, count: "85+ Items", query: "laptops" },
    { name: "Audio", icon: <FaHeadphones />, count: "95+ Items", query: "audio" },
    { name: "Electronics", icon: <FaTv />, count: "150+ Items", query: "electronics" },
  ];

  return (
    <div className="home-container">
      {/* God-Level Hero Section */}
      <section className="hero-banner">
        <div className="hero-ambient-orb orb-1" />
        <div className="hero-ambient-orb orb-2" />
        <div className="hero-ambient-orb orb-3" />

        <div className="hero-content container">
          <div className="hero-pill-badge">
            <span className="badge-sparkle">✨</span>
            <span>Next-Gen E-Commerce Experience</span>
          </div>

          <h1>
            Discover Extraordinary <br />
            <span className="hero-gradient-title">Products & Exclusive Deals</span>
          </h1>

          <p>
            Elevate your lifestyle with our curated collection of premium electronics,
            accessories, and gadgets. Express delivery and 256-bit encrypted checkout guaranteed.
          </p>

          <div className="hero-buttons">
            <Link to="/shop" className="hero-btn primary-glow">
              <span>Explore Collection</span>
              <FaArrowRight />
            </Link>

            <Link to="/about" className="hero-outline-btn">
              <span>Learn More</span>
            </Link>
          </div>

          <div className="hero-trust-row">
            <div className="trust-item">
              <FaCheckCircle className="trust-icon" />
              <span>Verified Authentic</span>
            </div>
            <div className="trust-item">
              <FaCheckCircle className="trust-icon" />
              <span>Free Express Delivery</span>
            </div>
            <div className="trust-item">
              <FaCheckCircle className="trust-icon" />
              <span>Easy 30-Day Return</span>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Integrated Stats Bar */}
      <div className="stats-wrapper container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon-box">
              <FaGem />
            </div>
            <div className="stat-info">
              <h2>10K+</h2>
              <p>Happy Shoppers</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-box">
              <FaFire />
            </div>
            <div className="stat-info">
              <h2>500+</h2>
              <p>Curated Products</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-box">
              <FaStar />
            </div>
            <div className="stat-info">
              <h2>99.4%</h2>
              <p>5-Star Reviews</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-box">
              <FaHeadset />
            </div>
            <div className="stat-info">
              <h2>24/7</h2>
              <p>Priority Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Spotlight Section */}
      <section className="categories-section container">
        <div className="section-header">
          <span className="section-kicker">Curated Selection</span>
          <h2>Shop by Category</h2>
        </div>

        <div className="categories-grid">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              to={`/shop?category=${cat.query}`}
              className="category-card"
            >
              <div className="category-icon-wrapper">{cat.icon}</div>
              <h3>{cat.name}</h3>
              <span>{cat.count}</span>
              <div className="category-arrow">
                <FaArrowRight />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Showcase */}
      <section className="features-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-kicker">Why Choose Us</span>
            <h2>The ShopNest Advantage</h2>
            <p className="section-description">
              Uncompromising quality, seamless shopping, and world-class customer care.
            </p>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon-box glow-cyan">
                <FaShippingFast />
              </div>
              <h3>Lightning Fast Shipping</h3>
              <p>
                Get your orders delivered to your doorstep swiftly with automated end-to-end tracking.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-box glow-indigo">
                <FaShieldAlt />
              </div>
              <h3>256-Bit Encrypted Payments</h3>
              <p>
                Shop with complete peace of mind using our bank-grade secure checkout portal.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-box glow-amber">
                <FaGem />
              </div>
              <h3>100% Genuine Guarantee</h3>
              <p>
                Every product is direct-sourced from official authorized distributors and brands.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-box glow-emerald">
                <FaHeadset />
              </div>
              <h3>Dedicated 24/7 Support</h3>
              <p>
                Our expert customer success team is ready to assist you anytime, day or night.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Top Rated Picks</span>
            <h2>Featured Products</h2>
          </div>

          <Link to="/shop" className="view-all-btn">
            <span>View All Catalog</span>
            <FaArrowRight />
          </Link>
        </div>

        {loading ? (
          <div className="loading-grid">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="skeleton-home-card" key={`sk-${index}`} />
            ))}
          </div>
        ) : (
          <div className="product-grid">
            {products.length > 0 ? (
              products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            ) : (
              <div className="empty-products-card">
                <p>No products available right now.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* GOD-LEVEL CTA BANNER */}
      <section className="cta-section container">
        <div className="cta-glass-card">
          <div className="cta-ambient-glow" />
          <div className="cta-content">
            <span className="cta-kicker">🔥 Limited Time Event</span>
            <h2>Ready to Elevate Your Everyday Shopping?</h2>
            <p>
              Join over 10,000 satisfied shoppers and unlock exclusive member discounts today.
            </p>

            <Link to="/shop" className="cta-btn">
              <span>Start Shopping Now</span>
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaStore,
  FaShoppingCart,
  FaUser,
  FaShieldAlt,
  FaSignOutAlt,
  FaSignInAlt,
  FaBars,
  FaTimes,
  FaHome
} from "react-icons/fa";
import "../styles/navbar.css";
import logo from "../assets/logo.png";
import { AuthContext } from "../context/AuthContext.jsx";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar-header">
      <nav className="navbar container">
        <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
          <div className="logo-wrapper">
            <img src={logo} alt="ShopNest Logo" className="Navbar-logo" />
          </div>
          <span className="brand-name">
            Shop<span className="brand-highlight">Nest</span>
          </span>
        </Link>

        <button
          className="menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`navbar-overlay ${mobileMenuOpen ? "active" : ""}`} onClick={closeMobileMenu} />

        <ul className={`navbar-links ${mobileMenuOpen ? "active" : ""}`}>
          <li>
            <NavLink to="/" end onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
              <FaHome className="nav-icon" />
              <span>Home</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/shop" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
              <FaStore className="nav-icon" />
              <span>Shop</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/cart" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
              <FaShoppingCart className="nav-icon" />
              <span>Cart</span>
              <span className="cart-count">{cartItems.length}</span>
            </NavLink>
          </li>

          {user ? (
            <>
              <li>
                <NavLink to="/profile" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "active-link profile-link" : "profile-link")}>
                  <div className="nav-avatar">{user.name?.charAt(0).toUpperCase() || "U"}</div>
                  <span>{user.name?.split(" ")[0]}</span>
                </NavLink>
              </li>

              {String(user.role || "").toLowerCase() === "admin" && (
                <li>
                  <NavLink to="/admin" onClick={closeMobileMenu} className={({ isActive }) => (isActive ? "active-link admin-link" : "admin-link")}>
                    <FaShieldAlt className="nav-icon admin-icon" />
                    <span>Admin</span>
                  </NavLink>
                </li>
              )}

              <li>
                <button onClick={handleLogout} className="btn-logout">
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </li>
            </>
          ) : (
            <li>
              <NavLink to="/login" onClick={closeMobileMenu} className="btn-login">
                <FaSignInAlt />
                <span>Login</span>
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;

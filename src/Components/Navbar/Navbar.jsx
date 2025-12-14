import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line
import { Link } from "react-router-dom"; // eslint-disable-line
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import logo1 from "/logo2.webp";

import {
 
  FaInstagram,

  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FaTiktok, FaXTwitter } from "react-icons/fa6";
import { BsWhatsapp, BsChevronDoubleUp, BsTelephoneFill } from "react-icons/bs";
import "./Navbar.css";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);
  const [showTopbar, setShowTopbar] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 992);
    window.addEventListener("resize", handleResize);

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowTopbar(scrollY < 50);
      setShowScrollTop(scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ✅ Scroll to top smoothly
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // ✅ Close navbar collapse on click (for mobile)
  const closeMenu = () => {
    const navCollapse = document.getElementById("navbarContent");
    if (!navCollapse) return;
    const bsCollapse = new window.bootstrap.Collapse(navCollapse, { toggle: false });
    bsCollapse.hide();
  };

  const topbarVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  const floatingVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <>
      {/* ===== Topbar ===== */}
      <AnimatePresence>
        {showTopbar && (
          <motion.div
            className="topbar d-flex justify-content-between align-items-center px-4 py-2"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={topbarVariants}
          >
            <div className="d-flex align-items-center gap-3 topbar-left">
              <a href="tel:971552856028" className="top-link">
                <FaPhoneAlt /> +971 55 285 6028
              </a>
               <a href="tel:971529093781" className="top-link">
                <FaPhoneAlt /> +971 52 909 3781
              </a>
              <a
                href="https://maps.app.goo.gl/DqqeNcJEuMAApV5s8?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="top-link"
              >
                <FaMapMarkerAlt /> Ajman Free Zone, UAE
              </a>
            </div>
         <div className="social-icons d-flex gap-3">
  <a 
    href="https://x.com/hadi_trade1?t=KrSyrTKYwyEE9gLJSI6msw&s=08" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="social"
  >
    <FaXTwitter />
  </a>
  <a 
    href="https://www.instagram.com/haditrade2025?utm_source=qr&igsh=d2NseGlhYnh1bHB3" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="social"
  >
    <FaInstagram />
  </a>
  <a 
    href="https://www.tiktok.com/@hadi.trade09?_t=ZS-90Z70GZfJtC&_r=1" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="social"
  >
    <FaTiktok />
  </a>
</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== Main Navbar ===== */}
      <nav className="navbar navbar-expand-lg main-navbar sticky-top">
        <div className="container-fluid">
          {/* Mobile Logo */}
          <Link className="navbar-brand d-lg-none" to="/" onClick={closeMenu}>
            <img src={logo1} alt="Logo" className="navbar-logo" />
          </Link>

          {/* Navbar Toggler */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-controls="navbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Content */}
          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 align-items-center">
              {/* Left Side Menu Items */}
              <li className="nav-item">
                <Link className="nav-link" to="/" onClick={closeMenu}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about" onClick={closeMenu}>
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services" onClick={closeMenu}>
                  Services
                </Link>
              </li>

              {/* Center Logo - Desktop Only */}
              <li className="nav-item d-none d-lg-block mx-4">
                <Link className="navbar-brand" to="/" onClick={closeMenu}>
                  <img src={logo1} alt="Logo" className="navbar-logo" />
                </Link>
              </li>

              {/* Products Dropdown */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="productsDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Products
                </a>
                <ul className="dropdown-menu" aria-labelledby="productsDropdown">
                  
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/beverages"
                      onClick={closeMenu}
                    >
                      Beverages
                    </Link>
                 
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/pasta"
                      onClick={closeMenu}
                    >
                      Pasta
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/dates"
                      onClick={closeMenu}
                    >
                      Dates
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/sweets"
                      onClick={closeMenu}
                    >
                      Sweets & Confectionery
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/bakery"
                      onClick={closeMenu}
                    >
                      Bakery Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/fruits"
                      onClick={closeMenu}
                    >
                      Fresh Fruits
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/vegetables"
                      onClick={closeMenu}
                    >
                      Fresh Vegetables
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/other-foods"
                      onClick={closeMenu}
                    >
                      Other Food Products
                    </Link>
                  </li>
                </ul>
              </li>

              {/* Right Side Menu Items */}
              <li className="nav-item">
                <Link className="nav-link" to="/contact" onClick={closeMenu}>
                  Contact Us
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/contact">
                <button className="btn-get-touch1 ms-lg-3">Get In Touch</button>  </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* ===== Floating Buttons ===== */}
      <div className="floating-buttons">
        <AnimatePresence>
          <motion.a
            href="https://wa.me/971552856028"
            target="_blank"
            rel="noopener noreferrer"
            className="float-btn whatsapp"
            initial="hidden"
            animate="visible"
            variants={floatingVariants}
          >
            <BsWhatsapp />
          </motion.a>
        </AnimatePresence>

        <AnimatePresence>
          <motion.a
            href="tel:971552856028"
            className="float-btn call"
            initial="hidden"
            animate="visible"
            variants={floatingVariants}
          >
            <BsTelephoneFill />
          </motion.a>
        </AnimatePresence>

        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              className="float-btn scroll-top"
              onClick={scrollToTop}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <BsChevronDoubleUp style={{ color: "white" }} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Navbar;

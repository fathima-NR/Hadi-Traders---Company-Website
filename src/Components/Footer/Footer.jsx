import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,

  FaInstagram,
 
} from "react-icons/fa";
import { FaTiktok, FaXTwitter } from "react-icons/fa6";
import { motion } from "framer-motion"; // eslint-disable-line
import { Link } from "react-router-dom"; // eslint-disable-line
import "./Footer.css";
import footerlogo from "/src/assets/logo1.webp";

const Footer = () => {
  return (
    <footer className="footer">
      <motion.div
        className="footer-container"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Company About with Logo */}
        <motion.div
          className="footer-col"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 120 }}
        >
          <Link to="/" className="footer-logo">
            <img
              src={footerlogo}
              alt="Company Logo"
              className="footer-logo-img"
            />
          </Link>
          <h4>About Company</h4>
          <p>
            Established in 2025, we are a trusted FMCG trading company based in 
            Ajman Free Zone, UAE. We specialize in offering high-quality, internationally 
            sourced products to our global clientele.
          </p>
          <div className="footer-socials">
            <motion.a
              href="https://www.tiktok.com/@hadi.trade09?_t=ZS-90Z70GZfJtC&_r=1"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.3, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <FaTiktok />
            </motion.a>
            <motion.a
              href="https://www.instagram.com/haditrade2025?utm_source=qr&igsh=d2NseGlhYnh1bHB3"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.3, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <FaInstagram />
            </motion.a>
            <motion.a
              href="https://x.com/hadi_trade1?t=KrSyrTKYwyEE9gLJSI6msw&s=08"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.3, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <FaXTwitter/>
            </motion.a>
          </div>
        </motion.div>

        {/* Products */}
        <motion.div
          className="footer-col"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h4>Our Products</h4>
          <ul>
          
            <li><Link to="/products/beverages">Beverages</Link></li>
          
            <li><Link to="/products/pasta">Pasta</Link></li>
            <li><Link to="/products/dates">Dates</Link></li>
            <li><Link to="/products/sweets">Sweets & Confectionery</Link></li>
            <li><Link to="/products/bakery">Bakery Products</Link></li>
            <li><Link to="/products/fruits">Fresh Fruits</Link></li>
            <li><Link to="/products/vegetables">Fresh Vegetables</Link></li>
            <li><Link to="/products/other-foods">Other Food Products</Link></li>
          </ul>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          className="footer-col"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </motion.div>

        {/* Contact Us */}
        <motion.div
          className="footer-col"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            
            <li>
              <a href="tel:+971552856028">
                <FaPhoneAlt /> +971 52 285 6028             </a>
            </li>
             <li>
              <a href="tel:+971529093781">
                <FaPhoneAlt /> +971 52 909 3781</a>
            </li>
            <li>
              <a href="mailto:info@haditraders.com">
                <FaEnvelope />  info@haditraders.com
              </a>
            </li>
            <li>
              <a 
                href="https://maps.app.goo.gl/DqqeNcJEuMAApV5s8?g_st=aw" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <FaMapMarkerAlt />  Ajman Free Zone, UAE
              </a>
            </li>
          </ul>
          
       
        </motion.div>
      </motion.div>

      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <p>© 2025 Hadi Trade And Services FZC. All rights reserved.</p>
      </motion.div>
    </footer>
  );
};

export default Footer;
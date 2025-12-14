import React from "react";
import { useParams } from "react-router-dom"; // eslint-disable-line
import { motion } from "framer-motion"; // eslint-disable-line
import "./Producthero.css";
import { Link } from "react-router-dom"; // eslint-disable-line
const ProductsHero = () => {
  const { category } = useParams();

  // Capitalize the category name dynamically
  const formattedCategory =
    category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <section className="products-hero">
      <div className="hero-overlay"></div>
      <div className="container text-center hero-content">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {formattedCategory} <span>Products</span>
        </motion.h1>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Explore our premium range of {formattedCategory.toLowerCase()} sourced from trusted suppliers and crafted for quality.
        </motion.p>
 <Link to="/contact">
        <motion.button
          className="btn-get-touch1"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Enquire Now
        </motion.button></Link>
      </div>
    </section>
  );
};

export default ProductsHero;

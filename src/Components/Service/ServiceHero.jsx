import React from "react";
import { motion } from "framer-motion"; // eslint-disable-line
import "./ServiceHero.css";
import { Link } from "react-router-dom"; // eslint-disable-line

const ServiceHero = () => {
  return (
    <section className="service-hero">
      <div className="hero-overlay"></div>

      <div className="container text-center hero-content">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Our <span>Services</span>
        </motion.h1>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Offering world-class trading, import & export, and management services
          with excellence and integrity across global markets.
        </motion.p>
<Link to="/">
        <motion.button
          className="btn-get-touch1"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Explore Now
        </motion.button></Link>
      </div>
    </section>
  );
};

export default ServiceHero;

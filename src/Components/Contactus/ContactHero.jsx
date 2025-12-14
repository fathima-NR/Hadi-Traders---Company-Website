import React from "react";
import { motion } from "framer-motion"; // eslint-disable-line
import "./ContactHero.css";
import { Link } from "react-router-dom"; // eslint-disable-line

const ContactHero = () => {
  return (
    <section className="contact-hero">
      <div className="hero-overlay"></div>
      <div className="container text-center hero-content">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Get in <span>Touch With Us</span>
        </motion.h1>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          We are here to answer your questions, provide support, and assist you with premium FMCG products. Reach out to Hadi Trade & Services today!
        </motion.p>
<Link to ="/contact">
        <motion.a
          href="tel:+971XXXXXXXXX"
          className="btn-get-touch1"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{textDecoration:"none"}}
        >
          Call Now
        </motion.a></Link>
      </div>
    </section>
  );
};

export default ContactHero;

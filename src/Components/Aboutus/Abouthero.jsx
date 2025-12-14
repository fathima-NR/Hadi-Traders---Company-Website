import React from "react";
import { motion } from "framer-motion"; // eslint-disable-line
import "./Abouthero.css";
import { Link } from "react-router-dom"; // eslint-disable-line

const AboutHero = () => {
  return (
    <section className="about-hero">
      <div className="hero-overlay"></div>
      <div className="container text-center hero-content">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          About <span>Hadi Trade And Servive</span>
        </motion.h1>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Delivering premium FMCG products across UAE & global markets since 2018.
        </motion.p>
<Link to ="/contact">
        <motion.button
          className="btn-get-touch1"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
         Call Now
        </motion.button></Link>
      </div>
    </section>
  );
};

export default AboutHero;

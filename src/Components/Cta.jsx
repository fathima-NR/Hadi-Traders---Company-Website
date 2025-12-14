import React from "react";
import { motion } from "framer-motion";// eslint-disable-line
import "./Cta.css";

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="container cta-container">
        <motion.div
          className="cta-text"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h3>Partner With Us or Get a Quote Today!</h3>
          <p>
            Join <strong> Hadi Trade & Services </strong> in delivering premium products and
            solutions worldwide. Let’s create success together.
          </p>
        </motion.div>

        <motion.div
          className="cta-button-wrapper"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <a href="#contact" className="cta-btn">
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

import React from "react";
import { motion } from "framer-motion"; // eslint-disable-line
import { FaHandshake, FaGlobe, FaAward, FaShippingFast } from "react-icons/fa";
import "./Why.css";

const features = [
  {
    icon: <FaHandshake />,
    title: "Trusted Partnerships",
    description:
      "Strong collaborations with global brands built on trust, transparency, and quality service.",
  },
  {
    icon: <FaAward />,
    title: "Premium Quality",
    description:
      "Only the finest products that meet international quality benchmarks reach our clients.",
  },
  {
    icon: <FaShippingFast />,
    title: "Fast Delivery",
    description:
      "Efficient logistics and smart supply chain management ensure timely deliveries worldwide.",
  },
  {
    icon: <FaGlobe />,
    title: "Global Presence",
    description:
      "Operating across multiple regions with a strong network of reliable distributors and partners.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="whychooseus-container">
      <div className="container">
        <div className="row align-items-center">
          {/* ===== Left Side Text Section ===== */}
          <motion.div
            className="col-lg-5 mb-5 mb-lg-0"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="wc-subtitle">Why Choose Us</h5>
            <h2 className="wc-title">
              Empowering Global <span>Trade Excellence</span>
            </h2>
            <p className="wc-description">
              At <strong>Hadi Trade and Services FZC.</strong> we pride ourselves on delivering
              excellence through integrity, innovation, and commitment. Our goal
              is to create lasting value for our clients and partners across
              industries and continents.
            </p>
            <motion.a
              href="/contact"
              className="btn-get-touch1"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{textDecoration:"none"}}
            >
              Get in Touch
            </motion.a>
          </motion.div>

          {/* ===== Right Side Features ===== */}
          <motion.div
            className="col-lg-7"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="row g-4">
              {features.map((feature, index) => (
                <motion.div
                  className="col-md-6"
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="wc-card">
                    <div className="wc-icon">{feature.icon}</div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

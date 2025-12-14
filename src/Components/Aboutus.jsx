import React from "react";
import { motion } from "framer-motion"; // eslint-disable-line
import "./AboutUs.css";
import aboutimg from "/src/assets/hadi1.webp";
import { Link } from "react-router-dom";// eslint-disable-line
const AboutUs = ({ showButton = true }) => {
  return (
    <section className="about-us-section">
      <div className="about-overlay"></div>
      <div className="container position-relative">
        <div className="row align-items-center">
          {/* ===== Right Side Content - Now comes FIRST ===== */}
          <motion.div
            className="col-lg-6 col-md-12 text-lg-start text-center order-1 order-lg-2"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.h5
              className="subtitle"
              initial={{ y: -20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Who We Are
            </motion.h5>

            <motion.h2
              className="main-title text-white"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              ABOUT <span>HADI TRADERS & SERVICES</span>
            </motion.h2>

            <motion.p
              className="about-text"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              Established in <strong>2025</strong>, we are a trusted FMCG trading
              company based in <strong>Ajman Free Zone, UAE</strong>. We
              specialize in offering high-quality, internationally sourced
              products to our global clientele.
            </motion.p>

            <motion.p
              className="about-text"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              Our flagship brands —  Sunflower Oil and{" "}
              Wheat Flour — are sourced from
              world-class producers in <strong>India</strong> and{" "}
              <strong>Pakistan</strong>, ensuring consistent excellence.
            </motion.p>

            <motion.p
              className="about-text"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              With a commitment to <strong>quality</strong>,{" "}
              <strong>customer satisfaction</strong>, and{" "}
              <strong>innovation</strong>, we continue to expand our presence
              across international markets.
            </motion.p>

            {/* Conditionally render the button */}
            {showButton && (
              <Link to="/contact">
              <motion.a
                href="/about"
                className="btn-get-touch"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{textDecoration:"none"}}
              >
                Know More
              </motion.a>
              </Link>
            )}
          </motion.div>

          {/* ===== Left Side Image - Now comes SECOND ===== */}
          <motion.div
            className="col-lg-6 col-md-12 mb-4 mb-lg-0 order-2 order-lg-1"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="image-wrapper">
              <img
                src={aboutimg}
                alt="About Hadi Trade and Services"
                className="img-fluid rounded shadow-lg"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
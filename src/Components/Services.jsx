import React from "react";
import { motion } from "framer-motion"; // eslint-disable-line
import "./Services.css";

// ✅ Import images properly
import banner1 from "/banner5.webp";
import banner2 from "../assets/hadi2.webp";
import banner3 from "../assets/hadi3.webp";
import banner4 from "../assets/hadi4.webp";
import banner5 from "../assets/hadi1.webp";
import banner6 from "/banner6.webp";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Foodstuff Trading",
    description:
      "Supplying high-quality, internationally sourced food products including grains, oils, and essentials.",
    image: banner1,
  },
  {
    title: "Marketing Management",
    description:
      "Comprehensive marketing solutions that build strong brand presence and drive customer engagement.",
    image: banner2,
  },
  {
    title: "Facility & Event Management",
    description:
      "End-to-end facility and event management ensuring flawless execution and premium experience.",
    image: banner3,
  },
  {
    title: "Logistics & Distribution",
    description:
      "Efficient logistics and supply chain solutions ensuring timely global deliveries.",
    image: banner4,
  },
  {
    title: "Import & Export Services",
    description:
      "Streamlined international trade operations with trusted partners across global markets.",
    image: banner5,
  },
  {
    title: "General Trading",
    description:
      "Diverse trading portfolio covering FMCG, industrial goods, and innovative market products.",
    image: banner6,
  },
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        <motion.h5
          className="subtitle text-center"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          What We Offer
        </motion.h5>

        <motion.h2
          className="main-title text-center mb-5"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ color: "var(--navy)" }}
        >
          Our <span>Services</span>
        </motion.h2>

        <div className="row">
          {services.map((service, index) => (
            <motion.div
              className="col-lg-4 col-md-6 mb-4"
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="service-card shadow-lg">
                <div className="image-container">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="img-fluid rounded-top"
                  />
                  {/* Overlay with Button */}
                  <div className="overlay">
                    <Link to ="/services">
                    <motion.a
                      href="#"
                      className="btn-get-touch1"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{textDecoration:"none"}}
                    >
                      Read More
                    </motion.a> </Link>
                  </div>
                </div>
                <div className="service-content">
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

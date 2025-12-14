import React from "react";
import { motion } from "framer-motion";// eslint-disable-line
import "./ContactForm.css";

const ContactUs = () => {
  return (
    <section className="contact-section">
      <div className="container">
        <motion.h5
          className="subtitle text-center"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Get in Touch
        </motion.h5>

        <motion.h2
          className="main-title text-center mb-5"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Contact <span>Us</span>
        </motion.h2>

        <div className="row justify-content-center">
          <motion.div
            className="col-lg-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form className="contact-form p-5 rounded shadow-lg">
              <div className="form-group mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="form-group mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                  required
                />
              </div>
              <div className="form-group mb-3">
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Your Phone"
                  required
                />
              </div>
              <div className="form-group mb-4">
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="btn-get-touch w-100"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;

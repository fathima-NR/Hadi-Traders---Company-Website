import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";// eslint-disable-line
import { FaChevronDown } from "react-icons/fa";
import "./Faq.css";

const faqs = [
  {
    question: "What services does Hadi Trade & Services provide?",
    answer:
      "We offer a wide range of services including foodstuff trading, marketing management, and facility & event management. Our goal is to deliver excellence in every business segment we operate in.",
  },
  {
    question: "Where are your products sourced from?",
    answer:
      "We source high-quality products from trusted international suppliers and manufacturers to ensure our clients receive only the best goods and services.",
  },
  {
    question: "Do you deliver globally?",
    answer:
      "Yes, Hadi Trade & Services operates with a strong international network, providing reliable logistics and delivery solutions across various countries.",
  },
  {
    question: "How can I partner or collaborate with your company?",
    answer:
      "You can contact us directly through our website’s contact form or email us. Our business development team will get in touch with you promptly.",
  },
  {
    question: "What makes Hadi Trade & Services different?",
    answer:
      "Our commitment to quality, integrity, and global excellence makes us a trusted partner in every aspect of trade and services.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="container">
        <motion.h2
          className="faq-title text-center"
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
           <span className="text-white">Frequently</span> Asked Questions
        </motion.h2>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <motion.div
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <FaChevronDown
                  className={`icon ${activeIndex === index ? "rotate" : ""}`}
                />
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

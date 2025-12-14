import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Herosection.css";
// Import images
import banner1 from "/banner6.webp";
import banner2 from "/banner2.webp";
import banner3 from "/banner3.webp";
import banner4 from "/banner4.webp";
import banner5 from "/banner5.webp";
const HeroSection = () => {
  const slides = [
     {
      image:  banner5,
      heading: "Fresh & Healthy Products",
      subheading: "Premium quality fruits and vegetables for a healthy lifestyle",
    },
    
    {
      image:  banner2,
      heading: "Sunflower Oil & Wheat Flour",
      subheading: "Sourced from India & Pakistan for premium quality",
    },
    {
      image: banner3,
      heading: "Finest Dates & Dry Fruits",
      subheading: "Healthy, natural, and high-quality products",
    },
    {
      image: banner4,
      heading: "Refreshing Beverages & Juices",
      subheading: "Colorful, premium drinks for every occasion",
    },
    {
      image: banner1,
      heading: "Premium FMCG Products",
      subheading: "Delivering quality products across UAE & global markets",
    },
   
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const carousel = document.getElementById("heroCarousel");

    const handleSlide = (e) => {
      setActiveIndex(e.to); // set the active slide index
    };

    carousel.addEventListener("slid.bs.carousel", handleSlide);

    return () => {
      carousel.removeEventListener("slid.bs.carousel", handleSlide);
    };
  }, []);

  // Animation variants
  const headingVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 1 } },
  };

  const subheadingVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 1, delay: 0.3 } },
  };

  const buttonVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.8, delay: 0.6 } },
  };

  return (
    <section className="hero-section">
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {slides.map((slide, idx) => (
            <div key={idx} className={`carousel-item ${idx === 0 ? "active" : ""}`}>
              <img src={slide.image} className="d-block w-100 hero-img" alt={`Slide ${idx + 1}`} />
              
              <div className="carousel-caption d-md-block">
                <AnimatePresence mode="wait">
                  {activeIndex === idx && (
                    <>
                      <motion.h1
                        key={slide.heading}
                        variants={headingVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                      >
                        {slide.heading}
                      </motion.h1>

                      <motion.p
                        key={slide.subheading}
                        variants={subheadingVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                      >
                        {slide.subheading}
                      </motion.p>

                      <motion.button
                        key={idx}
                        className="btn-get-touch1"
                        variants={buttonVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                      >
                        Get In Touch
                      </motion.button>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;

import React, { useEffect, useState, useRef } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";// eslint-disable-line
import { useNavigate } from "react-router-dom";// eslint-disable-line
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Productslide.css";

import banner1 from "../assets/hadi12.webp";

import banner3 from "/banner3.webp";
import banner4 from "/banner4.webp";
import banner5 from "/banner5.webp";
import banner6 from "../assets/hadi13.webp";
import banner7 from "../assets/hadi14.webp";
import banner8 from "../assets/hadi15.webp";
import banner9 from "../assets/hadi10.webp";
const computeSlides = (width) => {
  if (!width) return 4;
  if (width < 768) return 1;
  if (width < 992) return 2;
  if (width < 1200) return 3;
  return 4;
};

const ProductsSlider = () => {
  const navigate = useNavigate();
  const [slidesToShow, setSlidesToShow] = useState(() =>
    computeSlides(typeof window !== "undefined" ? window.innerWidth : 1200)
  );
  const sliderKey = `${slidesToShow}`; // used to force remount when slidesToShow changes
  const resizeTimer = useRef(null);

  useEffect(() => {
    const onResize = () => {
      // debounce for performance
      if (resizeTimer.current) clearTimeout(resizeTimer.current);
      resizeTimer.current = setTimeout(() => {
        const w = window.innerWidth;
        const newCount = computeSlides(w);
        setSlidesToShow((prev) => (prev !== newCount ? newCount : prev));
        // Dispatch resize as extra insurance
        window.dispatchEvent(new Event("resize"));
      }, 120);
    };

    window.addEventListener("resize", onResize);

    // Safety: initial dispatch after mount (helps in some hosting)
    const initTimer = setTimeout(() => window.dispatchEvent(new Event("resize")), 300);

    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(initTimer);
      if (resizeTimer.current) clearTimeout(resizeTimer.current);
    };
  }, []);

  // products array
  const products = [
   
    { name: "Chocalates", image: banner1, category: "sweets" },
    { name: "Premium Dates", image: banner3, category: "dates" },
    { name: "Juices & Drinks", image: banner4, category: "beverages" },
    { name: "Biscuits & Sweets", image: banner7, category: "bakery" },
    { name: "Fresh Fruits", image: banner5, category: "fruits" },
    { name: "Fresh Vegetables", image: banner6, category: "vegetables" },
    { name: "Pasta", image: banner8, category: "pasta" },
    { name: "Other-Foods", image: banner9, category: "other-foods" },
  ];

  const handleViewDetails = (category) => {
    navigate(`/products/${category}`);
  };

  // settings use the dynamic slidesToShow and minimal responsive fallback
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1200,
    autoplaySpeed: 2500,
    arrows: false,
    centerMode: false,
    variableWidth: false,
    adaptiveHeight: true,
    // keep responsive as a fallback (Slick will see slidesToShow initially from state)
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: Math.min(3, slidesToShow) } },
      { breakpoint: 992, settings: { slidesToShow: Math.min(2, slidesToShow) } },
      { breakpoint: 768, settings: { slidesToShow: Math.min(1, slidesToShow) } },
    ],
  };

  return (
    // NOTE: sliderKey forces Slider to remount when slidesToShow changes (ensures slick re-initializes)
    <section className="psf-section">
      <div className="container-fluid ">
        <motion.h5
          className="psf-subtitle text-center"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Discover Our Range
        </motion.h5>

        <motion.h2
          className="psf-title text-center mb-5"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Our <span>Products</span>
        </motion.h2>

        <div key={sliderKey}>
          <Slider {...settings}>
            {products.map((product, idx) => (
              <motion.div
                key={idx}
                className="psf-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
              >
                <div className="psf-img-container">
                  <img src={product.image} alt={product.name} />
                  <div className="psf-overlay">
                    <button
                      className="psf-btn"
                      onClick={() => handleViewDetails(product.category)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
                <h5>{product.name}</h5>
              </motion.div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default ProductsSlider;

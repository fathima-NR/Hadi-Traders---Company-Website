import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Footer from "./Components/Footer/Footer";

import Home from "./Pages/Home";
import AboutPage from "./Pages/AboutPage";
import ContactPage from "./Pages/Contactuspage";
import Servicepage from "./Pages/Servicepage";
import ProductCategory from "./Components/Products/Productscatecory";
import ScrollToTop from "./Components/ScrollTop";

function Temp() {
  return (
    <Router>
      <Navbar />
      <ScrollToTop/>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* About Page */}
        <Route path="/about" element={<AboutPage />} />

        {/* Services Page */}
        <Route path="/services" element={<Servicepage />} />

        {/* Contact Page */}
        <Route path="/contact" element={<ContactPage />} />


        {/* Dynamic Product Category Page */}
        <Route path="/products/:category" element={<ProductCategory />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default Temp;



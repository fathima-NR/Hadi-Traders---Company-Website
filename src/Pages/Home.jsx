import React from "react";
import HeroSection from "../Components/Herosection";
import AboutUs from "../Components/Aboutus";
import Services from "../Components/Services";
import ProductsSlider from "../Components/Productslide";
import ContactForm from "../Components/ContactForm";
import { Navbar } from "react-bootstrap";
import WhyChooseUs from "../Components/Why";
import FAQ from "../Components/Faq";
import CTASection from "../Components/Cta";


const Home = () => {
  return (
    <>

      <HeroSection />
      <AboutUs showButton={true} />
      <Services />
      <ProductsSlider />
     <WhyChooseUs/>
     <FAQ/>
     <CTASection/>
      
    </>
  );
};

export default Home;

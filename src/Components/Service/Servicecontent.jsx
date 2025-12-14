import React from "react";
import { motion } from "framer-motion";// eslint-disable-line
import "./Servicecontent.css";
import importExport from "/src/assets/hadi1.webp";
import wholesale from "/src/assets/hadi5.webp";
import privateLabel from "/src/assets/hadi3.webp";
import logistics from "/src/assets/hadi7.webp";
import trading from "/src/assets/hadi6.webp";
import packaging from "/src/assets/hadi8.webp";
import hos from "/src/assets/hadi9.webp";
import whole from "/src/assets/hadi10.webp";
import comercail from "/src/assets/hadi11.webp";
import marketing from "/src/assets/hadi2.webp";
import { Link } from "react-router-dom"; // eslint-disable-line 
const services = [ 
{
  id: 1,
  title: "Foodstuff Trading Import & Export",
  description:
    "We specialize in the import and export of high-quality food products, ensuring top standards of freshness and reliability in every shipment. We import from Poland , Hungary , Italy , India , Pakistan , Uganda , Kenya , South Africa , and Egypt , and export across the GCC including Qatar , Bahrain , Saudi Arabia , and Oman . Our global network ensures complete traceability, compliance, and premium quality in every delivery.",
  image: importExport,
},

  {
    id: 2,
    title: "Retail Sale via Mail Order Houses or via Internet",
    description:
      "Offering a seamless e-commerce experience, we bring a wide range of products directly to your doorstep with efficiency and trust. Our multi-channel retail platform integrates advanced logistics with customer-centric service, featuring real-time tracking, secure payment gateways, and dedicated customer support for hassle-free shopping experiences.",
    image: wholesale,
  },
  {
    id: 3,
    title: "Organization and Event Management",
    description:
      "From corporate events to product launches, we deliver excellence through creativity, precision, and flawless execution. We handle everything from venue selection and vendor coordination to technical production and guest management, ensuring memorable events that align perfectly with your brand identity and objectives.",
    image: privateLabel,
  },
  {
    id: 4,
    title: "Food & Beverages Trading",
    description:
      "Delivering premium beverages and food products across global markets, maintaining freshness and authentic taste. Specializing in gourmet foods, specialty beverages, and organic products, we maintain strict quality control and cold chain management to preserve flavor and nutritional value throughout the supply chain.",
    image: logistics,
  },
  {
    id: 5,
    title: "Wholesale of Animal and Poultry Food Trading - Import & Export",
    description:
      "Providing reliable feed solutions for the animal and poultry sector, ensuring quality and sustainability. We supply nutritionally balanced animal feed, supplements, and veterinary-approved products, backed by scientific research and sustainable sourcing practices for optimal livestock health and productivity.",
    image: trading,
  },
  {
    id: 6,
    title: "Facility Management",
    description:
      "Comprehensive facility management solutions that ensure your business operations run smoothly and efficiently. Our integrated services include maintenance management, cleaning services, security systems, energy management, and space optimization, all designed to enhance operational efficiency and create safe, productive environments.",
    image: packaging,
  },
  {
    id: 7,
    title: "Hospitality Services",
    description:
      "Delivering excellence in hospitality, offering catering and guest management services with a touch of class. From luxury hotel partnerships to corporate catering and event hospitality, we provide customized service solutions with attention to detail, cultural sensitivity, and exceptional guest experiences.",
    image: hos,
  },
  {
    id: 8,
    title: "Wholesale of Frozen Foodstuff Trading - Import & Export",
    description:
      "Supplying frozen products with consistent quality, ensuring taste and freshness are perfectly preserved. Our state-of-the-art freezing technology and temperature-controlled logistics guarantee that seafood, meats, vegetables, and prepared foods retain their texture, flavor, and nutritional value from source to destination.",
    image: whole,
  },
  {
    id: 9,
    title: "Commercial Brokers",
    description:
      "Connecting global businesses through efficient brokerage services, ensuring mutually beneficial partnerships. We facilitate B2B connections, negotiate favorable terms, and provide market intelligence across various sectors, helping clients expand their reach and optimize their supply chain relationships.",
    image: comercail,
  },
  {
    id: 10,
    title: "Marketing Management",
    description:
      "Helping brands grow with smart marketing strategies and innovative campaigns that deliver measurable results. Our data-driven approach combines digital marketing, brand strategy, and market research to create compelling campaigns that drive engagement, build brand loyalty, and deliver exceptional ROI.",
    image: marketing,
  },
];

const ServicesSection = () => {
  return (
    <section className="hadi-services-section">
 

      {services.map((service, index) => (
        <div
          key={service.id}
          className={`hadi-service-row ${
            index % 2 === 0 ? "hadi-service-row-light" : "hadi-service-row-dark"
          }`}
        >
          <div
            className={`hadi-container hadi-service-container ${
              index % 2 === 0 ? "" : "hadi-reverse"
            }`}
          >
           
            <motion.div
              className="hadi-service-text"
              initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2>{service.title}</h2>
              <p>{service.description}</p>
               <Link to="/contact">
              <button className="hadi-btn-service">Call Now</button></Link>
            </motion.div>

            <motion.div
              className="hadi-service-image px-4"
              initial={{ x: index % 2 === 0 ? 100 : -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img src={service.image} alt={service.title} />
            </motion.div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default ServicesSection;
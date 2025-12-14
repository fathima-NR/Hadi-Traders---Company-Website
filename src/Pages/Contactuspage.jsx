import React from "react";
import ContactHero from "../Components/Contactus/ContactHero";
import ContactSplit from "../Components/Contactus/Contactdetails";
import "./ContactusPage.css"; // optional CSS for map styling

function Contactuspage() {
  return (
    <>
      <ContactHero />
      <ContactSplit />

      {/* === Map Section === */}
      <section className="contact-map-section">
        <iframe
          title="Hadi Trade & Services Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3603.572817850195!2d55.45008707360549!3d25.419106122680123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5784a7c97153%3A0x2f7b6f7ff376bcb3!2sAjman%20Free%20Zone!5e0!3m2!1sen!2sin!4v1760453757246!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0, borderRadius: "15px", boxShadow: "0 8px 25px rgba(212,175,55,0.4)" }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>
    </>
  );
}

export default Contactuspage;

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";// eslint-disable-line
import "./Contactdetails.css";

const ContactSplit = () => {
  const sectionRef = useRef(null);
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimateCards(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // WhatsApp phone number in international format (no +, just country code)
  const whatsappNumber = "971552856028"; // Replace with your phone number

  const handleSubmit = (e) => {
    e.preventDefault();

    // Collect form data
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    // Create WhatsApp message
    const text = `Hi there!

I just filled out the contact form on Hadi Trade & Services website.

*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone}
*Subject:* ${subject}
*Message:* ${message}

Looking forward to your reply! `;


    // Encode for URL
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    // Open WhatsApp in new tab
    window.open(url, "_blank");
  };

  return (
    <section className="contact-split-section" ref={sectionRef}>
      {[...Array(8)].map((_, i) => (
        <div key={i} className={`gold-block block-${i + 1}`}></div>
      ))}
      {[...Array(10)].map((_, i) => (
        <div key={i} className={`small-circle circle-${i + 1}`}></div>
      ))}

      <div className="container contact-split-container">
        <motion.div
          className="contact-left"
          initial={{ x: -100, opacity: 0 }}
          animate={animateCards ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <h2>Contact Information</h2>
          <p>
            Reach out to <strong>Hadi Trade & Services - F.Z.E</strong> for any inquiries,
            partnerships, or business collaborations.
          </p>

          <div className="contact-details">
            <div className="detail-item">
              <h4>Office Address</h4>
              <p>C1 - 1F - SF12980, Ajman Free Zone, UAE</p>
            </div>
            <div className="detail-item">
              <h4>Phone</h4>
              <p>+971 52 909 3781</p>
            </div>
             <div className="detail-item">
              <h4> Company Number</h4>
              <p> <div className="detail-item">
             
              <p>+971 55 285 6028</p>
            </div></p>
            </div>
            <div className="detail-item">
              <h4>Email</h4>
              <p>info@haditrade.com</p>
            </div>
            <div className="detail-item">
              <h4>Manager</h4>
              <p>ABDUL</p>
            </div>
            <div className="detail-item">
              <h4>License No.</h4>
              <p>45582 (Valid till Sep 18, 2026)</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="contact-right"
          initial={{ x: 100, opacity: 0 }}
          animate={animateCards ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <h2>Send Us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Your Email" required />
            </div>
            <div className="form-row">
              <input type="tel" name="phone" placeholder="Phone Number" required />
              <input type="text" name="subject" placeholder="Subject" required />
            </div>
            <textarea name="message" placeholder="Your Message" rows="6" required></textarea>
            <motion.button
              type="submit"
              className="btn-get-touch"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSplit;

import React, { useEffect, useState } from "react";
import './ContactComponents.css'

const ContactComponents = () => {
  useEffect(() => {
    // Premium Smooth Scroll
    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) {
        e.preventDefault();
        const targetId = link.getAttribute("href");
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80, // Offset for fixed nav
            behavior: "smooth",
          });
        }
      }
    };
      document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent to the Royal Court! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };
  const footerStyle = {
  background: '#0a0a0a',
  
  padding: '20px 20px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center', // This centers everything horizontally
  textAlign: 'center',
  borderTop: '1px solid rgba(212, 175, 55, 0.2)',
  
};

const footerLogoStyle = {
  fontFamily: "'Cinzel', serif",
  fontSize: '2.5rem',
  color: '#d4af37',
  letterSpacing: '5px',
  marginBottom: '10px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '15px'
};

const footerLinkContainer = {
  display: 'flex',
  gap: '30px',
  margin: '25px 0',
};

  return (
     <>
   
       {/* NAVIGATION */}
      <nav className="glass-nav">
        <div className="logo">

          <a href="/"><span className="logo-icon">⚔</span> GUL KHAN</a>
        </div>
        <div className="nav-links">
          <a href="/heritage">Heritage</a>
          <a href="/menu">The Menu</a>
          {/* <a href="/gallery">Gallery</a> */}
          <a href="/contact">Contact</a>
        </div>
      </nav>
       <div className="contact-page-wrapper">
      {/* Header Section */}
      <div className="contact-hero">
        <p className="urdu-text">رابطہ کریں</p>
        <h1 className="contact-title">Contact The Dhaba</h1>
        <div className="gold-divider"></div>
      </div>

      <div className="contact-container">
        {/* Left Side: Contact Info */}
        <div className="contact-info-panel">
          <div className="info-block">
            <h3>Visit Us</h3>
            <p>607 Sawdust Rd, The Woodlands<br />Texas, 77380</p>
          </div>

          <div className="info-block">
            <h3>Royal Hours</h3>
            <p>Mon - Thu: 11:00 AM - 10:00 PM</p>
            <p>Fri - Sun: 11:00 AM - 11:00 PM</p>
          </div>

          <div className="info-block">
            <h3>Direct Line</h3>
            <p className="gold-link">+1 281-203-5020</p>
            <p className="gold-link">hospitality@hhwoodlands.com</p>
          </div>

          <div className="social-stack">
            <span>FOLLOW THE JOURNEY</span>
            <div className="social-links">
              <a href="#">FB</a>
              <a href="#">IG</a>
              <a href="#">TW</a>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="contact-form-panel">
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="YOUR NAME" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="input-group">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="SUBJECT" 
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
              />
            </div>
            <div className="input-group">
              <textarea 
                placeholder="YOUR MESSAGE" 
                rows="5" 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>
            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </div>
      </div>

      {/* Map Section */}
<section className="map-section-wrapper">
  <div className="map-container">
    
    {/* The actual Map */}
    <div className="map-frame">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3450.4633758362624!2d-95.463518!3d30.165819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8647394665555555%30x5555555555555555!2sThe%20Woodlands%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
        width="100%" 
        height="100%" 
        style={{ border: 0 }} 
        allowFullScreen="" 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        className="google-map-iframe"
      ></iframe>
    </div>

    {/* Floating Info Card */}
    <div className="map-info-card">
      <div className="card-accent-line"></div>
      <h3 className="gold-text">Visit the Kingdom</h3>
      <p className="address">
        1234 Emerald Forest Dr,<br />
        The Woodlands, TX 77380
      </p>
      <div className="contact-details">
        <span><strong className="gold-text">OPEN:</strong> 11:00 AM — 11:00 PM</span>
        <a href="tel:+123456789" className="phone-link">+1 (234) 567-890</a>
      </div>
      <a href="https://maps.google.com" target="_blank" className="btn-directions">
        GET DIRECTIONS
      </a>
      
      {/* Tiny Truck Art Detail */}
      <div className="truck-art-corner"></div>
    </div>

  </div>
</section>
    </div>
 
 {/* FOOTER */}
<footer className="main-footer" style={footerStyle}>
  
  {/* Centered Logo */}
  <div className="logo footer-logo" style={footerLogoStyle}>
    <span style={{fontSize: '1.5rem'}}>⚔</span> GUL KHAN
  </div>

  <p className="est" style={{ color: 'rgba(253, 245, 230, 0.6)', letterSpacing: '2px' }}>
    EST. 1998 — PESHAWAR ROAD
  </p>

  <div className="footer-links" style={footerLinkContainer}>
    <a href="#instagram" className="footer-link">Instagram</a>
    <a href="#facebook" className="footer-link">Facebook</a>
    <a href="#location" className="footer-link">Location</a>
  </div>

  <p className="copyright" style={{ fontSize: '0.75rem', opacity: 0.3, marginTop: '20px' }}>
    &copy; {new Date().getFullYear()} GUL KHAN PATHAN HOTEL. LUXURY DHABA CONCEPTS.
  </p>
</footer>
    </>
     );
};

export default ContactComponents;
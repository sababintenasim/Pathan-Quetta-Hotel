import React, { useEffect } from "react";
import "./HomeComponents.css";

// IMPORT ASSETS (This ensures the bundler finds them)
import menuChai from "../../assets/images/chai.jpg";
import menuParatha from "../../assets/images/Special Lacha Paratha.jpeg";
import menuRoll from "../../assets/images/opartah.jpg";
import menuPizza from "../../assets/images/pizzapratha.jpg";
import menuOmelette from "../../assets/images/Shahi Omelette.jpg";
import menuKabab from "../../assets/images/Mutton-Kabab-Paratha-Roll.png";
import aboutVideo from "../../assets/images/WhatsApp Video 2026-01-31 at 15.00.49.mp4";


// Special
// Import your local images
import pathanMan from "../../assets/images/pathanman.jpg";
import graphicImg from "../../assets/images/graphic.png";
import special2 from "../../assets/images/special2.png";
import special3 from "../../assets/images/special3.png";
import special4 from "../../assets/images/special4.png";
import special5 from "../../assets/images/cattle.png";



// DATA OBJECTS (Keeps the JSX clean and easy to update)
const MENU_ITEMS = [
  {
    id: 1,
    title: "Peshawari Karak Chai",
    desc: "Golden Karak Chai infused with star anise, cardamom, and saffron strands.",
    price: "150",
    img: menuChai,
  },
  {
    id: 2,
    title: "Special Lacha Paratha",
    desc: "Hand-stretched, 72-layer crispy bread shallow fried in organic desi ghee.",
    price: "120",
    img: menuParatha,
  },
  {
    id: 3,
    title: "Omelette Pratha Roll",
    desc: "Fluffy farm eggs whisked with fresh pratha & herbs, diced tomatoes, and spices.",
    price: "110",
    img: menuRoll,
  },
  {
    id: 4,
    title: "Pizza Pratha",
    desc: "Fluffy and soft dough pizza pratha, diced tomatoes, and heritage spices.",
    price: "220",
    img: menuPizza,
  },
  {
    id: 5,
    title: "Shahi Omelette",
    desc: "Fluffy farm eggs whisked with fresh herbs, diced tomatoes, and heritage spices.",
    price: "220",
    img: menuOmelette,
  },
  {
    id: 6,
    title: "Mutton Kabab Paratha Roll",
    desc: "Fluffy farm mutton kabab with fresh herbs, diced tomatoes, and heritage spices.",
    price: "220",
    img: menuKabab,
  },
];

const headingStyle = {
  fontSize: 'clamp(2rem, 4vw, 2.2rem)',
  fontFamily: "'Cinzel', serif",
  color: 'var(--gold)',
  marginBottom: '20px',
  letterSpacing: '2px', // Added for a more premium look
  textTransform: 'uppercase' // Added to match the Cinzel aesthetic
};
const urduheading ={
 fontSize: 'clamp(4rem, 6vw, 4.2rem)',
 marginBottom: '20px',
  letterSpacing: '2px', // Added for a more premium look
  textTransform: 'uppercase' // Added to match the Cinzel aesthetic
}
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
const HomeComponents = () => {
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

  return (
    <div className="home-wrapper">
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

      {/* HERO SECTION */}
      <header className="hero">
        <div className="hero-content">
          <div className="hero-urdu">گل خان پٹھان ہوٹل</div>
          <h1>The Royal Dhaba Experience</h1>
          <a href="/menu" className="btn-gold">Explore the Taste</a>
        </div>
      </header>

      <div className="truck-art-border"></div>

      {/* ABOUT / HERITAGE SECTION */}
      <section id="about" className="about-section">
        <div className="about-split">
          <div className="about-video-container">
            <video autoPlay muted loop playsInline>
              <source src={aboutVideo} type="video/mp4" />
            </video>
          </div>

          <div className="about-text">
       <h2 style={headingStyle}>The Legend of Karak</h2>
            <p>
              Gul Khan Pathan Hotel is more than a restaurant; it is a sanctuary
              of tradition. Inspired by the rugged peaks of the North and the
              vibrant spirit of Truck Art, we serve every cup of tea with a
              century of hospitality.
            </p>
            <br />
            <p>
              Our <i>Lacha Parathas</i> are hand-kneaded, and our{" "}
              <i>Doodh Patti</i> is slow-brewed over an open flame to achieve
              the perfect golden hue.
            </p>
          </div>
        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" className="menu-section">
        <div className="section-header">
          <div className="hero-urdu-sm" style={urduheading}>خاص پکوان</div>
          <h2>House Specialties</h2>
          <p className="subtitle">AUTHENTIC • FRESH • KARAK</p>
        </div>

        <div className="menu-container">
          {MENU_ITEMS.map((item) => (
            <div className="menu-card" key={item.id}>
              <div className="card-img-box">
                <img src={item.img} alt={item.title} loading="lazy" />
              </div>
              <div className="card-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="price">Rs. {item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="gallery-section">
        <div className="section-header">
          <h2>Visual Journey</h2>
        </div>
       <div className="gallery-grid">
  <div className="gallery-item"><img src={pathanMan} alt="Gallery" /></div>
  <div className="gallery-item"><img src={special3} alt="Gallery" /></div>
  <div className="gallery-item"><img src={graphicImg} alt="Gallery" /></div>
  <div className="gallery-item"><img src={special2} alt="Gallery" /></div>
  <div className="gallery-item"><img src={special5} alt="Gallery" /></div>
  <div className="gallery-item"><img src={special4} alt="Gallery" /></div>
  
  {/* FIX: Removed the relative path from the Unsplash URL */}
  <div className="gallery-item">
    <img src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=500" alt="Gallery" />
  </div>
</div>
      </section>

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
    </div>
  );
};

export default HomeComponents;
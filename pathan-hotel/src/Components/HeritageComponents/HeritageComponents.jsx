import React, { useEffect } from "react";
import legacyImg from '../../assets/images/pathanman.jpg';
import "./HeritageComponents.css";

const HeritageComponents = () => {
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
    
    <div className="heritage-page">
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
      {/* 1. CINEMATIC HERO HEADER */}
      <section className="heritage-hero">
        <div className="hero-overlay"></div>
        <div className="heritage-hero-content">
          <div className="urdu-title" style={{ WebkitTextStroke: '1px #d4af37' }}>ہماری پہچان</div>
          <h1 className="cinzel-font">The Royal Legacy</h1>
          <div className="gold-divider"></div>
          <p>ESTABLISHED 1998 — A JOURNEY OF TASTE AND TRADITION</p>
        </div>
      </section>

      {/* 2. THE STORY SECTION (Split Layout) */}
      <section className="heritage-story">
        <div className="story-container">
          <div className="story-image">
            <img src={legacyImg} alt="The Founder" />
            <div className="image-frame"></div>
          </div>
          <div className="story-text">
            <h2 className="cinzel-font">The Spirit of <span className="gold-text">Gul Khan</span></h2>
            <p>
              It began in the rugged terrains of the North, where hospitality isn't just a service—it’s a sacred oath. 
              Named after the legendary resilience of the Pathan spirit, Gul Khan Hotel was founded to bring the 
              authentic "Dhaba" experience from the roadside to the throne of luxury.
            </p>
            <p>
              Every cup of tea poured here carries the warmth of a thousand campfires and the strength of the mountains.
            </p>
          </div>
        </div>
      </section>

      {/* 3. TRUCK ART CULTURAL BANNER */}
      <section className="culture-banner">
        <div className="banner-content">
          <div className="truck-art-pattern"></div>
          <h3 className="cinzel-font">Where Art Meets Appetite</h3>
          <p>Our walls speak the language of the colorful trucks that traverse the Silk Road—vibrant, bold, and full of life.</p>
        </div>
      </section>

      {/* 4. THE GOLDEN TIMELINE */}
      <section className="timeline-section">
        <h2 className="cinzel-font text-center">Our Evolution</h2>
        <div className="timeline-container">
          <div className="timeline-item">
            <div className="year">1998</div>
            <div className="event">
              <h4>The First Coal Fire</h4>
              <p>The first pot of Doodh Patti was brewed on a small coal stove on Peshawar Road.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="year">2005</div>
            <div className="event">
              <h4>The Lacha Revolution</h4>
              <p>We perfected the 72-layer paratha, becoming a local legend for breakfast connoisseurs.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="year">2026</div>
            <div className="event">
              <h4>The Modern Heritage</h4>
              <p>Blending our deep roots with premium digital experiences and luxury dining.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE QUOTE */}
      <section className="heritage-quote">
        <div className="quote-box">
            <span className="quote-icon">“</span>
            <p>Har chai ki chuski mein aik sadi ki dastan hai.</p>
            <span className="quote-author">— GUL KHAN FAMILY</span>
        </div>
      </section>
    </div>
  );
};

export default HeritageComponents;
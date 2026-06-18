import React, { useEffect } from "react";
import './MenuComponents.css';



const MenuComponents = () => {
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) {
        e.preventDefault();
        const targetId = link.getAttribute("href");
        try {
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: "smooth",
            });
          }
        } catch {
          console.warn("Invalid smooth-scroll selector:", targetId);
        }
      }
      
    };
    
    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  return (
    <>
      <div className="body">
        <div className="menu-cards">
          <header>
            <a href="/">
              <p className="logo-urdu" style={{ fontSize: '3.5rem' }}>گل خان پٹھان ہوٹل<span> ⚔ </span></p>
            </a>
            <h2 className="brand-name">The Royal Dhaba Experience</h2>
            <p className="sub-brand">Quetta Cuisine • The Woodlands</p>
            <h1 className="main-title">Weekend Specials</h1>
          </header>

          <div className="menu-columns">
            {/* Left Column */}
            <div className="left-col">
              <div className="category">
                <h3 className="category-title">Karak Chai</h3>
                <div className="item">
                  <span className="item-name">Chai Cut</span>
                  <span className="item-price">$2.49</span>
                </div>
                <div className="item">
                  <span className="item-name">Chai Full</span>
                  <span className="item-price">$3.99</span>
                </div>
                <div className="item">
                  <span className="item-name">Malai Wala Cut</span>
                  <span className="item-price">$3.49</span>
                </div>
                <div className="item">
                  <span className="item-name">Malai Wala Cut Full</span>
                  <span className="item-price">$4.99</span>
                </div>
              </div>

              <div className="category">
                <h3 className="category-title">Food Menu</h3>
                <div className="item">
                  <span className="item-name">Special Lacha Paratha</span>
                  <span className="item-price">$4.99</span>
                </div>
                <div className="item">
                  <span className="item-name">Alu Paratha</span>
                  <span className="item-price">$7.99</span>
                </div>
                <div className="item">
                  <span className="item-name">Chicken Paratha</span>
                  <span className="item-price">$9.99</span>
                </div>
                <div className="item">
                  <span className="item-name">Chicken Cheese Paratha</span>
                  <span className="item-price">$11.99</span>
                </div>
                <div className="item">
                  <span className="item-name">Alu Cheese Paratha</span>
                  <span className="item-price">$9.49</span>
                </div>
                <div className="item">
                  <span className="item-name">Bun Kabab</span>
                  <span className="item-price">$8.99</span>
                </div>
                <div className="item">
                  <span className="item-name">Andy Wala Burger</span>
                  <span className="item-price">$8.99</span>
                </div>
              </div>

              <div className="category">
                <h3 className="category-title">Special Cuisine</h3>
                <div className="item">
                  <span className="item-name">Chicken Kabab Roll</span>
                  <span className="item-price">$10.99</span>
                </div>
                <div className="item">
                  <span className="item-name">Omelette Pratha Roll</span>
                  <span className="item-price">$8.99</span>
                </div>
                <div className="item">
                  <span className="item-name">Pizza Pratha</span>
                  <span className="item-price">$12.99</span>
                </div>
                <div className="item">
                  <span className="item-name">Shahi Omelette</span>
                  <span className="item-price">$8.49</span>
                </div>
                <div className="item">
                  <span className="item-name">Mutton Kabab Paratha Roll</span>
                  <span className="item-price">$13.99</span>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="right-col">
              <div className="category">
                <h3 className="category-title">Pulav's</h3>
                <div className="item">
                  <span className="item-name">Chicken 65</span>
                  <span className="item-price">$14.99</span>
                </div>
                <div className="item">
                  <div className="name-wrapper">
                    <span className="item-name">Mutton</span>
                    {/* <span className="item-description">(Chicken / Goat)</span> */}
                  </div>
                  <span className="item-price">$16.99</span>
                </div>
              </div>

              <div className="category">
                <h3 className="category-title">Biryani's</h3>
                <div className="item">
                  <div className="name-wrapper">
                    <span className="item-name">Beaf</span>
                    {/* <span className="item-description">(Shrimp / Chicken / Paneer / Egg)</span> */}
                  </div>
                  <span className="item-price">$15.99</span>
                </div>
                <div className="item">
                  <div className="name-wrapper">
                    <span className="item-name">Chicken</span>
                    {/* <span className="item-description">(Chicken / Paneer / Veg)</span> */}
                  </div>
                  <span className="item-price">$14.99</span>
                </div>
                <div className="item">
                  <div className="name-wrapper">
                    <span className="item-name">Mutton Biryani</span>
                    {/* <span className="item-description">(Chicken / Goat / Shrimp)</span> */}
                  </div>
                  <span className="item-price">$16.49</span>
                </div>
              </div>

              <div className="featured-image-container">
                <div className="featured-circle"></div>
                <p style={{ 
                  fontSize: '0.6rem', 
                  color: 'var(--gold)', 
                  marginTop: '10px', 
                  letterSpacing: '2px' 
                }}>
                  THE ROYAL EXPERIENCE
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuComponents;
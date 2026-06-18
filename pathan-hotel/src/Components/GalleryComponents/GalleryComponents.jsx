import React, { useEffect } from "react";
const GalleryComponents = () => {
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
    <>
    <div><h1>hello</h1></div>
    </>
     );
};

export default GalleryComponents;
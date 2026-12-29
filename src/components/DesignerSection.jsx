import React from 'react';
import { Link } from 'react-router-dom';
import image from "../images/school_uniform.webp";
import image1 from "../images/shirt.webp";
import image5 from "../images/suits_2.webp";
import image4 from "../images/fabric.webp";
import image3 from "../images/chef_coat.webp";


const DesignerSection = () => {
  // Per-image dimensions match the files' natural size, so the pre-load box
  // matches the loaded box instead of snapping from square to portrait.
  const imageList = [
    { src: image3, alt: "Chef coat produced by North West, Madurai", width: 1024, height: 1536 },
    { src: image1, alt: "Formal shirt tailoring by North West, Madurai", width: 1024, height: 1024 },
    { src: image4, alt: "Premium suiting fabric stocked by North West", width: 1024, height: 1536 },
    { src: image, alt: "School uniform manufactured by North West, Tamil Nadu", width: 1024, height: 1536 },
    { src: image4, alt: "Shirting fabric selection at North West, Madurai", width: 1024, height: 1536 },
    { src: image5, alt: "Complete bespoke suit with accessories from North West", width: 1024, height: 1536 },
  ];

  return (
    <section id="catalogue" className="designer-section">
      <div className="container">
        <div className="section-title">
          <h2>Designer Uniforms</h2>
          <p>Custom designed uniforms for all industries, crafted with precision and style</p>
        </div>
        
        <div className="designer-grid">
          {imageList.map((item, index) => (
            <div key={index}>
              <img 
                src={item.src} 
                alt={item.alt}
                className="designer-img"
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
          
          <div className="designer-content">
            <h3>Designer Uniforms</h3>
            <p>Explore our catalogue of professionally designed uniforms for hotels, hospitals, schools and corporate offices across Tamil Nadu.</p>
            <Link to="/uniforms-in-tamilnadu" className="hero-btn">VIEW CATALOG</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignerSection;
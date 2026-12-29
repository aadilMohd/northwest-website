import React from 'react';
import { Link } from 'react-router-dom';
import elegant_cat from "../images/categories/elegant.webp";
import designs_cat from "../images/categories/designs.webp";
import comfort_cat from "../images/categories/comfort_image.webp";

/**
 * Three cards, each linking to a real service page. Before this they all pointed
 * at `#contact`, which gave crawlers no path from the homepage to the two pages
 * that actually rank.
 */
const FeaturedCategories = () => {
  const featuredCategories = [
    {
      title: "UNIFORM SOLUTIONS",
      image: designs_cat,
      alt: "Corporate and school uniform designs by North West, Madurai",
      description: "Custom uniforms for hospitality, healthcare, education and corporate teams",
      href: "/uniforms-in-tamilnadu",
      cta: "EXPLORE UNIFORMS",
    },
    {
      title: "BESPOKE SUITS",
      image: elegant_cat,
      alt: "Elegant bespoke suit tailored by North West in Madurai",
      description: "Wedding suits, blazers and formal wear cut to your measurements",
      href: "/suits-and-tailoring-madurai",
      cta: "EXPLORE SUITS",
    },
    {
      title: "OUR WORK",
      image: comfort_cat,
      alt: "Collection of finished uniforms and garments made by North West",
      description: "See the garments we have made for clients across Tamil Nadu",
      href: "/gallery",
      cta: "VIEW GALLERY",
    },
  ];

  return (
    <section className="featured-categories">
      <div className="container">
        <div className="section-title">
          <h2>Featured Categories</h2>
          <p>Explore our exclusive collection tailored for various industries and requirements</p>
        </div>

        <div className="grid-3">
          {featuredCategories.map((category) => (
            <div key={category.title} className="category-card">
              <img
                src={category.image}
                alt={category.alt}
                className="category-img"
                width="1000"
                height="667"
                loading="lazy"
                decoding="async"
              />
              <div className="category-overlay">
                <h3 className="category-title">{category.title}</h3>
                <p className="category-description">{category.description}</p>
                <Link to={category.href} className="category-btn">
                  {category.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;

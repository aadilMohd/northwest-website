import React from 'react';
import HeroSlider from '../components/HeroSlider';
import FeaturedCategories from '../components/FeaturedCategories';
import DesignerSection from '../components/DesignerSection';
import Gallery from '../components/Gallery';
import ClientsSection from '../components/ClientsSection';
import AboutSection from '../components/AboutSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import FaqSection from '../components/FaqSection';
import { HOME_FAQ } from '../seo/content';

const Home = () => {
  return (
    <>
      {/* Each of your components is a section on the homepage */}
      {/* The 'id' on each section component is crucial for hash linking */}
      <HeroSlider />
      <FeaturedCategories />
      <DesignerSection /> {/* This component has id="catalogue" internally */}
      <Gallery /> {/* This component has id="gallery" internally */}
      <ClientsSection /> {/* This component has id="clients" internally */}
      <AboutSection /> {/* This component has id="about" internally */}
      <TestimonialsSection /> {/* This component has id="testimonials" internally */}
      <ContactSection /> {/* This component has id="contact" internally */}
      {/* FAQ sits last, matching the service pages. */}
      <FaqSection faqs={HOME_FAQ} />
    </>
  );
};

export default Home;
import React from 'react';
import AboutSection from '../components/AboutSection';
import TestimonialsSection from '../components/TestimonialsSection';

const About = () => {
    return (
        <>
            <div className="pt-24">
                {/* It's best practice for each page to have its own unique H1 tag for SEO. */}
                <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 text-center my-8">About North West</h1>
                <AboutSection />
                <TestimonialsSection />
            </div>
        </>
    );
};

export default About;

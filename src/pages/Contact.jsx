import React from 'react';
import ContactSection from '../components/ContactSection';

const Contact = () => {
    return (
        <>
            <div className="pt-24">
                {/* It's best practice for each page to have its own unique H1 tag for SEO. */}
                <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 text-center my-8">Contact Us</h1>
                <ContactSection />
            </div>
        </>
    );
};

export default Contact;
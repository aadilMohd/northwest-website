import React from 'react';
import Gallery from '../components/Gallery';

const GalleryPage = () => {
    return (
        <>
            <div className="pt-24">
                {/* The Gallery component itself has an H2, so we add an H1 here for better page structure. */}
                <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 text-center my-8">Our Work</h1>
                <Gallery />
            </div>
        </>
    );
};

export default GalleryPage;

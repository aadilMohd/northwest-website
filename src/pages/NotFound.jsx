import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Unknown URLs land here. <RouteSeo /> in App.jsx already flags the document
 * noindex, so this component only needs to give the visitor a way back.
 */
const NotFound = () => {
  return (
    <>
      <div className="pt-24">
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold tracking-widest text-gray-500">404</p>
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 mt-4">
              Page not found
            </h1>
            <p className="text-gray-600 mt-4 max-w-xl mx-auto">
              The page you are looking for does not exist or has moved. Try one of
              the links below, or call us on 0452 4524259.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link
                to="/suits-and-tailoring-madurai"
                className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800"
              >
                Suits &amp; Tailoring
              </Link>
              <Link
                to="/uniforms-in-tamilnadu"
                className="border border-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-black hover:text-white"
              >
                Uniforms
              </Link>
              <Link
                to="/"
                className="border border-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-black hover:text-white"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default NotFound;

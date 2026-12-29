import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import NotFound from './pages/NotFound';

import './styles/globals.css';

// Route-level code splitting: visitors only download the page they open.
const Home = lazy(() => import('./pages/Home'));
const SuitsAndTailoring = lazy(() => import('./pages/SuitsAndTailoring'));
const Uniforms = lazy(() => import('./pages/Uniforms'));
const About = lazy(() => import('./pages/About'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const Contact = lazy(() => import('./pages/Contact'));

const App = () => {
  return (
    <div>
      <Navbar />
      <ScrollToTop />
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/suits-and-tailoring-madurai"
              element={<SuitsAndTailoring />}
            />
            <Route path="/uniforms-in-tamilnadu" element={<Uniforms />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact-us" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default App;

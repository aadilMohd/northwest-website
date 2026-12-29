import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import NotFound from './pages/NotFound';
import { getSeoForPath } from './seo/routeSeo';
import Seo from './components/Seo';

import './styles/globals.css';

// Route-level code splitting: visitors only download the page they open.
const Home = lazy(() => import('./pages/Home'));
const SuitsAndTailoring = lazy(() => import('./pages/SuitsAndTailoring'));
const Uniforms = lazy(() => import('./pages/Uniforms'));
const About = lazy(() => import('./pages/About'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const Contact = lazy(() => import('./pages/Contact'));

const RouteSeo = () => {
  const { pathname } = useLocation();
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return <Seo seo={getSeoForPath(normalized)} />;
};

const App = () => {
  return (
    <div>
      <Navbar />
      <ScrollToTop />
      <RouteSeo />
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

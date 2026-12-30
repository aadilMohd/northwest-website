import React from 'react';
import { Link } from 'react-router-dom';
import FaqSection from '../components/FaqSection';
import ClientsSection from '../components/ClientsSection';
import { UNIFORM_FAQ, SERVICE_CATEGORIES } from '../seo/content';
import uniformImage from '../images/categories/designs.webp';

const INDUSTRIES = [
  'Hotels & Restaurants',
  'Hospitals & Clinics',
  'Schools & Colleges',
  'Factories & Laboratories',
  'Security & Facility Staff',
  'Retail & Corporate Offices',
];

const CAPABILITIES = [
  { title: 'Bulk Production', body: 'Dedicated production lines for runs of 50 to 5,000 pieces with consistent sizing, colour and stitching across the batch.' },
  { title: 'Brand Matching', body: 'We work from your logo files, Pantone references or an existing sample, and offer embroidery, screen print and dye-sublimation.' },
  { title: 'Approved Samples', body: 'A stitched sample is produced and signed off before bulk production begins, so nothing is manufactured twice.' },
  { title: 'On-File Patterns', body: 'Repeat orders reuse your saved measurements and patterns, which makes re-stocking uniforms fast and predictable.' },
  { title: 'Delivery Across TN', body: 'We deliver to sites across Tamil Nadu — Chennai, Coimbatore, Trichy, Salem and the whole Madurai region.' },
  { title: 'After-Sale Alterations', body: 'Sizing issues are corrected in-house. We keep your order on record so replacements and additions match the original run.' },
];

const Uniforms = () => {
  return (
    <>
      <div className="pt-24">
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900">Leading Uniform Suppliers in Madurai &amp; Tamil Nadu</h1>
              <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
                For over 35 years, North West has been the trusted partner for institutions and
                businesses seeking durable, stylish and comfortable uniforms. We handle bulk orders
                with precision and care — from a single team to a statewide rollout.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-serif mb-6 text-gray-800">Our Uniform Categories</h2>
                <div className="space-y-4 text-gray-700">
                  {SERVICE_CATEGORIES.map((category) => (
                    <div key={category.title} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                      <h3 className="font-bold text-xl mb-2">{category.title}</h3>
                      <p>{category.body}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                  <img src={uniformImage} alt="Collection of corporate and school uniforms made by North West in Tamil Nadu" className="rounded-lg shadow-lg w-full h-auto object-cover" width="1000" height="667" loading="eager" decoding="async" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-gray-900">Industries We Supply</h2>
              <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
                Uniform programmes built around the way your staff actually work — heat, movement,
                hygiene, laundering cycles and brand presentation all taken into account.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {INDUSTRIES.map((industry) => (
                <div key={industry} className="p-5 bg-white rounded-lg border border-gray-200 text-center font-semibold text-gray-800">
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-gray-900">Why Institutions Choose North West</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {CAPABILITIES.map((item) => (
                <div key={item.title} className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-xl mb-2 font-serif">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold font-serif text-gray-900 mb-4">Request a Bulk Quote</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-6">
              Tell us the quantity, the role each uniform is for and your deadline. We will send a
              written quote with fabric options and lead time within one working day.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact-us" className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800">Get a Quote</Link>
              <Link to="/gallery" className="border border-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-black hover:text-white">See Our Work</Link>
            </div>
          </div>
        </section>
      </div>

      <ClientsSection />

      {/* FAQ sits last: it is the final thing a visitor reads before leaving. */}
      <FaqSection faqs={UNIFORM_FAQ} />
    </>
  );
};

export default Uniforms;

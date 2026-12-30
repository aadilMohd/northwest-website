import React from 'react';
import { Link } from 'react-router-dom';
import FaqSection from '../components/FaqSection';
import { SUIT_FAQ } from '../seo/content';
import suitImage1 from '../images/suits.webp';
import suitImage2 from '../images/suits_2.webp';

const SUIT_TYPES = [
  {
    title: 'Business & Executive Suits',
    body: 'Two- and three-piece suits in wool and wool-blend fabrics, cut for long days at the office and built to hold their press.',
  },
  {
    title: 'Wedding & Occasion Wear',
    body: 'Sherwanis, bandhgalas, tuxedos and slim-fit wedding suits in silk, velvet and fine wool, with matching shirts and stoles.',
  },
  {
    title: 'Blazers & Sport Coats',
    body: 'Single- and double-breasted blazers in classic and contemporary cuts, available as ready-to-wear alterations or fully made to measure.',
  },
  {
    title: 'Shirts & Trouser Tailoring',
    body: 'Custom-formal shirts and trousers tailored from Raymond and Grasim shirting, with collar, cuff and fit options of your choosing.',
  },
];

const PROCESS = [
  { step: '1', title: 'Consultation & Fabric', body: 'Sit down with a tailor, choose from our Raymond and Grasim range and settle on the cut, lining and detailing.' },
  { step: '2', title: 'Precise Measurements', body: 'We take a full set of measurements and note your posture and preference for shoulder, sleeve and break.' },
  { step: '3', title: 'Cutting & Stitching', body: 'Your garment is cut and stitched by master tailors in our Madurai workshop — never outsourced.' },
  { step: '4', title: 'Fitting & Finish', body: 'Try it on, we mark and alter, and the finished garment is pressed and delivered. Alterations are included.' },
];

const SuitsAndTailoring = () => {
  return (
    <>
      <div className="pt-24"> {/* Padding to offset fixed navbar */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900">Expert Tailoring &amp; Bespoke Suits in Madurai</h1>
              <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
                At North West we believe a suit is more than clothing — it is a statement of personal
                style and confidence. Our master tailors combine over three decades of craftsmanship with
                the finest Raymond and Grasim fabrics to create suits that are uniquely yours.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
               <div className="grid grid-cols-2 gap-4">
                  <img src={suitImage1} alt="Perfectly crafted corporate suit in Madurai" className="rounded-lg shadow-lg w-full h-auto object-cover" width="1024" height="1536" loading="eager" decoding="async" />
                  <img src={suitImage2} alt="Complete bespoke suit with accessories" className="rounded-lg shadow-lg w-full h-auto object-cover mt-8" width="1024" height="1536" loading="lazy" decoding="async" />
              </div>
              <div>
                <h2 className="text-3xl font-serif mb-6 text-gray-800">The North West Tailoring Promise</h2>
                <div className="space-y-6 text-gray-700">
                    <div className="flex items-start">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-black text-white flex items-center justify-center font-bold mr-4">1</div>
                        <div>
                            <h3 className="font-bold text-lg">Unmatched Precision &amp; Fit</h3>
                            <p>From the initial measurement to the final stitch, we ensure a flawless fit. We are known as the best tailoring shop in Madurai for a reason.</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-black text-white flex items-center justify-center font-bold mr-4">2</div>
                        <div>
                            <h3 className="font-bold text-lg">Premium Fabric Selection</h3>
                            <p>As authorised dealers of Raymond and Grasim in Madurai, we provide an unparalleled selection of high-quality materials for your custom suits.</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-black text-white flex items-center justify-center font-bold mr-4">3</div>
                        <div>
                            <h3 className="font-bold text-lg">For Every Occasion</h3>
                            <p>Whether you need a sharp business suit, an elegant wedding suit or a custom blazer, we cater to all your formal wear needs in Tamil Nadu.</p>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-gray-900">Suits We Tailor</h2>
              <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
                Every garment is made to measure in our North Chitrai Street workshop — nothing is
                imported, and every fitting happens in person.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {SUIT_TYPES.map((item) => (
                <div key={item.title} className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-xl mb-2 font-serif">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-gray-900">How a Bespoke Order Works</h2>
              <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
                From first measurement to final press, most suits are ready in 10 to 14 working days.
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {PROCESS.map((item) => (
                <div key={item.step} className="text-center">
                  <div className="h-12 w-12 rounded-full bg-black text-white flex items-center justify-center font-bold mx-auto mb-4">{item.step}</div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold font-serif text-gray-900 mb-4">Book Your Fitting</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-6">
              Visit the showroom at 36/28 North Chitrai Street, Madurai Main, or send us your
              measurements and requirements — we reply within one working day.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact-us" className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800">Contact North West</Link>
              <Link to="/gallery" className="border border-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-black hover:text-white">See Our Work</Link>
            </div>
          </div>
        </section>

        {/* FAQ sits last: it is the final thing a visitor reads before leaving. */}
        <FaqSection faqs={SUIT_FAQ} />
      </div>
    </>
  );
};

export default SuitsAndTailoring;

/**
 * Copy that is rendered on the page AND emitted as structured data, kept in one
 * file so the visible FAQ and the FAQPage JSON-LD can never drift apart
 * (search engines reject schema that does not match what a visitor can read).
 */

export const SUIT_FAQ = [
  {
    question: 'Which is the best tailoring shop in Madurai for suits?',
    answer:
      'North West, on North Chitrai Street in Madurai Main, has been tailoring suits for over 30 years. Our master tailors handle bespoke suits, wedding suits, blazers and formal wear using authorised Raymond and Grasim fabrics, with a fitting and alteration included on every order.',
  },
  {
    question: 'How long does a bespoke suit take to make?',
    answer:
      'A standard bespoke suit is ready in 10 to 14 working days from the first measurement. Alterations and re-fittings are included, so we recommend booking at least three weeks ahead of a wedding or event.',
  },
  {
    question: 'Do you provide wedding suits and sherwanis?',
    answer:
      'Yes. We tailor wedding suits, blazers, bandhgalas and sherwanis in silk, velvet and fine wool blends, with matching shirts, stoles and accessories. Fabric selection and design consultation are free.',
  },
  {
    question: 'Which fabric brands do you stock?',
    answer:
      'We are authorised dealers for Raymond and Grasim in Madurai, and we also stock a curated range of suiting and shirting materials from other premium mills. You can buy fabric by the metre or have it stitched into a finished garment.',
  },
  {
    question: 'Do you take bulk and corporate orders?',
    answer:
      'Yes. We supply tailored formal wear and blazers for corporate teams, hotels and events, with volume pricing, a single point of contact and delivery across Tamil Nadu.',
  },
];

export const UNIFORM_FAQ = [
  {
    question: 'Who is a reliable uniform manufacturer in Tamil Nadu?',
    answer:
      'North West has manufactured uniforms in Madurai for over 30 years and supplies corporate, school, hospital and industrial clients across Tamil Nadu. We handle design, fabric sourcing, stitching and bulk delivery under one roof.',
  },
  {
    question: 'What is the minimum order quantity for uniforms?',
    answer:
      'There is no fixed minimum for corporate and hospital orders — we accept runs from a single team upwards. School and institutional batches are usually priced best from 50 pieces per design, but we will quote on any quantity.',
  },
  {
    question: 'How long does a bulk uniform order take?',
    answer:
      'Standard bulk orders are delivered in 15 to 21 working days after samples are approved. Repeat orders for the same design are usually faster because we keep your measurements and patterns on file.',
  },
  {
    question: 'Can you match our company colours and logo?',
    answer:
      'Yes. We work from your brand guidelines or Pantone references, and offer embroidery, screen printing and dye-sublimation for logos, names and badges. A stitched sample is approved before bulk production starts.',
  },
  {
    question: 'Which industries do you supply uniforms to?',
    answer:
      'We supply hotels and restaurants, hospitals and clinics, schools and colleges, factories, security firms, retail chains and corporate offices throughout Tamil Nadu.',
  },
];

/**
 * The four questions surfaced on the homepage. They are deliberately a subset
 * of the two service FAQs so the copy stays short while the schema stays honest.
 */
export const HOME_FAQ = [SUIT_FAQ[0], SUIT_FAQ[3], UNIFORM_FAQ[0], UNIFORM_FAQ[4]];

export const SERVICE_CATEGORIES = [
  {
    title: 'Corporate & Hospitality Uniforms',
    body: 'Elegant, hard-wearing uniforms for hotels, hospitals and corporate offices across Tamil Nadu, tailored to your brand colours and logo.',
  },
  {
    title: 'School & College Uniforms',
    body: 'Comfortable, long-lasting uniforms that students wear with pride, produced in bulk with consistent sizing season after season.',
  },
  {
    title: 'Industrial & Healthcare Workwear',
    body: 'Functional, safe and hygienic workwear built for the specific demands of manufacturing floors, laboratories and healthcare settings.',
  },
];

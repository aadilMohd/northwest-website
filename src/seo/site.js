/**
 * Single source of truth for every piece of business information that appears
 * in metadata, structured data, the footer and the contact page.
 *
 * If the business moves or changes its number, edit it HERE and nowhere else —
 * inconsistent NAP (name / address / phone) is one of the biggest trust signals
 * for both local SEO and answer engines.
 */

export const SITE = {
  name: 'North West',
  legalName: 'North West',
  alternateName: ['Northwest', 'Northwest Madurai', 'NORTHWEST'],
  url: 'https://northwestmadurai.com',
  logo: 'https://northwestmadurai.com/logo512.png',
  ogImage: 'https://northwestmadurai.com/og-image.png',
  description:
    'North West is a Madurai-based textile and uniform specialist founded in 1990, offering bespoke suits, expert tailoring and corporate, school and industrial uniforms as an authorised dealer for Raymond and Grasim.',
  telephone: '+914524524259',
  telephoneDisplay: '0452 4524259',
  email: 'mdthahir@ymail.com',
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Credit Card, Debit Card, Bank Transfer',
  foundingDate: '1990',
  foundingLocation: 'Madurai, Tamil Nadu, India',
  founder: 'Akbar Omar',
  currentLeader: 'Mohammed Thahir Akbar',

  address: {
    streetAddress: '36/28, North Chitrai St, Madurai Main',
    addressLocality: 'Madurai',
    addressRegion: 'Tamil Nadu',
    postalCode: '625001',
    addressCountry: 'IN',
  },
  get addressDisplay() {
    return `${this.address.streetAddress}, ${this.address.addressLocality}, ${this.address.addressRegion} ${this.address.postalCode}`;
  },
  // Matches the Google Maps pin for 36/28 North Chitrai St (the old
  // "Grasim" listing at the same address) — not the temple coordinates.
  geo: {
    latitude: 9.920746,
    longitude: 78.118954,
  },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=North+West+36%2F28+North+Chitrai+St+Madurai+Main+Madurai+Tamil+Nadu+625001',

  /** Opening hours are shown as "Mon-Sat" — replace with exact hours if known. */
  openingHours: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '21:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '11:00',
      closes: '18:00',
    },
  ],

  areaServed: ['Madurai', 'Tamil Nadu'],
  // Real profile URLs only (Facebook, Instagram, Justdial, etc.). Left empty
  // until the business supplies them — network root URLs are worse than none.
  sameAs: [],
};

export const BRANDS = ['Raymond', 'Grasim'];

export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/suits-and-tailoring-madurai', label: 'Suits & Tailoring' },
  { path: '/uniforms-in-tamilnadu', label: 'Uniforms' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/about-us', label: 'About' },
  { path: '/contact-us', label: 'Contact' },
];

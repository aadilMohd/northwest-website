import React from 'react';

/**
 * Renders a list of question/answer pairs.
 *
 * The same data feeds the FAQPage JSON-LD in `src/seo/routeSeo.js`, so the
 * schema and what a visitor can read can never drift apart — a requirement for
 * search engines, and the reason answer engines can quote these answers.
 */
const FaqSection = ({ id = 'faq', eyebrow = 'GOOD TO KNOW', title = 'Frequently Asked Questions', faqs }) => {
  if (!faqs?.length) return null;

  return (
    <section id={id} className="faq-section" aria-labelledby={`${id}-heading`}>
      <div className="container">
        <div className="section-title">
          <span>{eyebrow}</span>
          <h2 id={`${id}-heading`}>{title}</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq-item">
              <summary className="faq-question">{faq.question}</summary>
              <p className="faq-answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;

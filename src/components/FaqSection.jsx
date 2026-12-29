import React from 'react';

/**
 * Renders a list of question/answer pairs.
 *
 * The copy lives in `src/seo/content.js` so the same answers can be reused
 * anywhere else on the site without drifting out of sync with what the visitor
 * reads here.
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

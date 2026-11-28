'use client';

import { useState } from 'react';

interface FaqAccordionProps {
  faqs: string[][] | [string, string][] | readonly (readonly string[])[];
}

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="shell faq-list">
      {faqs.map(([q, a], i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className={`faq ${isOpen ? 'open' : ''}`}>
            <button
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={`answer-${i}`}
              type="button"
            >
              {q}
              <span>{isOpen ? '−' : '+'}</span>
            </button>
            <div
              className="answer"
              id={`answer-${i}`}
              style={{ display: isOpen ? 'block' : 'none' }}
            >
              <p>{a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

'use client';

import { useState } from 'react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId(prev => (prev === id ? null : id));
  }

  return (
    <div className="divide-y divide-gray-200 border-y border-gray-200">
      {items.map(item => {
        const isOpen = openId === item.id;
        const answerId = `faq-answer-${item.id}`;

        return (
          <div key={item.id}>
            <button
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={answerId}
              className={`w-full flex items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${
                isOpen ? 'border-l-4 border-primary' : 'border-l-4 border-transparent'
              }`}
            >
              <span className="text-gray-900 font-medium">{item.question}</span>
              <span
                className={`flex-shrink-0 text-primary transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : 'rotate-0'
                }`}
                aria-hidden="true"
              >
                ▼
              </span>
            </button>

            {/* Grid trick for smooth height animation in Tailwind v4 */}
            <div
              id={answerId}
              className={`grid transition-all duration-300 ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-gray-600 px-6 pb-5 pt-1 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { steps } from '@/data/content';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';
import { invite } from '@/lib/links';

export default function HowToStartSection() {
  const { language } = useLanguage();
  return (
    <section id="how-to-start" className="block-section">
      <h2 className="section-title">{translations[language].sections.howToStart}</h2>
      <ol className="steps">
        {steps[language].map(([title, detail], i) => (
          <li key={i}>
            <span className="font-display" aria-hidden="true">0{i + 1}</span>
            <h3>
              {i === 0 ? (
                <a href={invite} target="_blank" rel="noopener noreferrer">
                  {title} <ArrowUpRight size={16} className="inline" aria-hidden="true" />
                </a>
              ) : title}
            </h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

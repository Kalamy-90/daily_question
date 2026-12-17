import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { faqData } from '@/data/content';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';
import { discord } from '@/lib/links';

export default function FaqSection() {
  const { language } = useLanguage();
  const items = faqData[language];
  return (
    <section id="faq" className="block-section">
      <h2 className="section-title">{translations[language].sections.faq}</h2>
      {items.map(([question, answer, isSupport], index) => (
        <details key={index}>
          <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
          {Array.isArray(answer)
            ? <ul className="list-disc pl-5">{answer.map(line => <li key={line}>{line}</li>)}</ul>
            : <p>{isSupport ? <a href={discord} target="_blank" rel="noopener noreferrer">{answer} <ArrowUpRight size={16} className="inline" aria-hidden="true" /></a> : answer}</p>}
        </details>
      ))}
    </section>
  );
}

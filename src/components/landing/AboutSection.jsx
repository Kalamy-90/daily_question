import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';
import { discord } from '@/lib/links';
import { Invite } from './LandingHeader';

export default function AboutSection() {
  const { language } = useLanguage();
  const { about, sections } = translations[language];
  return (
    <>
      <section id="about" className="block-section text-center">
        <img src="/kalamy.webp" loading="lazy" width="56" height="56" className="mx-auto mb-4 rounded-2xl" alt="Kalamy’s Team" />
        <h2 className="font-display text-3xl font-bold text-amber-100">{about.title}</h2>
        <p className="mx-auto my-4 max-w-xl leading-7 text-slate-300">{about.description}</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-amber-200">
          <a href="https://lexibourse.netlify.app/" target="_blank" rel="noopener noreferrer">Lexi Bourse <ArrowUpRight size={16} className="inline" aria-hidden="true" /></a>
          <a href={discord} target="_blank" rel="noopener noreferrer">Discord <ArrowUpRight size={16} className="inline" aria-hidden="true" /></a>
          <a href="mailto:kalamys.team@gmail.com">{about.contact}</a>
          <a href="https://fr.fiverr.com/s/DBp51wo" target="_blank" rel="noopener noreferrer">Fiverr <ArrowUpRight size={16} className="inline" aria-hidden="true" /></a>
        </div>
      </section>
      <section className="final-cta">
        <h2 className="section-title">{sections.final}</h2>
        <Invite />
      </section>
    </>
  );
}

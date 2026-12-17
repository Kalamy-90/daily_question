import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';
import { discord, vote } from '@/lib/links';

export default function PageFooter() {
  const { language } = useLanguage();
  const { nav, footer } = translations[language];
  const en = language === 'en';
  return (
    <footer className="relative border-t border-white/10 py-8 text-center text-sm text-slate-400">
      <nav className="mb-5 flex flex-wrap justify-center gap-x-6 gap-y-3 text-slate-300">
        <a href={discord} target="_blank" rel="noopener noreferrer">{nav.support}</a>
        <a href={vote} target="_blank" rel="noopener noreferrer">{nav.vote}</a>
        <a href={en ? '/en/terms/' : '/conditions-utilisation/'}>{nav.terms}</a>
        <a href={en ? '/en/privacy/' : '/politique-confidentialite/'}>{nav.privacy}</a>
      </nav>
      <p>© {new Date().getFullYear()} Daily Question · {footer.builtBy}</p>
    </footer>
  );
}

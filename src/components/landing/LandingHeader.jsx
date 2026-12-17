import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight, CheckCircle2, Languages, Server, Gamepad2, Star } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';
import { invite } from '@/lib/links';
import SupportDialog from './SupportDialog';

export function Invite({ compact = false }) {
  const { language } = useLanguage();
  const t = translations[language].nav;
  return (
    <a className={compact ? 'invite small' : 'invite'} href={invite} target="_blank" rel="noopener noreferrer">
      {!compact && <svg viewBox="0 0 24 24" fill="currentColor" width="23" height="23" aria-hidden="true">
        <path d="M20.3 4.6a20 20 0 0 0-5-1.6l-.6 1.3a19 19 0 0 0-5.4 0L8.7 3a20 20 0 0 0-5 1.6C.5 9.2-.3 13.6.1 17.8a20 20 0 0 0 6 3.1l1.3-2.1a13 13 0 0 1-2-1l.5-.4a14.5 14.5 0 0 0 12.2 0l.5.4-2 1 1.3 2.1a20 20 0 0 0 6-3.1c.5-4.9-.9-9.5-3.6-13.2ZM8 15.4c-2.8 0-2.8-5.1 0-5.1s2.8 5.1 0 5.1Zm8 0c-2.8 0-2.8-5.1 0-5.1s2.8 5.1 0 5.1Z" />
      </svg>}
      {compact ? t.shortInvite : t.invite}
      <ArrowUpRight size={compact ? 16 : 19} aria-hidden="true" />
    </a>
  );
}

function Navigation({ t }) {
  const { language, toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuTarget = useRef(null);
  const [pastInvite, setPastInvite] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setPastInvite(entry.boundingClientRect.bottom < 0);
    });
    observer.observe(document.querySelector('.hero .invite'));
    return () => observer.disconnect();
  }, []);
  function focusDestination(event) {
    // Keep Radix's usual focus return when the menu was dismissed without following a link.
    const heading = menuTarget.current?.querySelector('h2');
    menuTarget.current = null;
    if (!heading) return;
    event.preventDefault();
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }

  const links = ['features', 'commands', 'faq', 'about'].map(id =>
    <a key={id} href={'#' + id} onClick={() => {
      if (open) {
        menuTarget.current = document.getElementById(id);
        setOpen(false);
      }
    }}>{t.nav[id]}</a>
  );
  return (
    <header className="masthead">
      <div className={pastInvite ? 'nav-glass past-invite' : 'nav-glass'}>
        <a className="brand font-display" href="#top" aria-label="Daily Question">
          <img width="36" height="36" src="/daily-question.webp" alt="" />
          <span>Daily Question</span>
        </a>
        <nav className="desktop-links">{links}</nav>
        <SupportDialog support={t.support} close={t.sections.close} />
        <div className="languages">
          {['fr', 'en'].map(code => (
            <button key={code} lang={code} aria-pressed={language === code}
              aria-label={code === 'fr' ? 'FR – Français' : 'EN – English'}
              onClick={() => toggleLanguage(code)}>{code.toUpperCase()}</button>
          ))}
        </div>
        <Invite compact />
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="menu-toggle" aria-label={t.nav.menu}><Menu size={22} /></DialogTrigger>
          <DialogContent className="max-h-[92dvh] w-[92vw] max-w-sm overflow-y-auto rounded-3xl bg-[#10111f] p-6 text-slate-100"
            aria-describedby={undefined} onCloseAutoFocus={focusDestination}>
            <DialogTitle className="font-display text-2xl text-amber-100">{t.nav.menu}</DialogTitle>
            <DialogClose className="dialog-x" aria-label={t.sections.close}><X size={20} /></DialogClose>
            <nav className="mobile-links">{links}</nav>
            <Invite />
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}

function Statistics({ stats }) {
  const items = [
    [Server, '+' + stats.serversValue, stats.serversLabel],
    [Gamepad2, '+' + stats.playersValue, stats.playersLabel],
    [Star, stats.ratingValue, stats.ratingLabel],
  ];
  return (
    <ul className="statistics" aria-label={stats.ariaLabel}>
      {items.map(([Icon, value, label]) => (
        <li key={label}>
          <strong className="font-display">
            <Icon aria-hidden="true" size={23} strokeWidth={1.6} />{value}
          </strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

export default function LandingHeader() {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <>
      <Navigation t={t} />
      <section id="top" className="hero">
        <div className="seal" aria-hidden="true">
          <img src="/daily-question.webp" alt="" width="112" height="112" />
        </div>
        <h1 className="font-display">{t.hero.title}</h1>
        <p className="lead">{t.hero.subtitle}</p>
        <p className="intro">{t.hero.description}</p>
        <Invite />
        <p className="hero-benefits">
          <strong><CheckCircle2 size={17} aria-hidden="true" />{t.hero.free}</strong>
          <span><Languages size={17} aria-hidden="true" />{t.hero.languages}</span>
        </p>
        <Statistics stats={t.stats} />
      </section>
    </>
  );
}

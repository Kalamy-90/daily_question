import React, { createContext, useContext } from 'react';
import { flushSync } from 'react-dom';

const LanguageContext = createContext(null);

// Use the same content as a landmark even when translated lines wrap differently.
function keepReadingPosition(update) {
  const root = document.scrollingElement;
  const atBottom = root.scrollHeight - window.innerHeight - window.scrollY < 1;
  const top = document.querySelector('.masthead')?.getBoundingClientRect().bottom ?? 0;
  const landmarks = document.querySelectorAll(
    '.hero, main h2, .feature, .feature-toggle, .steps li, .command-list h3, .command-list dl > div, #faq details, footer'
  );
  let anchor;
  let offset;
  for (const element of landmarks) {
    const rect = element.getBoundingClientRect();
    if (rect.bottom <= top || rect.top >= window.innerHeight || !rect.height) continue;
    if (!anchor || Math.abs(rect.top - top) < Math.abs(offset - top)) {
      anchor = element;
      offset = rect.top;
    }
  }

  flushSync(update);
  if (atBottom) {
    window.scrollTo({ top: root.scrollHeight, behavior: 'instant' });
  } else if (anchor) {
    const delta = Math.round(anchor.getBoundingClientRect().top) - Math.round(offset);
    if (delta) window.scrollBy({ top: delta, behavior: 'instant' });
  }
}

export function LanguageProvider({ language, onLanguageChange, children }) {
  function toggleLanguage(next) {
    if (next !== language) {
      keepReadingPosition(() => onLanguageChange(next));
    }
  }

  return <LanguageContext.Provider value={{ language, toggleLanguage }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);

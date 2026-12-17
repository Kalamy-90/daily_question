import React, { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ChevronDown } from 'lucide-react';
import { icons, topics, newTopics } from '@/data/features';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';
import FeatureDetails from './FeatureDetails';

const highlights = [
  'config', 'questions', 'qcm',
  'ranking', 'scores', 'mentions',
];
const remaining = [
  'test', 'answers', 'live',
  'team', 'moderation', 'logs',
  'language',
];

function FeatureCards({ ids, language, labels }) {
  return ids.map(id => {
    const Icon = icons[id];
    const item = topics[language][id];
    return (
      <article className="feature premium-card" data-feature={id} key={id}>
        <div className="feature-head">
          <Icon aria-hidden="true" />
          {newTopics.includes(id) && <span className="new-label">{labels.newBadge}</span>}
        </div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <FeatureDetails topic={id} />
      </article>
    );
  });
}

export default function FeaturesSection() {
  const { language } = useLanguage();
  const t = translations[language].sections;
  const [expanded, setExpanded] = useState(false);
  const extraCards = useRef(null);

  function toggle(event) {
    const button = event.currentTarget;
    const previousTop = button.getBoundingClientRect().top;
    const previousScroll = window.scrollY;
    flushSync(() => setExpanded(!expanded));

    if (expanded) {
      // Keep the control in place when the cards above it disappear.
      window.scrollBy({ top: button.getBoundingClientRect().top - previousTop, behavior: 'instant' });
    } else {
      extraCards.current.focus({ preventScroll: true });
      // Some browsers anchor to the section that follows the button.
      if (window.scrollY !== previousScroll) window.scrollTo({ top: previousScroll, behavior: 'instant' });
    }
  }

  return (
    <section className="block-section" id="features">
      <h2 className="section-title">{t.mainFeatures}</h2>
      <div className="feature-grid">
        <FeatureCards ids={highlights} language={language} labels={t} />
      </div>
      <div id="more-features" ref={extraCards} tabIndex={-1} hidden={!expanded}>
        <div className="feature-grid">
          <FeatureCards ids={remaining} language={language} labels={t} />
        </div>
      </div>
      <button className="feature-toggle subtle-button mx-auto" aria-expanded={expanded}
        aria-controls="more-features" onClick={toggle}>
        {expanded ? t.less : t.more}
        <ChevronDown size={16} aria-hidden="true" />
      </button>
    </section>
  );
}

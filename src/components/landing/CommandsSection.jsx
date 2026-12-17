import React from 'react';
import FeatureDetails from './FeatureDetails';
import { commandsData } from '@/data/content';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function CommandsSection() {
  const { language } = useLanguage();
  const t = translations[language].sections;
  return (
    <section id="commands" className="block-section">
      <h2 className="section-title">{t.commands}</h2>
      <div className="command-list premium-card">
        {Object.entries(commandsData[language]).map(([role, commands]) => (
          <div key={role}>
            <h3>{t[role]}</h3>
            <dl>
              {commands.map(([name, text, topic], index) => (
                <div key={index}>
                  <dt><FeatureDetails topic={topic}><code>{name}</code></FeatureDetails></dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

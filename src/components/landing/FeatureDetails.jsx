import React from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogClose, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { topics } from '@/data/features';
import { commandsData } from '@/data/content';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function FeatureDetails({ topic, children }) {
  const { language } = useLanguage();
  const labels = translations[language].sections;
  const item = topics[language][topic];
  if (!item?.details) return children ?? null;

  const [command] = commandsData[language].admins.find(([, , id]) => id === topic);
  return (
    <Dialog>
      <DialogTrigger className="detail-trigger" data-topic={topic}>
        {children ?? <>{labels.learnMore}<span className="sr-only"> — {item.title}</span></>}
        <ArrowUpRight size={16} aria-hidden="true" />
      </DialogTrigger>
      <DialogContent className="feature-dialog w-[92vw] max-w-xl gap-0 overflow-hidden rounded-3xl border-amber-200/20 bg-[#10101f] p-0 text-slate-100">
        <header>
          <code>{command}</code>
          <DialogTitle className="font-display text-2xl font-bold leading-tight text-amber-100">{item.title}</DialogTitle>
          <DialogClose aria-label={labels.close} className="dialog-x"><X size={20} /></DialogClose>
        </header>
        <div className="detail-body" tabIndex={0}>
          <DialogDescription>{item.intro}</DialogDescription>
          <dl>
            {item.details.map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <DialogClose className="subtle-button ml-auto mt-4">{labels.close}</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}

'use client';

import Section from './Section';
import { interests } from '@/data';
import { useLanguage } from '@/contexts/LanguageContext';

const COPY = {
  en: { title: 'Outside work' },
  fr: { title: 'En dehors du travail' },
};

export default function OutsideWork() {
  const { language } = useLanguage();

  return (
    <Section title={COPY[language].title}>
      <dl className="space-y-4">
        {interests.map((item) => (
          <div key={item.label.en} className="doc-grid">
            <dt className="text-sm text-ink-2 md:pt-0.5">{item.label[language]}</dt>
            <dd className="max-w-[68ch]">{item.text[language]}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

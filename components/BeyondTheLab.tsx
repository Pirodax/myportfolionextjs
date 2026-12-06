'use client';

import Link from 'next/link';
import Section from './Section';
import { leadership } from '@/data';
import { useLanguage } from '@/contexts/LanguageContext';

const COPY = {
  en: { title: 'Beyond the lab', events: 'Chapter events' },
  fr: { title: 'Hors du laboratoire', events: 'Événements du chapitre' },
};

export default function BeyondTheLab() {
  const { language } = useLanguage();
  const copy = COPY[language];

  return (
    <Section id="beyond" title={copy.title}>
      <div className="doc-grid">
        <time className="text-sm font-medium text-ink md:pt-0.5">
          {leadership.period[language]}
        </time>
        <div>
          <h3 className="font-serif text-[1.25rem] leading-snug tracking-tight md:text-[1.4rem]">
            {leadership.role[language]}
          </h3>
          <p className="mt-3 max-w-[68ch] text-ink-2">{leadership.body[language]}</p>

          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
            <Link
              href="/gdg"
              className="text-ink underline decoration-rule decoration-1 underline-offset-[0.3em] transition-colors hover:text-trace hover:decoration-trace"
            >
              {copy.events}
            </Link>
            <a
              href={leadership.link.href}
              target="_blank"
              rel="noreferrer"
              className="text-ink underline decoration-rule decoration-1 underline-offset-[0.3em] transition-colors hover:text-trace hover:decoration-trace"
            >
              {leadership.link.label[language]}
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}

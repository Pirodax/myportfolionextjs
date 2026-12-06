'use client';

import Image from 'next/image';
import Section from './Section';
import { awards } from '@/data';
import { useLanguage } from '@/contexts/LanguageContext';

const COPY = {
  en: { title: 'Awards', team: 'Team' },
  fr: { title: 'Distinctions', team: 'Équipe' },
};

const LINK =
  'text-ink underline decoration-rule decoration-1 underline-offset-[0.3em] transition-colors hover:text-trace hover:decoration-trace';

export default function Awards() {
  const { language } = useLanguage();
  const copy = COPY[language];

  return (
    <Section id="awards" title={copy.title}>
      <div className="space-y-10 md:space-y-12">
        {awards.map((award, index) => (
          <article
            key={award.id}
            className={index > 0 ? 'doc-grid border-t border-rule pt-10 md:pt-12' : 'doc-grid'}
          >
            <div className="text-sm">
              <time className="block font-medium text-ink">{award.date[language]}</time>
              <p className="mt-1 text-ink-2">{award.place[language]}</p>

              <dl className="mt-4 md:mt-5">
                <dt className="text-ink-2">{copy.team}</dt>
                <dd className="mt-0.5 text-ink">{award.team}</dd>
              </dl>
            </div>

            <div>
              <p className="font-medium text-trace">{award.result[language]}</p>
              <p className="mt-0.5 text-[0.95rem] text-ink-2">{award.event[language]}</p>

              <h3 className="mt-4 font-serif text-[1.35rem] leading-snug tracking-tight md:text-[1.6rem]">
                {award.title[language]}
              </h3>

              <div className="mt-5 max-w-[68ch] space-y-4">
                {award.body.map((paragraph) => (
                  <p key={paragraph.en}>{paragraph[language]}</p>
                ))}
              </div>

              <figure className="mt-8 max-w-[30rem]">
                <div className="overflow-hidden border border-rule bg-white">
                  <Image
                    src={award.diagram.src}
                    alt={award.diagram.caption[language]}
                    width={800}
                    height={798}
                    sizes="(min-width: 768px) 30rem, 100vw"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="mt-2.5 text-sm text-ink-2">
                  {award.diagram.caption[language]}
                </figcaption>
              </figure>

              <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                {award.photos.map((photo) => (
                  <li
                    key={photo.src}
                    className="relative aspect-[4/3] overflow-hidden border border-rule bg-surface"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt[language]}
                      fill
                      sizes="(min-width: 1024px) 15rem, 33vw"
                      className="object-contain"
                    />
                  </li>
                ))}
              </ul>

              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
                {award.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={LINK}>
                    {link.label[language]}
                  </a>
                ))}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

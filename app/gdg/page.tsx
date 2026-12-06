'use client';

import ProjectArticle, { Gallery } from '@/components/project/ProjectArticle';
import { leadership } from '@/data';
import { useLanguage } from '@/contexts/LanguageContext';

const t = {
  en: {
    title: 'GDG on Campus ESIEA',
    subtitle:
      "Google Developer Group chapter at ESIEA. We run talks, workshops and hackathons to give motivated students a place to be seen. Events below, newest first.",
    back: 'Back to the home page',
  },
  fr: {
    title: 'GDG on Campus ESIEA',
    subtitle:
      "Chapitre Google Developer Group de l'ESIEA. Nous organisons conférences, ateliers et hackathons pour donner aux étudiants motivés un endroit où être vus. Les événements ci-dessous, du plus récent au plus ancien.",
    back: "Retour à l'accueil",
  },
};

export default function GdgPage() {
  const { language } = useLanguage();
  const text = t[language];

  return (
    <ProjectArticle
      title={text.title}
      subtitle={text.subtitle}
      back={{ label: { en: t.en.back, fr: t.fr.back }, href: '/#beyond' }}
      meta={[
        { label: { en: 'Role', fr: 'Rôle' }, value: leadership.role[language].split(',')[0] },
        { label: { en: 'Period', fr: 'Période' }, value: leadership.period[language] },
        { label: { en: 'Network', fr: 'Réseau' }, value: 'Google Developer Groups' },
      ]}
      links={[leadership.link]}
    >
      {leadership.events.map((event, index) => (
        <section
          key={event.id}
          className={index > 0 ? 'mt-12 border-t border-rule pt-10' : ''}
        >
          <h2 className="font-serif text-[1.3rem] leading-snug tracking-tight md:text-[1.45rem]">
            {event.title[language]}
          </h2>
          <p className="mt-1.5 text-sm text-ink-2">
            {event.date ? `${event.date[language]}, ` : ''}
            {event.place[language]}
          </p>
          <p className="text-sm text-ink-2">{event.role[language]}</p>

          <p className="mt-4">{event.body[language]}</p>

          <Gallery
            className="mt-6"
            columns={event.photos.length === 3 ? 3 : 2}
            items={event.photos.map((photo) => ({
              src: photo.src,
              alt: photo.alt[language],
            }))}
          />
        </section>
      ))}
    </ProjectArticle>
  );
}

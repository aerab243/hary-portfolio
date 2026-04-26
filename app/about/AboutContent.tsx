'use client';

import Image from 'next/image';
import { Heart, Lightbulb, Users, Sparkle } from '@phosphor-icons/react';
import styles from './about.module.css';

const values = [
  {
    icon: Heart,
    title: 'Passion',
    description: 'Chaque projet est une nouvelle occasion de créer quelque chose d\'unique et d\'impactant.',
  },
  {
    icon: Lightbulb,
    title: 'Créativité',
    description: 'Je cherche constamment à repousser les limites et à trouver des solutions innovantes.',
  },
  {
    icon: Users,
    title: 'Communauté',
    description: 'Les communautés sont au cœur de tout. Je crée des liens authentiques et engageants.',
  },
  {
    icon: Sparkle,
    title: 'Excellence',
    description: 'Je ne fais jamais les choses à moitié. Chaque détail compte pour un résultat optimal.',
  },
];

const timeline = [
  { year: '2019', event: 'Début de ma carrière en Community Management' },
  { year: '2020', event: 'Premiers projets de design pour des marques locales' },
  { year: '2021', event: 'Spécialisation en stratégie social media intégrée' },
  { year: '2022', event: 'Lancement en tant que freelance' },
  { year: '2024', event: '+50 marques accompagnées, campanies primées' },
];

export default function AboutContent() {
  return (
    <div className={styles.about}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.label}>À propos</span>
          <h1 className={styles.title}>Mon histoire</h1>
          <p className={styles.subtitle}>
            Creative strategist, designer, etcommunity builder.
            Je navigue à l&apos;intersection du design et de l&apos;engagement communautaire.
          </p>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.imageWrapper}>
            <Image
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format"
              alt="Hary"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className={styles.imageDecor} />
        </div>
      </section>

      <section className={styles.philosophy}>
        <div className={styles.philosophyContent}>
          <blockquote className={styles.quote}>
            &ldquo;Je crois fermement que le meilleur contenu naît quand la créativité
            rencontre l&apos;authenticité. Mon rôle ? Créer l&apos;espace où les deux peuvent s&apos;épanouir.&rdquo;
          </blockquote>
        </div>
      </section>

      <section className={styles.values}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Mes valeurs</h2>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div key={value.title} className={styles.valueCard} style={{ animationDelay: `${index * 100}ms` }}>
                <div className={styles.valueIcon}>
                  <value.icon size={32} weight="duotone" />
                </div>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDescription}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.timeline}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Mon parcours</h2>
          <div className={styles.timelineList}>
            {timeline.map((item, index) => (
              <div key={item.year} className={styles.timelineItem} style={{ animationDelay: `${index * 100}ms` }}>
                <span className={styles.timelineYear}>{item.year}</span>
                <div className={styles.timelineLine}>
                  <div className={styles.timelineDot} />
                </div>
                <p className={styles.timelineEvent}>{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

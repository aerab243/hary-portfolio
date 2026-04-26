'use client';

import { useEffect, useRef, useState } from 'react';
import { ChartLineUp, Users, Trophy, Calendar } from '@phosphor-icons/react';
import styles from './stats.module.css';

const stats = [
  {
    icon: ChartLineUp,
    value: 95,
    suffix: '%',
    label: 'Taux d\'engagement moyen',
    color: 'primary',
  },
  {
    icon: Users,
    value: 50,
    suffix: 'K+',
    label: 'Communautés gérées',
    color: 'secondary',
  },
  {
    icon: Trophy,
    value: 3,
    suffix: '',
    label: 'Campagnes primées',
    color: 'accent',
  },
  {
    icon: Calendar,
    value: 5,
    suffix: ' ans',
    label: 'D\'expérience',
    color: 'primary',
  },
];

const testimonials = [
  {
    quote: 'Hary a complètement transformé notre présence sur Instagram. Notre engagement a doublé en 3 mois.',
    author: 'Marie Dubois',
    role: 'CEO, BioVesa',
  },
  {
    quote: 'Un designer incroyablement talentueux qui comprend vraiment les besoins des réseaux sociaux.',
    author: 'Thomas Martin',
    role: 'Marketing Director, Urban Fit',
  },
  {
    quote: 'La campagne "Lumière" a dépassé toutes nos attentes. Un vrai partenaire stratégique.',
    author: 'Sophie Bernard',
    role: 'Fondatrice, La Fabrique de Lumière',
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className={styles.counter}>
      <span className={styles.counterValue}>{count}</span>
      <span className={styles.counterSuffix}>{suffix}</span>
    </div>
  );
}

export default function StatsContent() {
  return (
    <div className={styles.stats}>
      <section className={styles.header}>
        <div className={styles.container}>
          <span className={styles.label}>Résultats</span>
          <h1 className={styles.title}>Les chiffres parlent d&apos;eux-mêmes</h1>
          <p className={styles.subtitle}>
            Voici quelques metrics clés de mon parcours et de l&apos;impact de mon travail.
          </p>
        </div>
      </section>

      <section className={styles.statsGrid}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {stats.map((stat, index) => (
              <div key={stat.label} className={styles.statCard} style={{ animationDelay: `${index * 100}ms` }}>
                <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                  <stat.icon size={32} weight="duotone" />
                </div>
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.testimonials}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Ce qu&apos;ils en disent</h2>
          <div className={styles.testimonialGrid}>
            {testimonials.map((testimonial, index) => (
              <blockquote key={index} className={styles.testimonialCard}>
                <p className={styles.testimonialQuote}>&ldquo;{testimonial.quote}&rdquo;</p>
                <footer className={styles.testimonialAuthor}>
                  <span className={styles.authorName}>{testimonial.author}</span>
                  <span className={styles.authorRole}>{testimonial.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

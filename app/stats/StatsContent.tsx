'use client';

import { useEffect, useRef, useState } from 'react';
import { ChatCircle, Article, Clock, CheckCircle } from '@phosphor-icons/react';
import styles from './stats.module.css';

const stats = [
  {
    icon: ChatCircle,
    value: 500,
    suffix: '+',
    label: 'Conversations gérées',
    color: 'primary',
  },
  {
    icon: Article,
    value: 500,
    suffix: '+',
    label: 'Articles collectés',
    color: 'secondary',
  },
  {
    icon: Clock,
    value: 98,
    suffix: '%',
    label: 'Taux de satisfaction',
    color: 'accent',
  },
  {
    icon: CheckCircle,
    value: 2,
    suffix: ' ans',
    label: 'D\'expérience',
    color: 'primary',
  },
];

const testimonials = [
  {
    quote: 'Hary a su gérer les échanges avec nos clients de manière professionnelle et efficace. Un travail remarquable.',
    author: 'Responsable',
    role: 'Groupe-externalisation',
  },
  {
    quote: 'Une analyse rigoureuse et une organisation impeccable des données. Je recommande vivement.',
    author: 'Manager',
    role: 'DCDM Maurice',
  },
  {
    quote: 'Réactivité et qualité au rendez-vous. Un plaisir de collaborer avec Hary.',
    author: 'Client',
    role: 'Toamasina',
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

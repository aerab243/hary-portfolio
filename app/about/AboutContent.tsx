'use client';

import Image from 'next/image';
import { Heart, Lightbulb, Users, Sparkle, Globe, BookOpen } from '@phosphor-icons/react';
import { PERSONAL_INFO } from '@/lib/constants';
import styles from './about.module.css';

const values = [
  {
    icon: Heart,
    title: 'Passion',
    description: 'Chaque projet est une nouvelle occasion de créer quelque chose d\'unique et d\'impactant.',
  },
  {
    icon: Lightbulb,
    title: 'Analyse',
    description: 'Je cherche constamment à trouver des solutions innovantes et pertinentes.',
  },
  {
    icon: Users,
    title: 'Organisation',
    description: 'Structurée et méthodique, j\'assure un travail de qualité avec une attention aux détails.',
  },
  {
    icon: Sparkle,
    title: 'Excellence',
    description: 'Je ne fais jamais les choses à moitié. Chaque détail compte pour un résultat optimal.',
  },
];

const skills = [
  { name: 'Rédaction', level: 95 },
  { name: 'Bureautique', level: 90 },
  { name: 'Analyse', level: 85 },
  { name: 'Organisation', level: 92 },
];

const languages = [
  { name: 'Français', level: 'Courant' },
  { name: 'Malgasy', level: 'Langue maternelle' },
  { name: 'Anglais (écrit)', level: 'Intermédiaire' },
];

const timeline = [
  { year: '2024-2025', event: 'Agent PIGE - DCDM Maurice (Freelance)' },
  { year: '2024', event: 'Téléopératrice Tchat - Groupe-externalisation, Toamasina' },
  { year: '2024', event: 'Obtention du BACC au Lycée Jacques Rabemananjara, Toamasina' },
  { year: '2020', event: 'Obtention du BEPC à EPSPM, Toamasina' },
  { year: '2015', event: 'Obtention du CEPE à Espérance, Toamasina' },
];

export default function AboutContent() {
  return (
    <div className={styles.about}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.label}>À propos</span>
          <h1 className={styles.title}>Rakotonirina Hary Malála</h1>
          <p className={styles.subtitle}>
            Community Manager passionnée, Analyste et Rédactrice.
            Basée à Toamasina, Madagascar, je combine compétences en gestion de communauté
            et en analyse de données pour des résultats optimaux.
          </p>
          <div className={styles.contactInfo}>
            <a href={`mailto:${PERSONAL_INFO.email}`} className={styles.contactItem}>
              {PERSONAL_INFO.email}
            </a>
            <span className={styles.contactItem}>{PERSONAL_INFO.phone}</span>
            <span className={styles.contactItem}>{PERSONAL_INFO.location}</span>
          </div>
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
            &ldquo;Je crois fermement que l&apos;organisation et l&apos;analyse sont les clés
            d&apos;un travail bien fait. Mon rôle ? Transformer des données brutes en informations
            exploitables et créer du contenu qui engage.&rdquo;
          </blockquote>
        </div>
      </section>

      <section className={styles.skills}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Compétences</h2>
          <div className={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <div key={skill.name} className={styles.skillCard} style={{ animationDelay: `${index * 100}ms` }}>
                <div className={styles.skillHeader}>
                  <span className={styles.skillName}>{skill.name}</span>
                  <span className={styles.skillLevel}>{skill.level}%</span>
                </div>
                <div className={styles.skillBar}>
                  <div className={styles.skillProgress} style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.languages}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Langues</h2>
          <div className={styles.languagesGrid}>
            {languages.map((lang, index) => (
              <div key={lang.name} className={styles.languageCard} style={{ animationDelay: `${index * 100}ms` }}>
                <Globe size={24} weight="duotone" />
                <span className={styles.languageName}>{lang.name}</span>
                <span className={styles.languageLevel}>{lang.level}</span>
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

      <section className={styles.education}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Éducation</h2>
          <div className={styles.educationList}>
            <div className={styles.educationItem}>
              <BookOpen size={24} weight="duotone" />
              <div>
                <h3 className={styles.educationTitle}>BACC</h3>
                <p className={styles.educationSchool}>Lycée Jacques Rabemananjara, Toamasina</p>
                <p className={styles.educationYear}>2023-2024</p>
              </div>
            </div>
            <div className={styles.educationItem}>
              <BookOpen size={24} weight="duotone" />
              <div>
                <h3 className={styles.educationTitle}>BEPC</h3>
                <p className={styles.educationSchool}>EPSPM, Toamasina</p>
                <p className={styles.educationYear}>2019-2020</p>
              </div>
            </div>
            <div className={styles.educationItem}>
              <BookOpen size={24} weight="duotone" />
              <div>
                <h3 className={styles.educationTitle}>CEPE</h3>
                <p className={styles.educationSchool}>Espérance, Toamasina</p>
                <p className={styles.educationYear}>2014-2015</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

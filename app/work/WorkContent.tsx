'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react';
import { projects, Project } from '@/data/projects';
import { Tag } from '@/components/ui';
import styles from './work.module.css';

type FilterType = 'all' | 'community' | 'design' | 'campaign';

const filters: { label: string; value: FilterType }[] = [
  { label: 'Tous', value: 'all' },
  { label: 'Community', value: 'community' },
  { label: 'Design', value: 'design' },
  { label: 'Campagnes', value: 'campaign' },
];

export default function WorkContent() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <div className={styles.work}>
      <section className={styles.header}>
        <div className={styles.container}>
          <span className={styles.label}>Portfolio</span>
          <h1 className={styles.title}>Mes projets</h1>
          <p className={styles.subtitle}>
            Une sélection de mes réalisations en Community Management, Design et Campagnes intégrées.
          </p>
        </div>
      </section>

      <section className={styles.projects}>
        <div className={styles.container}>
          <div className={styles.filters}>
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={`${styles.filterButton} ${activeFilter === filter.value ? styles.active : ''}`}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={styles.projectCard}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={styles.projectImage}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.projectOverlay}>
          <span className={styles.projectCta}>
            Voir le projet
            <ArrowRight size={20} weight="bold" />
          </span>
        </div>
      </div>
      <div className={styles.projectInfo}>
        <div className={styles.projectTags}>
          {project.tags.slice(0, 2).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <h3 className={styles.projectTitle}>{project.title}</h3>
        <p className={styles.projectDescription}>{project.description}</p>
      </div>
    </Link>
  );
}

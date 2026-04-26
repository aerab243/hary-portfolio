import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check } from '@phosphor-icons/react/dist/ssr';
import { Header, Footer } from '@/components/layout';
import { projects } from '@/data/projects';
import { Tag, Button } from '@/components/ui';
import styles from './project.module.css';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: 'Projet non trouvé' };

  return {
    title: `${project.title} | Hary`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === params.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <Header />
      <main className={styles.project}>
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              src={project.image}
              alt={project.title}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className={styles.heroOverlay} />
          </div>
          <div className={styles.heroContent}>
            <Link href="/work" className={styles.backLink}>
              <ArrowLeft size={20} />
              Retour aux projets
            </Link>
            <div className={styles.heroTags}>
              {project.tags.map((tag) => (
                <Tag key={tag} variant="primary">{tag}</Tag>
              ))}
            </div>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.client}>{project.client} — {project.year}</p>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.container}>
            <div className={styles.grid}>
              <div className={styles.main}>
                <h2 className={styles.sectionTitle}>Le projet</h2>
                <p className={styles.description}>{project.content}</p>
              </div>
              <div className={styles.sidebar}>
                <div className={styles.infoCard}>
                  <h3 className={styles.infoTitle}>Détails</h3>
                  <dl className={styles.infoList}>
                    <div className={styles.infoItem}>
                      <dt>Client</dt>
                      <dd>{project.client}</dd>
                    </div>
                    <div className={styles.infoItem}>
                      <dt>Année</dt>
                      <dd>{project.year}</dd>
                    </div>
                    <div className={styles.infoItem}>
                      <dt>Catégorie</dt>
                      <dd>{project.category === 'campaign' ? 'Campagne intégrée' : project.category === 'community' ? 'Community Management' : 'Design'}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {project.results && (
              <div className={styles.results}>
                <h2 className={styles.sectionTitle}>Résultats</h2>
                <div className={styles.resultsGrid}>
                  {project.results.map((result, index) => (
                    <div key={index} className={styles.resultItem}>
                      <Check size={24} weight="bold" className={styles.resultIcon} />
                      <span>{result}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className={styles.nextProject}>
              <span className={styles.nextLabel}>Projet suivant</span>
              <Link href={`/work/${nextProject.slug}`} className={styles.nextLink}>
                {nextProject.title}
                <ArrowRight size={24} weight="bold" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

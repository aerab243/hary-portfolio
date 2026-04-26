import type { Metadata } from 'next';
import { Users, PaintBrush, Rocket, MagnifyingGlass } from '@phosphor-icons/react/dist/ssr';
import { Header, Footer } from '@/components/layout';
import { services } from '@/data/services';
import { Tag } from '@/components/ui';
import styles from './services.module.css';

export const metadata: Metadata = {
  title: 'Services | Hary',
  description: 'Découvrez mes services en Community Management, Design Social, Campagnes et Consultation.',
};

const iconMap: Record<string, typeof Users> = {
  Users,
  PaintBrush,
  Rocket,
  MagnifyingGlass,
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className={styles.services}>
        <section className={styles.header}>
          <div className={styles.container}>
            <span className={styles.label}>Services</span>
            <h1 className={styles.title}>Ce que je fais</h1>
            <p className={styles.subtitle}>
              De la stratégie à la création, je vous accompagne sur tous les fronts de votre présence digitale.
            </p>
          </div>
        </section>

        <section className={styles.servicesList}>
          <div className={styles.container}>
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <div key={service.id} className={styles.serviceCard} style={{ animationDelay: `${index * 100}ms` }}>
                  <div className={styles.serviceHeader}>
                    <div className={styles.serviceIcon}>
                      <Icon size={40} weight="duotone" />
                    </div>
                    <div className={styles.serviceTitleArea}>
                      <h2 className={styles.serviceTitle}>{service.title}</h2>
                      <p className={styles.serviceDescription}>{service.description}</p>
                    </div>
                  </div>
                  <ul className={styles.featureList}>
                    {service.features.map((feature) => (
                      <li key={feature} className={styles.featureItem}>
                        <span className={styles.featureDot} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2 className={styles.ctaTitle}>Prêt à collaborer ?</h2>
            <p className={styles.ctaText}>
              Discutons de votre projet et trouvons ensemble la meilleure approche.
            </p>
            <a href="/contact" className={styles.ctaButton}>
              Me contacter
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

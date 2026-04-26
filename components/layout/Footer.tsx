'use client';

import Link from 'next/link';
import { InstagramLogo, LinkedinLogo, TwitterLogo, DribbbleLogo, ArrowUp } from '@phosphor-icons/react/dist/ssr';
import { SOCIAL_LINKS } from '@/lib/constants';
import styles from './Footer.module.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const iconMap: Record<string, typeof InstagramLogo> = {
    InstagramLogo,
    LinkedinLogo,
    TwitterLogo,
    DribbbleLogo,
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logo}>Hary</span>
            <p className={styles.tagline}>
              Transformons ensemble vos idées en réalité digitale.
            </p>
          </div>

          <div className={styles.social}>
            {SOCIAL_LINKS.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={link.name}
                >
                  <Icon size={24} weight="regular" />
                </a>
              );
            })}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Hary. Tous droits réservés.
          </p>

          <button
            onClick={scrollToTop}
            className={styles.backToTop}
            aria-label="Retour en haut"
          >
            <ArrowUp size={20} />
            <span>Haut</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

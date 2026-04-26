'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { InstagramLogo, LinkedinLogo, TwitterLogo, DribbbleLogo, PaperPlaneTilt, CheckCircle, WarningCircle } from '@phosphor-icons/react';
import { SOCIAL_LINKS } from '@/lib/constants';
import styles from './contact.module.css';

const schema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Veuillez entrer une adresse email valide'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
  honeypot: z.string().max(0, 'Spam detected').optional(),
});

type FormData = z.infer<typeof schema>;

const iconMap: Record<string, typeof InstagramLogo> = {
  InstagramLogo,
  LinkedinLogo,
  TwitterLogo,
  DribbbleLogo,
};

export default function ContactContent() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    if (data.honeypot) {
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log('Form submitted:', data);
      setIsSubmitted(true);
      reset();
    } catch {
      setSubmitError('Une erreur est survenue. Veuillez réessayer.');
    }
  };

  if (isSubmitted) {
    return (
      <div className={styles.contact}>
        <section className={styles.successSection}>
          <div className={styles.container}>
            <div className={styles.successCard}>
              <CheckCircle size={64} weight="duotone" className={styles.successIcon} />
              <h2 className={styles.successTitle}>Message envoyé !</h2>
              <p className={styles.successText}>
                Merci pour votre message. Je vous répondrai dans les plus brefs délais.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className={styles.resetButton}
              >
                Envoyer un autre message
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className={styles.contact}>
      <section className={styles.header}>
        <div className={styles.container}>
          <span className={styles.label}>Contact</span>
          <h1 className={styles.title}>Discutons ensemble</h1>
          <p className={styles.subtitle}>
            Vous avez un projet en tête ? N&apos;hésitez pas à me contacter.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.formSection}>
              <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                <div className={styles.honeypot} aria-hidden="true">
                  <input type="text" {...register('honeypot')} tabIndex={-1} autoComplete="off" />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.labelForm}>Nom</label>
                  <input
                    type="text"
                    id="name"
                    {...register('name')}
                    className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                    placeholder="Votre nom"
                  />
                  {errors.name && (
                    <span className={styles.errorMessage}>
                      <WarningCircle size={16} />
                      {errors.name.message}
                    </span>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.labelForm}>Email</label>
                  <input
                    type="email"
                    id="email"
                    {...register('email')}
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    placeholder="votre@email.com"
                  />
                  {errors.email && (
                    <span className={styles.errorMessage}>
                      <WarningCircle size={16} />
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.labelForm}>Message</label>
                  <textarea
                    id="message"
                    {...register('message')}
                    className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                    placeholder="Parlez-moi de votre projet..."
                    rows={6}
                  />
                  {errors.message && (
                    <span className={styles.errorMessage}>
                      <WarningCircle size={16} />
                      {errors.message.message}
                    </span>
                  )}
                </div>

                {submitError && (
                  <div className={styles.submitError}>
                    <WarningCircle size={20} />
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.submitButton}
                >
                  {isSubmitting ? (
                    <span className={styles.loading}>Envoi en cours...</span>
                  ) : (
                    <>
                      Envoyer le message
                      <PaperPlaneTilt size={20} weight="bold" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className={styles.infoSection}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Autres moyens de me contacter</h3>
                <div className={styles.socialLinks}>
                  {SOCIAL_LINKS.map((link) => {
                    const Icon = iconMap[link.icon];
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                      >
                        <Icon size={24} weight="regular" />
                        <span>{link.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Disponibilité</h3>
                <p className={styles.infoText}>
                  Je suis généralement disponible pour de nouveaux projets sous 2 semaines.
                  N&apos;hésitez pas à me contacter pour discuter de vos besoins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

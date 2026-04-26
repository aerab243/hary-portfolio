import type { Metadata } from 'next';
import { Header, Footer } from '@/components/layout';
import AboutContent from './AboutContent';

export const metadata: Metadata = {
  title: 'À propos | Hary',
  description: 'Découvrez l\'histoire et la philosophie de Hary, Community Manager et Designer.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}

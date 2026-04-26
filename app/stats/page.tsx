import type { Metadata } from 'next';
import { Header, Footer } from '@/components/layout';
import StatsContent from './StatsContent';

export const metadata: Metadata = {
  title: 'Résultats | Hary',
  description: 'Découvrez les statistiques et résultats de mes projets en Community Management et Design.',
};

export default function StatsPage() {
  return (
    <>
      <Header />
      <main>
        <StatsContent />
      </main>
      <Footer />
    </>
  );
}

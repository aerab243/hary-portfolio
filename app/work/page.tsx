import type { Metadata } from 'next';
import { Header, Footer } from '@/components/layout';
import WorkContent from './WorkContent';

export const metadata: Metadata = {
  title: 'Projets | Hary',
  description: 'Découvrez mes projets de Community Management, Design et Campagnes intégrées.',
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <main>
        <WorkContent />
      </main>
      <Footer />
    </>
  );
}

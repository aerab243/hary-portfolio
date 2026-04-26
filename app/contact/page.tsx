import type { Metadata } from 'next';
import { Header, Footer } from '@/components/layout';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Contact | Hary',
  description: 'Contactez-moi pour discuter de votre projet de Community Management ou de Design.',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactContent />
      </main>
      <Footer />
    </>
  );
}

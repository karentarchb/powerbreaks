import Hero from '@/components/Hero';
import Benefits from '@/components/Benefits';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import StickyCtaButton from '@/components/StickyCtaButton';
import StructuredData from '@/components/StructuredData';
import Navigation from '@/components/Navigation';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800">
      <StructuredData />
      <Navigation />
      <section id="home">
        <Hero />
      </section>
      <section id="benefits">
        <Benefits />
      </section>
      <section id="faq">
        <FAQ />
      </section>
      <section id="contact">
        <Footer />
      </section>
      <StickyCtaButton />
    </main>
  );
}
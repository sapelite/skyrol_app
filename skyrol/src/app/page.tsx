import Nav from '@/components/landing/Nav';
import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import CoralBlock from '@/components/landing/CoralBlock';
import PacksPreview from '@/components/landing/PacksPreview';
import Testimonials from '@/components/landing/Testimonials';
import FAQ from '@/components/landing/FAQ';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <CoralBlock />
        <PacksPreview />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

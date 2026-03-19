import Header from '@/components/header';
import Hero from '@/components/hero';
import BrandStory from '@/components/brand-story';
import ModelsSection from '@/components/models-section';
import FeaturesSection from '@/components/features-section';
import CTASection from '@/components/cta-section';
import Footer from '@/components/footer';

export const metadata = {
  title: 'SanderoTabs - Una marca. Tres formas de avanzar.',
  description:
    'SanderoTabs: zapatillas diseñadas para cada aspecto de tu vida. Descubre Wild, Runner y Urban - modelos para la aventura, el entrenamiento y la ciudad.',
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <BrandStory />
      <ModelsSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}

'use client';

import { Button } from '@/components/ui/button';

export default function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
          Tu próximo paso empieza aquí
        </h2>

        <p className="text-lg md:text-xl leading-relaxed opacity-90 max-w-2xl mx-auto">
          Descubre cuál de nuestros tres modelos se adapta a tu estilo de vida. Cada SanderoTabs es una declaración de
          quién eres y adónde vas.
        </p>

        <div className="flex gap-4 flex-wrap justify-center pt-4">
          <Button
            size="lg"
            className="rounded-full px-10 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
          >
            Encuentra tu par
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-10 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
          >
            Ver colección completa
          </Button>
        </div>
      </div>
    </section>
  );
}

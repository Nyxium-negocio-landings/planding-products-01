'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';

const models = [
  {
    id: 'wild',
    name: 'Wild',
    tagline: 'Para la aventura',
    description: 'Diseñadas para terrenos ásperos, senderos desafiantes y aventuras sin límites. Durabilidad y tracción para cada obstáculo.',
    color: 'from-gray-800 to-gray-900',
    image: 'WildTabs.jpg',
    cta: 'Descubrir Wild',
  },
  {
    id: 'runner',
    name: 'Runner',
    tagline: 'Para el rendimiento',
    description: 'Ligeras, dinámicas y hechas para el movimiento. Tecnología avanzada para el entrenamiento y la velocidad.',
    color: 'from-gray-700 to-gray-800',
    image: 'RunnerTabs.jpg',
    cta: 'Descubrir Runner',
  },
  {
    id: 'urban',
    name: 'Urban',
    tagline: 'Para la ciudad',
    description: 'Versátiles, estilosas y cómodas para el día a día. La fusión perfecta entre diseño moderno y comodidad urbana.',
    color: 'from-gray-600 to-gray-700',
    image: 'UrbanTabs.png',
    cta: 'Descubrir Urban',
  },
];

export default function ModelsSection() {
  return (
    <section className="py-20 md:py-32 bg-background px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center space-y-4 mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-primary">Nuestros modelos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tres diseños pensados para cada aspecto de tu vida
          </p>
        </div>

        {/* Models grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {models.map((model) => (
            <div
              key={model.id}
              className="group relative overflow-hidden rounded-lg bg-gradient-to-b from-gray-100 to-gray-50 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Visual placeholder */}
              <div className={`relative w-full h-80 bg-gradient-to-b ${model.color}`}>
                <Image
                  src={`/${model.image}`}
                  alt={`${model.name} tabs`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover scale-[1.06]"
                />
              </div>

              {/* Content */}
              <div className="p-8 space-y-4">
                <div>
                  <p className="text-sm uppercase tracking-widest text-accent font-semibold mb-2">{model.tagline}</p>
                  <h3 className="text-3xl font-bold text-primary">{model.name}</h3>
                </div>

                <p className="text-muted-foreground leading-relaxed">{model.description}</p>

                <div className="pt-4">
                  <Button
                    className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                    size="lg"
                  >
                    {model.cta}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

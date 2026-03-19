'use client';

const features = [
  {
    icon: '✓',
    title: 'Comodidad en cada paso',
    description: 'Tecnología de acolchado avanzado que te acompaña durante todo el día sin fatiga.',
  },
  {
    icon: '✓',
    title: 'Diseñadas para todos',
    description: 'Tres modelos que se adaptan a tu estilo de vida, sin importar tu rutina.',
  },
  {
    icon: '✓',
    title: 'Materiales duraderos',
    description: 'Construcción de primera calidad que resiste el tiempo y los desafíos del terreno.',
  },
  {
    icon: '✓',
    title: 'Identidad moderna',
    description: 'Diseño contemporáneo que refleja tu personalidad y aspiraciones urbanas.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 md:py-32 bg-secondary px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-primary text-center mb-4">¿Por qué SanderoTabs?</h2>
        <p className="text-center text-muted-foreground text-lg mb-16 max-w-2xl mx-auto">
          Cada detalle está pensado para ti
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, idx) => (
            <div key={idx} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent text-accent-foreground text-lg font-bold">
                  {feature.icon}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

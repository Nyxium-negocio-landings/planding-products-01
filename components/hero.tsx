'use client';

import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="min-h-screen bg-background flex items-center justify-center px-4 md:px-8 pt-20 md:pt-0">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl w-full">
        {/* Left content */}
        <div className="flex flex-col gap-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight text-balance">
              Una marca.
              <br />
              Tres formas de avanzar.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
              SanderoTabs se adapta a cada aspecto de tu vida. Diseñadas para la ciudad, el entrenamiento y la aventura.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 flex-wrap">
            <Button size="lg" className="rounded-full px-8 bg-primary text-primary-foreground hover:bg-primary/90">
              Explorar colección
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 border-primary text-primary hover:bg-primary/5"
            >
              Conocer la marca
            </Button>
          </div>
        </div>

        {/* Right visual */}
        <div className="hidden md:flex items-center justify-center h-[600px] bg-gradient-to-br from-muted to-secondary rounded-lg overflow-hidden">
          <div className="text-center text-muted-foreground">
          <img
            src="/Tabs.png"
            alt="Tabs"
            className="w-full h-full object-contain"
          />
          </div>
        </div>
      </div>
    </section>
  );
}

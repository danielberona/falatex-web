import Nav from '../components/Nav';
import Hero from '../components/Hero';
import BentoGrid from '../components/BentoGrid';
import type { BentoItem } from '../components/BentoGrid';
import ProductionDashboard from '../components/ProductionDashboard';
import MasonryGallery from '../components/MasonryGallery';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import Contact from '../components/Contact';

const bentoItems: BentoItem[] = [
  {
    id: 'prod',
    title: 'Capacidad Productiva',
    description:
      'Mas de 120,000 unidades mensuales con maquinaria CNC de ultima generacion en nuestra planta de produccion.',
    stat: '120K',
    statLabel: 'Produccion',
    image: '/images/falatex-tambor-industrial.jpg',
    variant: 'featured',
  },
  {
    id: 'log',
    title: 'Logistica Agil',
    description:
      'Red de distribucion nacional con cobertura a todas las ciudades principales. Entregas puntuales garantizadas.',
    stat: '98%',
    statLabel: 'Logistica',
    variant: 'stat',
  },
  {
    id: 'cal',
    title: 'Calidad Certificada',
    description:
      'Procesos de control de calidad bajo norma ISO 9001 con auditorias internas y externas periodicas.',
    stat: 'ISO 9001',
    statLabel: 'Calidad',
    variant: 'default',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-ink text-text">
      <Nav />
      <Hero />

      {/* Por que Falatex */}
      <section id="capacidades" className="px-6 md:px-12 lg:px-24 py-20 max-w-[1400px] mx-auto w-full">
        <h2 className="text-3xl font-bold text-text tracking-tight mb-10">
          Por que elegir Falatex
        </h2>
        <BentoGrid items={bentoItems} />
      </section>

      {/* Metricas */}
      <ProductionDashboard />

      {/* Galeria */}
      <MasonryGallery />

      {/* Contacto */}
      <Contact />

      {/* Floating WhatsApp CTA */}
      <FloatingWhatsApp />
    </div>
  );
}

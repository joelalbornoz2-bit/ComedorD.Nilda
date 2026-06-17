import './marketing.css';
import { TopNav } from './sections/TopNav.jsx';
import { Hero } from './sections/Hero.jsx';
import { HoursStrip } from './sections/HoursStrip.jsx';
import { Carta } from './sections/Carta.jsx';
import { Nosotros } from './sections/Nosotros.jsx';
import { Testimonios } from './sections/Testimonios.jsx';
import { Galeria } from './sections/Galeria.jsx';
import { Visita } from './sections/Visita.jsx';
import { FAQ } from './sections/FAQ.jsx';
import { Footer } from './sections/Footer.jsx';

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export function MarketingSite() {
  return (
    <div style={{ background: 'var(--bg-app)' }}>
      <TopNav onReservar={() => scrollTo('visita')} />
      <Hero onReservar={() => scrollTo('visita')} onVerCarta={() => scrollTo('carta')} />
      <HoursStrip />
      <Carta />
      <Nosotros />
      <Testimonios />
      <Galeria />
      <Visita />
      <FAQ />
      <Footer />
    </div>
  );
}

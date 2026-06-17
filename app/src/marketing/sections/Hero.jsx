import { Button, Tag } from '../../design-system/index.js';

export function Hero({ onReservar, onVerCarta }) {
  return (
    <div id="inicio" className="dn-container dn-hero">
      <div>
        <div style={{ fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', fontSize: 12.5, color: 'var(--red-600)', marginBottom: 14 }}>Comedor salteño · desde la olla a tu mesa</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(36px, 6vw, 56px)', lineHeight: 1.02, color: 'var(--brown-700)', margin: '0 0 18px' }}>Sabores de<br />nuestra tierra</h1>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--text-body)', maxWidth: 440, margin: '0 0 26px' }}>Cocina casera de Salta entre cerros y quebradas. Chancho a la olla, empanadas, tamales y parrilla, como en casa.</p>
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          <Button variant="accent" size="lg" onClick={onVerCarta}>Ver la carta</Button>
          <Button variant="secondary" size="lg" onClick={onReservar}>Cómo llegar</Button>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Tag tone="olive">🕒 Sáb. y dom. · 12 a 17 hs</Tag>
          <Tag tone="brand">📍 Virgen de la Peña</Tag>
        </div>
      </div>
      <div style={{ position: 'relative' }}>
        <div style={{ borderRadius: 'var(--radius-2xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '6px solid var(--white)', aspectRatio: '1/1', backgroundImage: 'url(/assets/hero-chancho.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', bottom: -16, left: -16, background: 'var(--white)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src="/assets/logo-badge.png" alt="" style={{ width: 48, height: 48, borderRadius: '50%' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-script)', fontWeight: 700, fontSize: 22, color: 'var(--red-500)', lineHeight: 1 }}>¡Riquísimo!</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>plato más pedido</div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { GALERIA } from '../../data/marketing.js';

export function Galeria() {
  return (
    <div style={{ background: 'var(--cream-200)' }}>
      <div className="dn-container" style={{ padding: '56px 28px' }}>
        <div style={{ fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', fontSize: 12.5, color: 'var(--red-600)', marginBottom: 10, textAlign: 'center' }}>Galería</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 34, color: 'var(--text-strong)', margin: '0 0 26px', textAlign: 'center' }}>Así se vive Doña Nilda</h2>
        <div className="dn-grid-gallery">
          {GALERIA.map((g) => (
            <div key={g.src} style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '4px solid var(--white)', aspectRatio: '1/1', backgroundImage: `url(${g.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }} role="img" aria-label={g.alt} />
          ))}
        </div>
      </div>
    </div>
  );
}

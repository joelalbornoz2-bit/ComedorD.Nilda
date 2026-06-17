import { Avatar, Card } from '../../design-system/index.js';
import { TESTIMONIOS } from '../../data/marketing.js';

export function Testimonios() {
  return (
    <div className="dn-container" style={{ padding: '12px 28px 56px' }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 34, color: 'var(--text-strong)', margin: '0 0 24px', textAlign: 'center' }}>Lo que dicen de nosotros</h2>
      <div className="dn-grid-3">
        {TESTIMONIOS.map((t) => (
          <Card key={t.name} padding="lg" elevation="sm">
            <p style={{ fontFamily: 'var(--font-script)', fontSize: 20, color: 'var(--brown-700)', lineHeight: 1.35, margin: '0 0 16px' }}>{t.quote}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar name={t.name} tone={t.tone} size={36} />
              <div>
                <div style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--text-strong)' }}>{t.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.detail}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

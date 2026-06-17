import { useState } from 'react';
import { Card, Tag, Tabs } from '../../design-system/index.js';
import { CARTA_CATEGORIES, CARTA_HIGHLIGHTS } from '../../data/marketing.js';

function DishMedia({ img, name, tone }) {
  if (img) return <div style={{ height: 168, backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />;
  const bg = { amber: 'var(--amber-100)', olive: 'var(--olive-100)', red: 'var(--red-100)' }[tone] || 'var(--cream-200)';
  const fg = { amber: 'var(--amber-700)', olive: 'var(--olive-700)', red: 'var(--red-700)' }[tone] || 'var(--stone-600)';
  return (
    <div style={{ height: 168, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <span style={{ fontFamily: 'var(--font-script)', fontWeight: 700, fontSize: 30, color: fg, textAlign: 'center', lineHeight: 1.05 }}>{name}</span>
    </div>
  );
}

function DishCard({ d }) {
  return (
    <Card padding="none" elevation="sm" interactive style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <DishMedia img={d.img} name={d.name} tone={d.tone} />
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, color: 'var(--text-strong)', flex: 1 }}>{d.name}</span>
          {d.tag && <Tag tone={d.tone} style={{ height: 24, fontSize: 11 }}>{d.tag}</Tag>}
        </div>
        <div style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.5, flex: 1 }}>{d.desc}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--brown-700)', marginTop: 4 }}>{d.price}</div>
      </div>
    </Card>
  );
}

export function Carta() {
  const [cat, setCat] = useState('regionales');
  return (
    <div id="carta" className="dn-container" style={{ padding: '56px 28px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', marginBottom: 26 }}>
        <div>
          <div style={{ fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', fontSize: 12.5, color: 'var(--red-600)', marginBottom: 8 }}>La carta</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 38, color: 'var(--text-strong)', margin: 0 }}>Lo que sale de la cocina</h2>
        </div>
        <Tabs value={cat} onChange={setCat} items={CARTA_CATEGORIES} />
      </div>
      <div className="dn-grid-3">
        {CARTA_HIGHLIGHTS[cat].map(d => <DishCard key={d.name} d={d} />)}
      </div>
    </div>
  );
}

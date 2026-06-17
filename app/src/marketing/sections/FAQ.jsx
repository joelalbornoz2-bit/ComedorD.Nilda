import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from '../../design-system/index.js';
import { FAQ as FAQ_ITEMS } from '../../data/marketing.js';

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ background: 'var(--cream-200)' }}>
      <div className="dn-container" style={{ padding: '56px 28px', maxWidth: 760 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 34, color: 'var(--text-strong)', margin: '0 0 24px', textAlign: 'center' }}>Preguntas frecuentes</h2>
        <Card padding="none" elevation="sm">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="dn-faq-item">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                    padding: '16px 18px', background: 'transparent', border: 0, cursor: 'pointer', textAlign: 'left',
                    fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: 'var(--text-strong)',
                  }}
                >
                  {item.q}
                  <ChevronDown size={18} style={{ color: 'var(--brown-600)', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform var(--dur)', flexShrink: 0 }} />
                </button>
                {isOpen && (
                  <div style={{ padding: '0 18px 16px', fontSize: 14.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.a}</div>
                )}
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}

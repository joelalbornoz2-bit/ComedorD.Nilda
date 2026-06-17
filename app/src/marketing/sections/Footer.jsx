import { MessageCircle } from 'lucide-react';

const SOCIAL_LINK_STYLE = {
  width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  borderRadius: '50%', background: 'rgba(255,255,255,0.08)', color: 'var(--brown-100)',
};

export function Footer() {
  return (
    <div style={{ background: 'var(--brown-800)', color: 'var(--brown-100)' }}>
      <div className="dn-container" style={{ padding: '40px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src="/assets/logo-badge.png" alt="" style={{ width: 56, height: 56, borderRadius: '50%' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-script)', fontWeight: 700, fontSize: 24, color: 'var(--amber-300)' }}>Entre cerros y quebradas</div>
            <div style={{ fontSize: 13.5, opacity: .85 }}>el mejor sabor te espera</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href="https://wa.me/543870000000" target="_blank" rel="noreferrer" style={SOCIAL_LINK_STYLE} aria-label="WhatsApp"><MessageCircle size={18} /></a>
        </div>
        <div style={{ fontSize: 13, opacity: .75, textAlign: 'right' }}>Doña Nilda · Comedor · Virgen de la Peña, Salta<br />Sáb. y dom. de 12 a 17 hs</div>
      </div>
    </div>
  );
}

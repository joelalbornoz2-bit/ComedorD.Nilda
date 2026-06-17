export function HoursStrip() {
  return (
    <div style={{ background: 'var(--olive-700)', color: 'var(--olive-100)' }}>
      <div className="dn-container" style={{ padding: '18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, flexWrap: 'wrap', textAlign: 'center' }}>
        <span style={{ fontFamily: 'var(--font-script)', fontWeight: 700, fontSize: 26, color: 'var(--amber-300)' }}>Un lugar para disfrutar en familia</span>
        <span style={{ fontSize: 14.5, fontWeight: 600 }}>Sábados y domingos · 12:00 a 17:00 hs · Virgen de la Peña, Salta</span>
      </div>
    </div>
  );
}

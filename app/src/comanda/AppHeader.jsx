import { ChevronLeft } from 'lucide-react';

/** Brand app header (logo badge or back button + title + optional right slot). */
export function AppHeader({ title, subtitle, onBack, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px',
      background: 'var(--surface-card)', borderBottom: '1px solid var(--divider)',
      position: 'sticky', top: 0, zIndex: 5,
    }}>
      {onBack ? (
        <button onClick={onBack} aria-label="Volver" style={{
          width: 40, height: 40, flex: 'none', border: '2px solid var(--border-strong)', background: 'var(--surface-card)',
          borderRadius: 'var(--radius-md)', cursor: 'pointer', color: 'var(--brown-700)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><ChevronLeft size={20} strokeWidth={2.5} /></button>
      ) : (
        <img src="/assets/logo-badge.png" alt="Doña Nilda" style={{ width: 42, height: 42, borderRadius: '50%', flex: 'none' }} />
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 19, color: 'var(--text-strong)', lineHeight: 1.1 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

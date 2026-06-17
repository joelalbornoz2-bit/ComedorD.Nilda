/* Doña Nilda — Comanda app phone shell + shared bits. Exports to window. */
function StatusStrip() {
  return (
    <div style={{
      height: 38, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 20px', background: 'var(--brown-700)', color: '#fff', flex: 'none',
      fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 700, letterSpacing: '.02em',
    }}>
      <span>13:24</span>
      <span style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', width: 9, height: 9, background: '#000', borderRadius: '50%', marginTop: 0 }} />
      <span style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 12 }}>
        <span>5G</span>
        <span style={{ width: 22, height: 11, border: '1.5px solid #fff', borderRadius: 3, position: 'relative', display: 'inline-block' }}>
          <span style={{ position: 'absolute', inset: 1.5, right: 6, background: '#fff', borderRadius: 1 }} />
        </span>
      </span>
    </div>
  );
}

/* Phone bezel. `bar` renders a sticky bottom action/nav bar outside the scroll. */
function PhoneShell({ children, bar }) {
  return (
    <div style={{
      width: 402, height: 858, borderRadius: 44, padding: 7,
      background: 'linear-gradient(160deg,#3a2418,#241a12)',
      boxShadow: '0 40px 90px rgba(43,25,15,.45), inset 0 0 0 2px rgba(255,255,255,.06)',
      boxSizing: 'border-box', flex: 'none',
    }}>
      <div style={{
        width: '100%', height: '100%', borderRadius: 37, overflow: 'hidden',
        background: 'var(--bg-app)', display: 'flex', flexDirection: 'column', position: 'relative',
      }}>
        <StatusStrip />
        <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>{children}</div>
        {bar}
        <div style={{ height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', background: 'var(--surface-card)' }}>
          <div style={{ width: 132, height: 5, borderRadius: 3, background: 'var(--sand-400)' }} />
        </div>
      </div>
    </div>
  );
}

/* Brand app header (logo badge + title + mozo avatar). */
function AppHeader({ title, subtitle, onBack, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px',
      background: 'var(--surface-card)', borderBottom: '1px solid var(--divider)',
      position: 'sticky', top: 0, zIndex: 5,
    }}>
      {onBack ? (
        <button onClick={onBack} aria-label="Volver" style={{
          width: 40, height: 40, flex: 'none', border: '2px solid var(--border-strong)', background: 'var(--surface-card)',
          borderRadius: 'var(--radius-md)', cursor: 'pointer', fontSize: 20, color: 'var(--brown-700)', fontWeight: 700,
        }}>‹</button>
      ) : (
        <img src="../../assets/logo-badge.png" alt="Doña Nilda" style={{ width: 42, height: 42, borderRadius: '50%', flex: 'none' }} />
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 19, color: 'var(--text-strong)', lineHeight: 1.1 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

Object.assign(window, { PhoneShell, AppHeader, StatusStrip });

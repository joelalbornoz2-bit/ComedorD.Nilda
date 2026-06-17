import { ChevronDown } from 'lucide-react';

/**
 * Doña Nilda — Select
 * Styled native select with label. Keeps native a11y/behaviour.
 */
export function Select({ label, hint, id, children, style, containerStyle, ...rest }) {
  const selId = id || (label ? `sel-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...containerStyle }}>
      {label && (
        <label htmlFor={selId} style={{
          fontFamily: 'var(--font-body)', fontWeight: 'var(--fw-bold)',
          fontSize: 'var(--text-sm)', color: 'var(--text-strong)',
        }}>{label}</label>
      )}
      <div style={{ position: 'relative', display: 'flex' }}>
        <select
          id={selId}
          style={{
            width: '100%', height: 44, padding: '0 38px 0 14px',
            fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)',
            color: 'var(--text-strong)', background: 'var(--surface-card)',
            border: 'var(--border-width-thick) solid var(--border-strong)',
            borderRadius: 'var(--radius-md)', outline: 'none',
            appearance: 'none', WebkitAppearance: 'none', cursor: 'pointer',
            boxSizing: 'border-box',
            transition: 'border-color var(--dur), box-shadow var(--dur)',
            ...style,
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = 'var(--shadow-focus)'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.boxShadow = 'none'; }}
          {...rest}
        >{children}</select>
        <span style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--brown-600)', display: 'inline-flex' }}>
          <ChevronDown size={16} strokeWidth={2.5} />
        </span>
      </div>
      {hint && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{hint}</span>}
    </div>
  );
}

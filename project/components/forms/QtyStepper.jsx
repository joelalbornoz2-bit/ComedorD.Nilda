import React from 'react';

/**
 * Doña Nilda — QtyStepper
 * Big-tap −/+ quantity control for adding dishes to a comanda.
 */
export function QtyStepper({ value = 1, min = 0, max = 99, onChange, size = 'md', style, ...rest }) {
  const dims = { sm: 36, md: 44, lg: 52 }[size] || 44;
  const set = (n) => { const c = Math.max(min, Math.min(max, n)); if (onChange) onChange(c); };
  const btn = (label, fn, disabled) => (
    <button
      type="button"
      onClick={fn}
      disabled={disabled}
      aria-label={label === '−' ? 'Quitar uno' : 'Agregar uno'}
      style={{
        width: dims, height: dims, flex: 'none',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        border: 0, cursor: disabled ? 'not-allowed' : 'pointer',
        background: 'transparent', color: disabled ? 'var(--text-subtle)' : 'var(--brown-700)',
        fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-semibold)',
        fontSize: Math.round(dims * 0.5), lineHeight: 1, borderRadius: 'var(--radius-md)',
        transition: 'transform var(--dur-fast) var(--ease-bounce), background var(--dur)',
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.9)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
    >{label}</button>
  );
  return (
    <div
      style={{
        display: 'inline-flex', alignItems: 'center',
        background: 'var(--surface-card)',
        border: 'var(--border-width-thick) solid var(--border-strong)',
        borderRadius: 'var(--radius-md)', overflow: 'hidden',
        ...style,
      }}
      {...rest}
    >
      {btn('−', () => set(value - 1), value <= min)}
      <span style={{
        minWidth: dims - 6, textAlign: 'center',
        fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-semibold)',
        fontSize: 'var(--text-lg)', color: 'var(--text-strong)',
        fontVariantNumeric: 'tabular-nums',
        borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)',
        height: dims, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 6px',
      }}>{value}</span>
      {btn('+', () => set(value + 1), value >= max)}
    </div>
  );
}

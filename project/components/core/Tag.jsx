import React from 'react';

/**
 * Doña Nilda — Tag
 * Menu/category chip: "Picante", "Del día", "Vegetariano". Optional colour dot
 * and removable ✕ for filter use.
 */
export function Tag({ tone = 'neutral', dotColor, onRemove, children, style, ...rest }) {
  const tones = {
    neutral: { bg: 'var(--cream-100)', fg: 'var(--stone-600)', bd: 'var(--border)' },
    brand:   { bg: 'var(--brown-100)', fg: 'var(--brown-700)', bd: 'var(--brown-200)' },
    amber:   { bg: 'var(--amber-100)', fg: 'var(--amber-700)', bd: 'var(--amber-200)' },
    red:     { bg: 'var(--red-100)', fg: 'var(--red-700)', bd: 'var(--red-200)' },
    olive:   { bg: 'var(--olive-100)', fg: 'var(--olive-700)', bd: 'var(--olive-200)' },
  };
  const t = tones[tone] || tones.neutral;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        height: 30,
        padding: onRemove ? '0 6px 0 12px' : '0 12px',
        fontFamily: 'var(--font-body)',
        fontWeight: 'var(--fw-bold)',
        fontSize: 'var(--text-sm)',
        color: t.fg,
        background: t.bg,
        border: `var(--border-width) solid ${t.bd}`,
        borderRadius: 'var(--radius-pill)',
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {dotColor && <span style={{ width: 8, height: 8, borderRadius: '50%', background: dotColor }} />}
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Quitar"
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 18, height: 18, marginLeft: 2, border: 0, cursor: 'pointer',
            borderRadius: '50%', background: 'transparent', color: 'currentColor',
            fontSize: 13, lineHeight: 1,
          }}
        >✕</button>
      )}
    </span>
  );
}

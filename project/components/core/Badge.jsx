import React from 'react';

/**
 * Doña Nilda — Badge
 * Small status/label pill. Built-in comanda order statuses, plus generic tones.
 */
const STATUS = {
  nuevo:      { bg: 'var(--status-nuevo-bg)', fg: 'var(--status-nuevo-fg)', label: 'Nuevo' },
  preparando: { bg: 'var(--status-preparando-bg)', fg: 'var(--status-preparando-fg)', label: 'En cocina' },
  listo:      { bg: 'var(--status-listo-bg)', fg: 'var(--status-listo-fg)', label: 'Listo' },
  entregado:  { bg: 'var(--status-entregado-bg)', fg: 'var(--status-entregado-fg)', label: 'Entregado' },
  pagado:     { bg: 'var(--status-pagado-bg)', fg: 'var(--status-pagado-fg)', label: 'Pagado' },
};
const TONES = {
  brand:   { bg: 'var(--brown-100)', fg: 'var(--brown-700)' },
  amber:   { bg: 'var(--amber-100)', fg: 'var(--amber-700)' },
  red:     { bg: 'var(--red-100)', fg: 'var(--red-700)' },
  olive:   { bg: 'var(--olive-100)', fg: 'var(--olive-700)' },
  neutral: { bg: 'var(--cream-200)', fg: 'var(--stone-600)' },
  solid:   { bg: 'var(--brown-600)', fg: '#fff' },
};

export function Badge({ status, tone = 'neutral', dot = false, children, style, ...rest }) {
  const c = status ? STATUS[status] : TONES[tone] || TONES.neutral;
  const label = children != null ? children : (status ? STATUS[status]?.label : null);
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height: 24,
        padding: '0 10px',
        fontFamily: 'var(--font-body)',
        fontWeight: 'var(--fw-extra)',
        fontSize: 'var(--text-2xs)',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        color: c.fg,
        background: c.bg,
        borderRadius: 'var(--radius-pill)',
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {dot && <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'currentColor' }} />}
      {label}
    </span>
  );
}

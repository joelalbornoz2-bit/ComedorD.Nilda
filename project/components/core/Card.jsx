import React from 'react';

/**
 * Doña Nilda — Card
 * Warm white surface with soft brown-tinted shadow. `elevation` and `padding`
 * presets; `interactive` adds a hover lift (for tappable menu/comanda cards).
 */
export function Card({
  elevation = 'sm',
  padding = 'md',
  interactive = false,
  as: Tag = 'div',
  style,
  children,
  ...rest
}) {
  const shadows = {
    none: 'none',
    xs: 'var(--shadow-xs)',
    sm: 'var(--shadow-sm)',
    md: 'var(--shadow-md)',
    lg: 'var(--shadow-lg)',
  };
  const pads = { none: 0, sm: 'var(--space-4)', md: 'var(--space-6)', lg: 'var(--space-8)' };
  return (
    <Tag
      style={{
        background: 'var(--surface-card)',
        border: 'var(--border-width) solid var(--border)',
        borderRadius: 'var(--radius-card)',
        boxShadow: shadows[elevation] ?? shadows.sm,
        padding: pads[padding] ?? pads.md,
        transition: 'transform var(--dur) var(--ease-standard), box-shadow var(--dur) var(--ease-standard)',
        cursor: interactive ? 'pointer' : 'default',
        ...style,
      }}
      onMouseEnter={interactive ? (e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; } : undefined}
      onMouseLeave={interactive ? (e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = shadows[elevation] ?? shadows.sm; } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

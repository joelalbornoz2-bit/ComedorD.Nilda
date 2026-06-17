import React from 'react';

/**
 * Doña Nilda — Button
 * Warm, chunky, friendly. Primary = horno brown, accent = brasa amber,
 * danger = ají red. Press gives a small bounce-scale.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  type = 'button',
  style,
  children,
  ...rest
}) {
  const sizes = {
    sm: { height: 36, padding: '0 14px', font: 'var(--text-sm)', gap: 6, radius: 'var(--radius-sm)' },
    md: { height: 44, padding: '0 20px', font: 'var(--text-base)', gap: 8, radius: 'var(--radius-md)' },
    lg: { height: 54, padding: '0 28px', font: 'var(--text-md)', gap: 10, radius: 'var(--radius-md)' },
  };
  const variants = {
    primary:   { bg: 'var(--primary)', color: 'var(--on-primary)', border: 'transparent', shadow: 'var(--shadow-sm)' },
    accent:    { bg: 'var(--accent)', color: 'var(--on-accent)', border: 'transparent', shadow: 'var(--shadow-sm)' },
    danger:    { bg: 'var(--danger)', color: 'var(--on-danger)', border: 'transparent', shadow: 'var(--shadow-sm)' },
    secondary: { bg: 'var(--surface-card)', color: 'var(--brown-700)', border: 'var(--border-strong)', shadow: 'var(--shadow-xs)' },
    ghost:     { bg: 'transparent', color: 'var(--brown-700)', border: 'transparent', shadow: 'none' },
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: s.gap,
        height: s.height,
        minWidth: s.height,
        padding: s.padding,
        width: fullWidth ? '100%' : 'auto',
        fontFamily: 'var(--font-body)',
        fontWeight: 'var(--fw-bold)',
        fontSize: s.font,
        lineHeight: 1,
        letterSpacing: '0.01em',
        color: v.color,
        background: v.bg,
        border: `var(--border-width-thick) solid ${v.border}`,
        borderRadius: s.radius,
        boxShadow: disabled ? 'none' : v.shadow,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'transform var(--dur-fast) var(--ease-bounce), filter var(--dur) var(--ease-standard), background var(--dur) var(--ease-standard)',
        WebkitTapHighlightColor: 'transparent',
        ...style,
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.96)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'none'; }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.filter = 'brightness(0.94)'; }}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}

import React from 'react';

/**
 * Doña Nilda — Avatar
 * Round identity chip for waiters / mozos. Image or initials on a warm tone.
 */
export function Avatar({ src, name = '', size = 40, tone = 'brown', style, ...rest }) {
  const tones = {
    brown: { bg: 'var(--brown-600)', fg: '#fff' },
    amber: { bg: 'var(--amber-400)', fg: 'var(--ink-900)' },
    olive: { bg: 'var(--olive-600)', fg: '#fff' },
    red:   { bg: 'var(--red-500)', fg: '#fff' },
  };
  const t = tones[tone] || tones.brown;
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flex: 'none',
        borderRadius: '50%',
        overflow: 'hidden',
        background: t.bg,
        color: t.fg,
        fontFamily: 'var(--font-display)',
        fontWeight: 'var(--fw-semibold)',
        fontSize: Math.round(size * 0.4),
        lineHeight: 1,
        boxShadow: 'var(--shadow-inset-top)',
        ...style,
      }}
      {...rest}
    >
      {src ? (
        <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        initials || '·'
      )}
    </span>
  );
}

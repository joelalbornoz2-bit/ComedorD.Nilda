import { useState } from 'react';

/**
 * Doña Nilda — Tabs
 * Segmented control for menu categories / order sections. Controlled or
 * uncontrolled. Active pill is brown on a cream track.
 */
export function Tabs({ items = [], value, defaultValue, onChange, style, ...rest }) {
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value);
  const active = value !== undefined ? value : internal;
  const select = (v) => { if (value === undefined) setInternal(v); if (onChange) onChange(v); };
  return (
    <div
      role="tablist"
      style={{
        display: 'inline-flex', gap: 4, padding: 4,
        background: 'var(--surface-sunken)',
        border: 'var(--border-width) solid var(--border)',
        borderRadius: 'var(--radius-pill)',
        ...style,
      }}
      {...rest}
    >
      {items.map((it) => {
        const on = it.value === active;
        return (
          <button
            key={it.value}
            role="tab"
            aria-selected={on}
            onClick={() => select(it.value)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              height: 38, padding: '0 18px', border: 0, cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontWeight: 'var(--fw-bold)',
              fontSize: 'var(--text-sm)',
              color: on ? 'var(--on-primary)' : 'var(--text-muted)',
              background: on ? 'var(--primary)' : 'transparent',
              borderRadius: 'var(--radius-pill)',
              boxShadow: on ? 'var(--shadow-sm)' : 'none',
              transition: 'background var(--dur) var(--ease-standard), color var(--dur)',
              whiteSpace: 'nowrap',
            }}
          >
            {it.label}
            {it.count != null && (
              <span style={{
                fontSize: 'var(--text-2xs)', fontWeight: 'var(--fw-extra)',
                padding: '1px 7px', borderRadius: 'var(--radius-pill)',
                background: on ? 'rgba(255,255,255,0.22)' : 'var(--cream-200)',
                color: on ? '#fff' : 'var(--text-muted)',
              }}>{it.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

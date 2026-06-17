import React from 'react';

/**
 * Doña Nilda — Input
 * Labelled text field with optional leading icon, hint and error.
 */
export function Input({
  label,
  hint,
  error,
  leadingIcon,
  id,
  style,
  containerStyle,
  ...rest
}) {
  const inputId = id || (label ? `in-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const invalid = Boolean(error);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...containerStyle }}>
      {label && (
        <label htmlFor={inputId} style={{
          fontFamily: 'var(--font-body)', fontWeight: 'var(--fw-bold)',
          fontSize: 'var(--text-sm)', color: 'var(--text-strong)',
        }}>{label}</label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {leadingIcon && (
          <span style={{ position: 'absolute', left: 14, display: 'inline-flex', color: 'var(--text-muted)', pointerEvents: 'none' }}>{leadingIcon}</span>
        )}
        <input
          id={inputId}
          aria-invalid={invalid}
          style={{
            width: '100%',
            height: 44,
            padding: leadingIcon ? '0 14px 0 40px' : '0 14px',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-base)',
            color: 'var(--text-strong)',
            background: 'var(--surface-card)',
            border: `var(--border-width-thick) solid ${invalid ? 'var(--danger)' : 'var(--border-strong)'}`,
            borderRadius: 'var(--radius-md)',
            outline: 'none',
            boxSizing: 'border-box',
            transition: 'border-color var(--dur) var(--ease-standard), box-shadow var(--dur) var(--ease-standard)',
            ...style,
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = invalid ? 'var(--danger)' : 'var(--accent)'; e.currentTarget.style.boxShadow = 'var(--shadow-focus)'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = invalid ? 'var(--danger)' : 'var(--border-strong)'; e.currentTarget.style.boxShadow = 'none'; }}
          {...rest}
        />
      </div>
      {(error || hint) && (
        <span style={{ fontSize: 'var(--text-xs)', color: invalid ? 'var(--danger)' : 'var(--text-muted)' }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}

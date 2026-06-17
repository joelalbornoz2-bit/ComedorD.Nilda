/* @ds-bundle: {"format":3,"namespace":"DoANildaDesignSystem_50153b","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"QtyStepper","sourcePath":"components/forms/QtyStepper.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"a68a1ae1e21a","components/core/Badge.jsx":"63aed9e012d1","components/core/Button.jsx":"85bca30afc58","components/core/Card.jsx":"8d0165d57678","components/core/Tag.jsx":"127e64828c9d","components/forms/Input.jsx":"122332cffe20","components/forms/QtyStepper.jsx":"2bb6b805740a","components/forms/Select.jsx":"cf092298f1de","components/navigation/Tabs.jsx":"d6f764850717","ui_kits/comanda/app.jsx":"611ed987ff0f","ui_kits/comanda/data.js":"d8d78731cc3e","ui_kits/comanda/frame.jsx":"63a248eadd55","ui_kits/web/browser-window.jsx":"7afe17ad52c6","ui_kits/web/site.jsx":"eb81c3340ff8"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DoANildaDesignSystem_50153b = window.DoANildaDesignSystem_50153b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Doña Nilda — Avatar
 * Round identity chip for waiters / mozos. Image or initials on a warm tone.
 */
function Avatar({
  src,
  name = '',
  size = 40,
  tone = 'brown',
  style,
  ...rest
}) {
  const tones = {
    brown: {
      bg: 'var(--brown-600)',
      fg: '#fff'
    },
    amber: {
      bg: 'var(--amber-400)',
      fg: 'var(--ink-900)'
    },
    olive: {
      bg: 'var(--olive-600)',
      fg: '#fff'
    },
    red: {
      bg: 'var(--red-500)',
      fg: '#fff'
    }
  };
  const t = tones[tone] || tones.brown;
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials || '·');
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Doña Nilda — Badge
 * Small status/label pill. Built-in comanda order statuses, plus generic tones.
 */
const STATUS = {
  nuevo: {
    bg: 'var(--status-nuevo-bg)',
    fg: 'var(--status-nuevo-fg)',
    label: 'Nuevo'
  },
  preparando: {
    bg: 'var(--status-preparando-bg)',
    fg: 'var(--status-preparando-fg)',
    label: 'En cocina'
  },
  listo: {
    bg: 'var(--status-listo-bg)',
    fg: 'var(--status-listo-fg)',
    label: 'Listo'
  },
  entregado: {
    bg: 'var(--status-entregado-bg)',
    fg: 'var(--status-entregado-fg)',
    label: 'Entregado'
  },
  pagado: {
    bg: 'var(--status-pagado-bg)',
    fg: 'var(--status-pagado-fg)',
    label: 'Pagado'
  }
};
const TONES = {
  brand: {
    bg: 'var(--brown-100)',
    fg: 'var(--brown-700)'
  },
  amber: {
    bg: 'var(--amber-100)',
    fg: 'var(--amber-700)'
  },
  red: {
    bg: 'var(--red-100)',
    fg: 'var(--red-700)'
  },
  olive: {
    bg: 'var(--olive-100)',
    fg: 'var(--olive-700)'
  },
  neutral: {
    bg: 'var(--cream-200)',
    fg: 'var(--stone-600)'
  },
  solid: {
    bg: 'var(--brown-600)',
    fg: '#fff'
  }
};
function Badge({
  status,
  tone = 'neutral',
  dot = false,
  children,
  style,
  ...rest
}) {
  const c = status ? STATUS[status] : TONES[tone] || TONES.neutral;
  const label = children != null ? children : status ? STATUS[status]?.label : null;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }), label);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Doña Nilda — Button
 * Warm, chunky, friendly. Primary = horno brown, accent = brasa amber,
 * danger = ají red. Press gives a small bounce-scale.
 */
function Button({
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
    sm: {
      height: 36,
      padding: '0 14px',
      font: 'var(--text-sm)',
      gap: 6,
      radius: 'var(--radius-sm)'
    },
    md: {
      height: 44,
      padding: '0 20px',
      font: 'var(--text-base)',
      gap: 8,
      radius: 'var(--radius-md)'
    },
    lg: {
      height: 54,
      padding: '0 28px',
      font: 'var(--text-md)',
      gap: 10,
      radius: 'var(--radius-md)'
    }
  };
  const variants = {
    primary: {
      bg: 'var(--primary)',
      color: 'var(--on-primary)',
      border: 'transparent',
      shadow: 'var(--shadow-sm)'
    },
    accent: {
      bg: 'var(--accent)',
      color: 'var(--on-accent)',
      border: 'transparent',
      shadow: 'var(--shadow-sm)'
    },
    danger: {
      bg: 'var(--danger)',
      color: 'var(--on-danger)',
      border: 'transparent',
      shadow: 'var(--shadow-sm)'
    },
    secondary: {
      bg: 'var(--surface-card)',
      color: 'var(--brown-700)',
      border: 'var(--border-strong)',
      shadow: 'var(--shadow-xs)'
    },
    ghost: {
      bg: 'transparent',
      color: 'var(--brown-700)',
      border: 'transparent',
      shadow: 'none'
    }
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    style: {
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
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.96)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.filter = 'none';
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.filter = 'brightness(0.94)';
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Doña Nilda — Card
 * Warm white surface with soft brown-tinted shadow. `elevation` and `padding`
 * presets; `interactive` adds a hover lift (for tappable menu/comanda cards).
 */
function Card({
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
    lg: 'var(--shadow-lg)'
  };
  const pads = {
    none: 0,
    sm: 'var(--space-4)',
    md: 'var(--space-6)',
    lg: 'var(--space-8)'
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      background: 'var(--surface-card)',
      border: 'var(--border-width) solid var(--border)',
      borderRadius: 'var(--radius-card)',
      boxShadow: shadows[elevation] ?? shadows.sm,
      padding: pads[padding] ?? pads.md,
      transition: 'transform var(--dur) var(--ease-standard), box-shadow var(--dur) var(--ease-standard)',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    },
    onMouseEnter: interactive ? e => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
    } : undefined,
    onMouseLeave: interactive ? e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = shadows[elevation] ?? shadows.sm;
    } : undefined
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Doña Nilda — Tag
 * Menu/category chip: "Picante", "Del día", "Vegetariano". Optional colour dot
 * and removable ✕ for filter use.
 */
function Tag({
  tone = 'neutral',
  dotColor,
  onRemove,
  children,
  style,
  ...rest
}) {
  const tones = {
    neutral: {
      bg: 'var(--cream-100)',
      fg: 'var(--stone-600)',
      bd: 'var(--border)'
    },
    brand: {
      bg: 'var(--brown-100)',
      fg: 'var(--brown-700)',
      bd: 'var(--brown-200)'
    },
    amber: {
      bg: 'var(--amber-100)',
      fg: 'var(--amber-700)',
      bd: 'var(--amber-200)'
    },
    red: {
      bg: 'var(--red-100)',
      fg: 'var(--red-700)',
      bd: 'var(--red-200)'
    },
    olive: {
      bg: 'var(--olive-100)',
      fg: 'var(--olive-700)',
      bd: 'var(--olive-200)'
    }
  };
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), dotColor && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: dotColor
    }
  }), children, onRemove && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onRemove,
    "aria-label": "Quitar",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 18,
      height: 18,
      marginLeft: 2,
      border: 0,
      cursor: 'pointer',
      borderRadius: '50%',
      background: 'transparent',
      color: 'currentColor',
      fontSize: 13,
      lineHeight: 1
    }
  }, "\u2715"));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Doña Nilda — Input
 * Labelled text field with optional leading icon, hint and error.
 */
function Input({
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...containerStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, leadingIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 14,
      display: 'inline-flex',
      color: 'var(--text-muted)',
      pointerEvents: 'none'
    }
  }, leadingIcon), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    "aria-invalid": invalid,
    style: {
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
      ...style
    },
    onFocus: e => {
      e.currentTarget.style.borderColor = invalid ? 'var(--danger)' : 'var(--accent)';
      e.currentTarget.style.boxShadow = 'var(--shadow-focus)';
    },
    onBlur: e => {
      e.currentTarget.style.borderColor = invalid ? 'var(--danger)' : 'var(--border-strong)';
      e.currentTarget.style.boxShadow = 'none';
    }
  }, rest))), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: invalid ? 'var(--danger)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/QtyStepper.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Doña Nilda — QtyStepper
 * Big-tap −/+ quantity control for adding dishes to a comanda.
 */
function QtyStepper({
  value = 1,
  min = 0,
  max = 99,
  onChange,
  size = 'md',
  style,
  ...rest
}) {
  const dims = {
    sm: 36,
    md: 44,
    lg: 52
  }[size] || 44;
  const set = n => {
    const c = Math.max(min, Math.min(max, n));
    if (onChange) onChange(c);
  };
  const btn = (label, fn, disabled) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: fn,
    disabled: disabled,
    "aria-label": label === '−' ? 'Quitar uno' : 'Agregar uno',
    style: {
      width: dims,
      height: dims,
      flex: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 0,
      cursor: disabled ? 'not-allowed' : 'pointer',
      background: 'transparent',
      color: disabled ? 'var(--text-subtle)' : 'var(--brown-700)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-semibold)',
      fontSize: Math.round(dims * 0.5),
      lineHeight: 1,
      borderRadius: 'var(--radius-md)',
      transition: 'transform var(--dur-fast) var(--ease-bounce), background var(--dur)'
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.9)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, label);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      background: 'var(--surface-card)',
      border: 'var(--border-width-thick) solid var(--border-strong)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      ...style
    }
  }, rest), btn('−', () => set(value - 1), value <= min), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: dims - 6,
      textAlign: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-semibold)',
      fontSize: 'var(--text-lg)',
      color: 'var(--text-strong)',
      fontVariantNumeric: 'tabular-nums',
      borderLeft: '1px solid var(--border)',
      borderRight: '1px solid var(--border)',
      height: dims,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 6px'
    }
  }, value), btn('+', () => set(value + 1), value >= max));
}
Object.assign(__ds_scope, { QtyStepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/QtyStepper.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Doña Nilda — Select
 * Styled native select with label. Keeps native a11y/behaviour.
 */
function Select({
  label,
  hint,
  id,
  children,
  style,
  containerStyle,
  ...rest
}) {
  const selId = id || (label ? `sel-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...containerStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    style: {
      width: '100%',
      height: 44,
      padding: '0 38px 0 14px',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-strong)',
      background: 'var(--surface-card)',
      border: 'var(--border-width-thick) solid var(--border-strong)',
      borderRadius: 'var(--radius-md)',
      outline: 'none',
      appearance: 'none',
      WebkitAppearance: 'none',
      cursor: 'pointer',
      boxSizing: 'border-box',
      transition: 'border-color var(--dur), box-shadow var(--dur)',
      ...style
    },
    onFocus: e => {
      e.currentTarget.style.borderColor = 'var(--accent)';
      e.currentTarget.style.boxShadow = 'var(--shadow-focus)';
    },
    onBlur: e => {
      e.currentTarget.style.borderColor = 'var(--border-strong)';
      e.currentTarget.style.boxShadow = 'none';
    }
  }, rest), children), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: 'var(--brown-600)',
      fontSize: 12
    }
  }, "\u25BE")), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Doña Nilda — Tabs
 * Segmented control for menu categories / order sections. Controlled or
 * uncontrolled. Active pill is brown on a cream track.
 */
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const active = value !== undefined ? value : internal;
  const select = v => {
    if (value === undefined) setInternal(v);
    if (onChange) onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: 'inline-flex',
      gap: 4,
      padding: 4,
      background: 'var(--surface-sunken)',
      border: 'var(--border-width) solid var(--border)',
      borderRadius: 'var(--radius-pill)',
      ...style
    }
  }, rest), items.map(it => {
    const on = it.value === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      role: "tab",
      "aria-selected": on,
      onClick: () => select(it.value),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        height: 38,
        padding: '0 18px',
        border: 0,
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontWeight: 'var(--fw-bold)',
        fontSize: 'var(--text-sm)',
        color: on ? 'var(--on-primary)' : 'var(--text-muted)',
        background: on ? 'var(--primary)' : 'transparent',
        borderRadius: 'var(--radius-pill)',
        boxShadow: on ? 'var(--shadow-sm)' : 'none',
        transition: 'background var(--dur) var(--ease-standard), color var(--dur)',
        whiteSpace: 'nowrap'
      }
    }, it.label, it.count != null && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 'var(--text-2xs)',
        fontWeight: 'var(--fw-extra)',
        padding: '1px 7px',
        borderRadius: 'var(--radius-pill)',
        background: on ? 'rgba(255,255,255,0.22)' : 'var(--cream-200)',
        color: on ? '#fff' : 'var(--text-muted)'
      }
    }, it.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/comanda/app.jsx
try { (() => {
/* Doña Nilda — Comanda app screens + state machine. Exports App to window. */
const {
  useState,
  useMemo
} = React;
const DS = window.DoANildaDesignSystem_50153b;
const {
  Button,
  Badge,
  Tag,
  Card,
  Avatar,
  Input,
  Select,
  QtyStepper,
  Tabs
} = DS;
const {
  MENU,
  CATS,
  TABLES,
  MOZOS,
  money
} = window.ComandaData;
const STATUS_LABEL = {
  nuevo: 'Nuevo',
  preparando: 'En cocina',
  listo: 'Listo',
  entregado: 'Entregado',
  pagado: 'Pagado'
};

/* ---------- Login ---------- */
function LoginScreen({
  onLogin
}) {
  const [sel, setSel] = useState(0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--olive-700)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '36px 26px',
      textAlign: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-badge.png",
    alt: "",
    style: {
      width: 116,
      height: 116,
      borderRadius: '50%',
      boxShadow: 'var(--shadow-lg)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-script)',
      fontWeight: 700,
      fontSize: 30,
      color: 'var(--amber-300)',
      marginTop: 10
    }
  }, "Comandas"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--olive-100)',
      fontSize: 14,
      maxWidth: 240
    }
  }, "Entre cerros y quebradas, el mejor sabor te espera")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--bg-app)',
      borderRadius: '28px 28px 0 0',
      padding: '24px 22px 30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 20,
      color: 'var(--text-strong)',
      marginBottom: 4
    }
  }, "\xBFQui\xE9n toma las mesas?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: 'var(--text-muted)',
      marginBottom: 16
    }
  }, "Eleg\xED tu usuario para empezar el turno"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginBottom: 20
    }
  }, MOZOS.map((m, i) => /*#__PURE__*/React.createElement("button", {
    key: m.name,
    onClick: () => setSel(i),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 13,
      padding: '11px 14px',
      cursor: 'pointer',
      textAlign: 'left',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      border: `2px solid ${i === sel ? 'var(--accent)' : 'var(--border)'}`,
      boxShadow: i === sel ? 'var(--shadow-focus)' : 'var(--shadow-xs)'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: m.name,
    tone: m.tone,
    size: 44
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      color: 'var(--text-strong)',
      fontSize: 15
    }
  }, m.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, m.role)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: '50%',
      border: `2px solid ${i === sel ? 'var(--accent)' : 'var(--border-strong)'}`,
      background: i === sel ? 'var(--accent)' : 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--ink-900)',
      fontSize: 13,
      fontWeight: 900
    }
  }, i === sel ? '✓' : '')))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    onClick: () => onLogin(MOZOS[sel])
  }, "Entrar al turno")));
}

/* ---------- Mesas (floor overview) ---------- */
function TableTile({
  t,
  onOpen
}) {
  const libre = t.status === 'libre';
  return /*#__PURE__*/React.createElement("button", {
    onClick: () => onOpen(t),
    style: {
      textAlign: 'left',
      cursor: 'pointer',
      padding: 14,
      borderRadius: 'var(--radius-lg)',
      background: libre ? 'var(--surface-card)' : 'var(--surface-card)',
      border: `2px solid ${libre ? 'var(--border)' : 'var(--brown-200)'}`,
      boxShadow: 'var(--shadow-xs)',
      display: 'flex',
      flexDirection: 'column',
      gap: 9,
      minHeight: 112,
      borderStyle: libre ? 'dashed' : 'solid'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 22,
      color: 'var(--text-strong)'
    }
  }, "Mesa ", String(t.id).padStart(2, '0')), libre ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      letterSpacing: '.04em',
      color: 'var(--text-subtle)',
      textTransform: 'uppercase'
    }
  }, "Libre") : /*#__PURE__*/React.createElement(Badge, {
    status: t.status,
    dot: true
  })), libre ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-muted)',
      fontSize: 13,
      marginTop: 'auto'
    }
  }, t.seats, " cubiertos \xB7 toc\xE1 para abrir") : /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, t.items, " platos \xB7 ", t.mozo), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 16,
      color: 'var(--brown-700)'
    }
  }, money(t.total))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-subtle)',
      marginTop: 2
    }
  }, "hace ", t.mins, " min")));
}
function MesasScreen({
  mozo,
  tables,
  onOpenTable
}) {
  const [filter, setFilter] = useState('todas');
  const counts = useMemo(() => ({
    todas: tables.length,
    cocina: tables.filter(t => t.status === 'nuevo' || t.status === 'preparando').length,
    listas: tables.filter(t => t.status === 'listo').length
  }), [tables]);
  const shown = tables.filter(t => {
    if (filter === 'cocina') return t.status === 'nuevo' || t.status === 'preparando';
    if (filter === 'listas') return t.status === 'listo';
    return true;
  });
  const bySalon = useMemo(() => {
    const g = {};
    shown.forEach(t => {
      (g[t.salon] = g[t.salon] || []).push(t);
    });
    return g;
  }, [shown]);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Mesas",
    subtitle: `Turno de ${mozo.name.split(' ')[0]} · sáb. y dom.`,
    right: /*#__PURE__*/React.createElement(Avatar, {
      name: mozo.name,
      tone: mozo.tone,
      size: 40
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px 6px',
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: filter,
    onChange: setFilter,
    items: [{
      value: 'todas',
      label: 'Todas',
      count: counts.todas
    }, {
      value: 'cocina',
      label: 'En cocina',
      count: counts.cocina
    }, {
      value: 'listas',
      label: 'Listas',
      count: counts.listas
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 18px 24px'
    }
  }, Object.keys(bySalon).map(salon => /*#__PURE__*/React.createElement("div", {
    key: salon,
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      margin: '6px 2px 10px'
    }
  }, salon), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, bySalon[salon].map(t => /*#__PURE__*/React.createElement(TableTile, {
    key: t.id,
    t: t,
    onOpen: onOpenTable
  })))))));
}

/* ---------- Menu / tomar pedido ---------- */
function DishRow({
  dish,
  qty,
  onAdd,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '13px 2px',
      borderBottom: '1px solid var(--divider)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      color: 'var(--text-strong)',
      fontSize: 15
    }
  }, dish.name), dish.tags.map(tag => /*#__PURE__*/React.createElement(Tag, {
    key: tag,
    tone: tag === 'Picante' ? 'red' : tag === 'Estrella' ? 'amber' : 'olive',
    style: {
      height: 22,
      fontSize: 11,
      padding: '0 9px'
    }
  }, tag))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, dish.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 15,
      color: 'var(--brown-700)',
      marginTop: 4
    }
  }, money(dish.price))), qty > 0 ? /*#__PURE__*/React.createElement(QtyStepper, {
    value: qty,
    min: 0,
    size: "sm",
    onChange: n => onChange(dish, n)
  }) : /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "sm",
    onClick: () => onAdd(dish),
    iconLeft: /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 16,
        marginRight: -2
      }
    }, "\uFF0B")
  }, "Agregar"));
}
function MenuScreen({
  table,
  cart,
  onAdd,
  onChange,
  onBack,
  onViewComanda
}) {
  const [cat, setCat] = useState('regionales');
  const [q, setQ] = useState('');
  const list = MENU.filter(d => d.cat === cat && (q === '' || d.name.toLowerCase().includes(q.toLowerCase())));
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = MENU.reduce((s, d) => s + (cart[d.id] || 0) * d.price, 0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%'
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: `Mesa ${String(table.id).padStart(2, '0')}`,
    subtitle: `${table.salon} · ${table.seats} cubiertos`,
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 18px 0',
      position: 'sticky',
      top: 69,
      background: 'var(--bg-app)',
      zIndex: 4
    }
  }, /*#__PURE__*/React.createElement(Input, {
    leadingIcon: /*#__PURE__*/React.createElement("span", null, "\uD83D\uDD0D"),
    placeholder: "Buscar plato\u2026",
    value: q,
    onChange: e => setQ(e.target.value)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      padding: '12px 0 12px'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: cat,
    onChange: setCat,
    items: CATS
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 18px',
      paddingBottom: count ? 96 : 24
    }
  }, list.map(d => /*#__PURE__*/React.createElement(DishRow, {
    key: d.id,
    dish: d,
    qty: cart[d.id] || 0,
    onAdd: onAdd,
    onChange: onChange
  })), list.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 30,
      textAlign: 'center',
      color: 'var(--text-muted)'
    }
  }, "Sin resultados")), count > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 22,
      padding: '12px 18px',
      background: 'var(--surface-card)',
      borderTop: '1px solid var(--divider)',
      boxShadow: '0 -8px 24px rgba(43,25,15,.08)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    onClick: onViewComanda,
    iconRight: /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        fontFamily: 'var(--font-display)',
        fontWeight: 700
      }
    }, money(total))
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'rgba(255,255,255,.22)',
      borderRadius: 999,
      padding: '2px 9px',
      fontSize: 13
    }
  }, count), "Ver comanda"))));
}

/* ---------- Comanda detail ---------- */
function ComandaScreen({
  table,
  cart,
  onChange,
  onBack,
  onSend,
  sent
}) {
  const lines = MENU.filter(d => (cart[d.id] || 0) > 0);
  const total = lines.reduce((s, d) => s + cart[d.id] * d.price, 0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: `Comanda · Mesa ${String(table.id).padStart(2, '0')}`,
    subtitle: table.salon,
    onBack: onBack,
    right: sent ? /*#__PURE__*/React.createElement(Badge, {
      status: "nuevo",
      dot: true
    }) : null
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '16px 18px',
      paddingBottom: 120
    }
  }, sent && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      background: 'var(--status-listo-bg)',
      color: 'var(--green-600)',
      padding: '11px 14px',
      borderRadius: 'var(--radius-md)',
      marginBottom: 14,
      fontWeight: 700,
      fontSize: 13.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 17
    }
  }, "\u2713"), " Comanda enviada a la cocina"), /*#__PURE__*/React.createElement(Card, {
    padding: "none",
    elevation: "sm"
  }, lines.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: d.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '13px 14px',
      borderBottom: i < lines.length - 1 ? '1px solid var(--divider)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      color: 'var(--text-strong)',
      fontSize: 14.5
    }
  }, d.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, money(d.price), " c/u")), /*#__PURE__*/React.createElement(QtyStepper, {
    value: cart[d.id],
    min: 0,
    size: "sm",
    onChange: n => onChange(d, n)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 74,
      textAlign: 'right',
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 15,
      color: 'var(--brown-700)'
    }
  }, money(cart[d.id] * d.price))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Nota para la cocina",
    placeholder: "Ej. sin sal, picante aparte\u2026"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 22,
      padding: '14px 18px',
      background: 'var(--surface-card)',
      borderTop: '1px solid var(--divider)',
      boxShadow: '0 -8px 24px rgba(43,25,15,.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-muted)',
      textTransform: 'uppercase',
      letterSpacing: '.04em'
    }
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 30,
      color: 'var(--red-600)'
    }
  }, money(total))), sent ? /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    fullWidth: true,
    onClick: onBack
  }, "Cobrar mesa") : /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    onClick: onSend
  }, "Enviar a cocina")));
}

/* ---------- App shell ---------- */
function App() {
  const [screen, setScreen] = useState('login');
  const [mozo, setMozo] = useState(MOZOS[0]);
  const [tables, setTables] = useState(TABLES);
  const [table, setTable] = useState(null);
  const [cart, setCart] = useState({});
  const [sent, setSent] = useState(false);
  const openTable = t => {
    setTable(t);
    setSent(false);
    if (t.status === 'libre') {
      setCart({});
      setScreen('menu');
    } else {
      setCart({
        [MENU[1].id]: 2,
        [MENU[5].id]: 6,
        [MENU.find(m => m.cat === 'bebidas').id]: 2
      });
      setSent(true);
      setScreen('comanda');
    }
  };
  const add = d => setCart(c => ({
    ...c,
    [d.id]: (c[d.id] || 0) + 1
  }));
  const change = (d, n) => setCart(c => {
    const x = {
      ...c
    };
    if (n <= 0) delete x[d.id];else x[d.id] = n;
    return x;
  });
  const send = () => {
    setSent(true);
    setScreen('mesas');
  };
  let view;
  if (screen === 'login') view = /*#__PURE__*/React.createElement(LoginScreen, {
    onLogin: m => {
      setMozo(m);
      setScreen('mesas');
    }
  });else if (screen === 'mesas') view = /*#__PURE__*/React.createElement(MesasScreen, {
    mozo: mozo,
    tables: tables,
    onOpenTable: openTable
  });else if (screen === 'menu') view = /*#__PURE__*/React.createElement(MenuScreen, {
    table: table,
    cart: cart,
    onAdd: add,
    onChange: change,
    onBack: () => setScreen('mesas'),
    onViewComanda: () => setScreen('comanda')
  });else if (screen === 'comanda') view = /*#__PURE__*/React.createElement(ComandaScreen, {
    table: table,
    cart: cart,
    onChange: change,
    onBack: () => setScreen(sent ? 'mesas' : 'menu'),
    onSend: send,
    sent: sent
  });
  return /*#__PURE__*/React.createElement(PhoneShell, null, view);
}
window.ComandaApp = App;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/comanda/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/comanda/data.js
try { (() => {
/* Doña Nilda — Comanda app sample data (fictional, plausible Salta 2026 prices in AR$). */
(function () {
  const money = n => '$' + n.toLocaleString('es-AR');
  const MENU = [
  // Regionales
  {
    id: 'r1',
    cat: 'regionales',
    name: 'Sopa de maní',
    desc: 'Crema espesa con charqui y verdeo',
    price: 9000,
    tags: ['Casero']
  }, {
    id: 'r2',
    cat: 'regionales',
    name: 'Chancho a la olla',
    desc: 'Cocido lento, con papas andinas',
    price: 14000,
    tags: ['Estrella']
  }, {
    id: 'r3',
    cat: 'regionales',
    name: 'Picante de pollo',
    desc: 'Con arroz y papa',
    price: 12000,
    tags: ['Picante']
  }, {
    id: 'r4',
    cat: 'regionales',
    name: 'Sábalo frito',
    desc: 'Río arriba, con ensalada criolla',
    price: 15000,
    tags: []
  }, {
    id: 'r5',
    cat: 'regionales',
    name: 'Tamales salteños',
    desc: 'Por unidad, en chala',
    price: 4000,
    tags: []
  }, {
    id: 'r6',
    cat: 'regionales',
    name: 'Empanada salteña',
    desc: 'Carne cortada a cuchillo · por unidad',
    price: 2500,
    tags: ['Del día']
  }, {
    id: 'r7',
    cat: 'regionales',
    name: 'Locro',
    desc: 'Olla del fin de semana',
    price: 13000,
    tags: ['Fin de semana']
  }, {
    id: 'r8',
    cat: 'regionales',
    name: 'Humita en chala',
    desc: 'Choclo, por unidad',
    price: 4000,
    tags: ['Vegetariano']
  },
  // Parrilla
  {
    id: 'p1',
    cat: 'parrilla',
    name: 'Milanesa napolitana',
    desc: 'Con papas fritas',
    price: 13000,
    tags: []
  }, {
    id: 'p2',
    cat: 'parrilla',
    name: 'Lomito completo',
    desc: 'Con huevo, jamón y queso',
    price: 14000,
    tags: []
  }, {
    id: 'p3',
    cat: 'parrilla',
    name: 'Hamburguesa casera',
    desc: 'Con papas',
    price: 11000,
    tags: []
  }, {
    id: 'p4',
    cat: 'parrilla',
    name: 'Asado de tira',
    desc: '½ kg, a la parrilla',
    price: 16000,
    tags: []
  }, {
    id: 'p5',
    cat: 'parrilla',
    name: 'Chorizo a la pomada',
    desc: 'En pan',
    price: 6000,
    tags: []
  },
  // Pizzas
  {
    id: 'z1',
    cat: 'pizzas',
    name: 'Pizza común',
    desc: 'Muzzarella',
    price: 10000,
    tags: []
  }, {
    id: 'z2',
    cat: 'pizzas',
    name: 'Pizza especial',
    desc: 'Jamón, morrón y huevo',
    price: 13000,
    tags: []
  }, {
    id: 'z3',
    cat: 'pizzas',
    name: 'Napolitana',
    desc: 'Tomate y ajo',
    price: 12000,
    tags: []
  }, {
    id: 'z4',
    cat: 'pizzas',
    name: 'Con papas a caballo',
    desc: 'Especial de la casa',
    price: 14000,
    tags: ['Estrella']
  },
  // Bebidas
  {
    id: 'b1',
    cat: 'bebidas',
    name: 'Jugo natural',
    desc: 'Naranja, pomelo o de estación',
    price: 4500,
    tags: []
  }, {
    id: 'b2',
    cat: 'bebidas',
    name: 'Gaseosa línea',
    desc: 'Vaso o lata',
    price: 3500,
    tags: []
  }, {
    id: 'b3',
    cat: 'bebidas',
    name: 'Copa de vino',
    desc: 'Tinto de la casa',
    price: 5000,
    tags: []
  }, {
    id: 'b4',
    cat: 'bebidas',
    name: 'Agua saborizada',
    desc: 'Botella',
    price: 3000,
    tags: []
  }];
  const CATS = [{
    value: 'regionales',
    label: 'Regionales'
  }, {
    value: 'parrilla',
    label: 'Parrilla'
  }, {
    value: 'pizzas',
    label: 'Pizzas'
  }, {
    value: 'bebidas',
    label: 'Bebidas'
  }];

  // Tables — some already have open comandas with statuses.
  const TABLES = [{
    id: 1,
    salon: 'Patio',
    seats: 4,
    status: 'preparando',
    total: 38500,
    items: 5,
    mozo: 'Carla',
    mins: 12
  }, {
    id: 2,
    salon: 'Patio',
    seats: 2,
    status: 'libre'
  }, {
    id: 3,
    salon: 'Patio',
    seats: 6,
    status: 'listo',
    total: 61000,
    items: 7,
    mozo: 'José',
    mins: 22
  }, {
    id: 4,
    salon: 'Patio',
    seats: 4,
    status: 'libre'
  }, {
    id: 5,
    salon: 'Salón',
    seats: 4,
    status: 'entregado',
    total: 27000,
    items: 4,
    mozo: 'Nilda',
    mins: 35
  }, {
    id: 6,
    salon: 'Salón',
    seats: 2,
    status: 'nuevo',
    total: 9000,
    items: 2,
    mozo: 'Carla',
    mins: 2
  }, {
    id: 7,
    salon: 'Salón',
    seats: 6,
    status: 'libre'
  }, {
    id: 8,
    salon: 'Salón',
    seats: 4,
    status: 'libre'
  }, {
    id: 9,
    salon: 'Mostrador',
    seats: 1,
    status: 'pagado',
    total: 7000,
    items: 2,
    mozo: 'José',
    mins: 50
  }, {
    id: 10,
    salon: 'Mostrador',
    seats: 1,
    status: 'libre'
  }];
  const MOZOS = [{
    name: 'Nilda Ríos',
    tone: 'brown',
    role: 'Encargada'
  }, {
    name: 'Carla M.',
    tone: 'amber',
    role: 'Mozo'
  }, {
    name: 'José P.',
    tone: 'olive',
    role: 'Mozo'
  }];
  window.ComandaData = {
    MENU,
    CATS,
    TABLES,
    MOZOS,
    money
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/comanda/data.js", error: String((e && e.message) || e) }); }

// ui_kits/comanda/frame.jsx
try { (() => {
/* Doña Nilda — Comanda app phone shell + shared bits. Exports to window. */
function StatusStrip() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 38,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px',
      background: 'var(--brown-700)',
      color: '#fff',
      flex: 'none',
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '.02em'
    }
  }, /*#__PURE__*/React.createElement("span", null, "13:24"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      width: 9,
      height: 9,
      background: '#000',
      borderRadius: '50%',
      marginTop: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center',
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("span", null, "5G"), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 11,
      border: '1.5px solid #fff',
      borderRadius: 3,
      position: 'relative',
      display: 'inline-block'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 1.5,
      right: 6,
      background: '#fff',
      borderRadius: 1
    }
  }))));
}

/* Phone bezel. `bar` renders a sticky bottom action/nav bar outside the scroll. */
function PhoneShell({
  children,
  bar
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 402,
      height: 858,
      borderRadius: 44,
      padding: 7,
      background: 'linear-gradient(160deg,#3a2418,#241a12)',
      boxShadow: '0 40px 90px rgba(43,25,15,.45), inset 0 0 0 2px rgba(255,255,255,.06)',
      boxSizing: 'border-box',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      borderRadius: 37,
      overflow: 'hidden',
      background: 'var(--bg-app)',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(StatusStrip, null), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch'
    }
  }, children), bar, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none',
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 132,
      height: 5,
      borderRadius: 3,
      background: 'var(--sand-400)'
    }
  }))));
}

/* Brand app header (logo badge + title + mozo avatar). */
function AppHeader({
  title,
  subtitle,
  onBack,
  right
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '14px 18px',
      background: 'var(--surface-card)',
      borderBottom: '1px solid var(--divider)',
      position: 'sticky',
      top: 0,
      zIndex: 5
    }
  }, onBack ? /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    "aria-label": "Volver",
    style: {
      width: 40,
      height: 40,
      flex: 'none',
      border: '2px solid var(--border-strong)',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      fontSize: 20,
      color: 'var(--brown-700)',
      fontWeight: 700
    }
  }, "\u2039") : /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-badge.png",
    alt: "Do\xF1a Nilda",
    style: {
      width: 42,
      height: 42,
      borderRadius: '50%',
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 19,
      color: 'var(--text-strong)',
      lineHeight: 1.1
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)',
      marginTop: 1
    }
  }, subtitle)), right);
}
Object.assign(window, {
  PhoneShell,
  AppHeader,
  StatusStrip
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/comanda/frame.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/browser-window.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// Chrome.jsx — Simplified Chrome browser window (dark theme, macOS)
// No dependencies, no image assets. All inline styles + inline SVG.
// Exports (to window): ChromeWindow, ChromeTabBar, ChromeToolbar, ChromeTab, ChromeTrafficLights
//
// Usage — wrap your page content in <ChromeWindow> to get the tab bar + URL bar:
//
//   <ChromeWindow width={1100} height={680} url="acme.design/pricing">
//     ...your page content...
//   </ChromeWindow>
/* END USAGE */

const CHROME_C = {
  barBg: '#202124',
  tabBg: '#35363a',
  text: '#e8eaed',
  dim: '#9aa0a6',
  urlBg: '#282a2d'
};
function ChromeTrafficLights() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      padding: '0 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: '#ff5f57'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: '#febc2e'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: '#28c840'
    }
  }));
}

// Single tab (active has curved scoops)
function ChromeTab({
  title = 'New Tab',
  active = false
}) {
  const curve = flip => /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "10",
    viewBox: "0 0 8 10",
    style: {
      position: 'absolute',
      bottom: 0,
      [flip ? 'right' : 'left']: -8,
      transform: flip ? 'scaleX(-1)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0 10C2 9 6 8 8 0V10H0Z",
    fill: CHROME_C.tabBg
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 34,
      alignSelf: 'flex-end',
      padding: '0 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: active ? CHROME_C.tabBg : 'transparent',
      borderRadius: '8px 8px 0 0',
      minWidth: 120,
      maxWidth: 220,
      fontFamily: 'system-ui, sans-serif',
      fontSize: 12,
      color: active ? CHROME_C.text : CHROME_C.dim
    }
  }, active && curve(false), active && curve(true), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 14,
      height: 14,
      borderRadius: '50%',
      background: '#5f6368',
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, title));
}
function ChromeTabBar({
  tabs = [{
    title: 'New Tab'
  }],
  activeIndex = 0
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      height: 44,
      background: CHROME_C.barBg,
      paddingRight: 8
    }
  }, /*#__PURE__*/React.createElement(ChromeTrafficLights, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      height: '100%',
      paddingLeft: 4,
      flex: 1
    }
  }, tabs.map((t, i) => /*#__PURE__*/React.createElement(ChromeTab, {
    key: i,
    title: t.title,
    active: i === activeIndex
  }))));
}
function ChromeToolbar({
  url = 'example.com'
}) {
  const iconDot = /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 16,
      height: 16,
      borderRadius: '50%',
      background: CHROME_C.dim,
      opacity: 0.4
    }
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 40,
      background: CHROME_C.tabBg,
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '0 8px'
    }
  }, iconDot, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 30,
      borderRadius: 15,
      background: CHROME_C.urlBg,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '0 14px',
      margin: '0 6px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: CHROME_C.dim,
      opacity: 0.4
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      color: CHROME_C.text,
      fontSize: 13,
      fontFamily: 'system-ui, sans-serif'
    }
  }, url)), iconDot);
}
function ChromeWindow({
  tabs = [{
    title: 'New Tab'
  }],
  activeIndex = 0,
  url = 'example.com',
  width = 900,
  height = 600,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      borderRadius: 10,
      overflow: 'hidden',
      boxShadow: '0 24px 80px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      background: CHROME_C.tabBg
    }
  }, /*#__PURE__*/React.createElement(ChromeTabBar, {
    tabs: tabs,
    activeIndex: activeIndex
  }), /*#__PURE__*/React.createElement(ChromeToolbar, {
    url: url
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: '#fff',
      overflow: 'auto'
    }
  }, children));
}
Object.assign(window, {
  ChromeWindow,
  ChromeTabBar,
  ChromeToolbar,
  ChromeTab,
  ChromeTrafficLights
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/browser-window.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/site.jsx
try { (() => {
/* Doña Nilda — Marketing website. IIFE-scoped; exports window.DonaWeb. */
(function () {
  const {
    useState
  } = React;
  const DS = window.DoANildaDesignSystem_50153b;
  const {
    Button,
    Tag,
    Card,
    Badge,
    Tabs
  } = DS;
  const NAV = ['Inicio', 'La carta', 'Nosotros', 'Visitá'];
  const HIGHLIGHTS = {
    regionales: [{
      name: 'Chancho a la olla',
      desc: 'Cocido lento en su jugo, con papas andinas y verdeo.',
      price: '$14.000',
      tag: 'Estrella',
      tone: 'amber',
      img: '../../assets/dish-chancho.jpg'
    }, {
      name: 'Sopa de maní',
      desc: 'Espesa, con charqui — la receta de la abuela.',
      price: '$9.000',
      tag: 'Casero',
      tone: 'olive',
      img: null
    }, {
      name: 'Empanadas salteñas',
      desc: 'Carne cortada a cuchillo, jugosas. Por unidad.',
      price: '$2.500',
      tag: 'Del día',
      tone: 'red',
      img: null
    }],
    parrilla: [{
      name: 'Lomito completo',
      desc: 'Con huevo, jamón, queso y papas.',
      price: '$14.000',
      tag: null,
      tone: 'amber',
      img: '../../assets/dish-burger.jpg'
    }, {
      name: 'Milanesa napolitana',
      desc: 'Bien tapada, con papas fritas.',
      price: '$13.000',
      tag: null,
      tone: 'olive',
      img: null
    }, {
      name: 'Asado de tira',
      desc: 'Media porción a la parrilla.',
      price: '$16.000',
      tag: 'Fin de semana',
      tone: 'red',
      img: null
    }],
    pizzas: [{
      name: 'Pizza con papas a caballo',
      desc: 'La especial de la casa, con huevo.',
      price: '$14.000',
      tag: 'Estrella',
      tone: 'amber',
      img: '../../assets/dish-pizza.jpg'
    }, {
      name: 'Pizza especial',
      desc: 'Jamón, morrón y huevo.',
      price: '$13.000',
      tag: null,
      tone: 'olive',
      img: null
    }, {
      name: 'Napolitana',
      desc: 'Tomate, ajo y orégano.',
      price: '$12.000',
      tag: null,
      tone: 'red',
      img: null
    }]
  };

  /* ---- placeholder dish image block (no photo) ---- */
  function DishMedia({
    img,
    name,
    tone
  }) {
    if (img) return /*#__PURE__*/React.createElement("div", {
      style: {
        height: 168,
        backgroundImage: `url(${img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }
    });
    const bg = {
      amber: 'var(--amber-100)',
      olive: 'var(--olive-100)',
      red: 'var(--red-100)'
    }[tone] || 'var(--cream-200)';
    const fg = {
      amber: 'var(--amber-700)',
      olive: 'var(--olive-700)',
      red: 'var(--red-700)'
    }[tone] || 'var(--stone-600)';
    return /*#__PURE__*/React.createElement("div", {
      style: {
        height: 168,
        background: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-script)',
        fontWeight: 700,
        fontSize: 30,
        color: fg,
        textAlign: 'center',
        lineHeight: 1.05
      }
    }, name));
  }
  function DishCard({
    d
  }) {
    return /*#__PURE__*/React.createElement(Card, {
      padding: "none",
      elevation: "sm",
      interactive: true,
      style: {
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement(DishMedia, {
      img: d.img,
      name: d.name,
      tone: d.tone
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 18,
        color: 'var(--text-strong)',
        flex: 1
      }
    }, d.name), d.tag && /*#__PURE__*/React.createElement(Tag, {
      tone: d.tone,
      style: {
        height: 24,
        fontSize: 11
      }
    }, d.tag)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        color: 'var(--text-muted)',
        lineHeight: 1.5,
        flex: 1
      }
    }, d.desc), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 20,
        color: 'var(--brown-700)',
        marginTop: 4
      }
    }, d.price)));
  }
  function TopNav() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'sticky',
        top: 0,
        zIndex: 20,
        background: 'rgba(248,241,229,.92)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--divider)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1080,
        margin: '0 auto',
        padding: '12px 28px',
        display: 'flex',
        alignItems: 'center',
        gap: 24
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-dona-nilda.png",
      alt: "Do\xF1a Nilda",
      style: {
        height: 38
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: 'flex',
        gap: 26,
        marginLeft: 12
      }
    }, NAV.map((n, i) => /*#__PURE__*/React.createElement("a", {
      key: n,
      href: "#",
      style: {
        textDecoration: 'none',
        fontWeight: 700,
        fontSize: 14.5,
        color: i === 0 ? 'var(--brown-700)' : 'var(--text-muted)'
      }
    }, n))), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "sm"
    }, "Reservar mesa")));
  }
  function Hero() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1080,
        margin: '0 auto',
        padding: '56px 28px 40px',
        display: 'grid',
        gridTemplateColumns: '1.05fr 0.95fr',
        gap: 48,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 800,
        letterSpacing: '.12em',
        textTransform: 'uppercase',
        fontSize: 12.5,
        color: 'var(--red-600)',
        marginBottom: 14
      }
    }, "Comedor salte\xF1o \xB7 desde la olla a tu mesa"), /*#__PURE__*/React.createElement("h1", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 56,
        lineHeight: 1.02,
        color: 'var(--brown-700)',
        margin: '0 0 18px'
      }
    }, "Sabores de", /*#__PURE__*/React.createElement("br", null), "nuestra tierra"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 17,
        lineHeight: 1.6,
        color: 'var(--text-body)',
        maxWidth: 440,
        margin: '0 0 26px'
      }
    }, "Cocina casera de Salta entre cerros y quebradas. Chancho a la olla, empanadas, tamales y parrilla, como en casa."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        marginBottom: 24
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      size: "lg"
    }, "Ver la carta"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "lg"
    }, "C\xF3mo llegar")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Tag, {
      tone: "olive"
    }, "\uD83D\uDD52 S\xE1b. y dom. \xB7 12 a 17 hs"), /*#__PURE__*/React.createElement(Tag, {
      tone: "brand"
    }, "\uD83D\uDCCD Virgen de la Pe\xF1a"))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        borderRadius: 'var(--radius-2xl)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)',
        border: '6px solid var(--white)',
        aspectRatio: '1/1',
        backgroundImage: 'url(../../assets/hero-chancho.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: -16,
        left: -16,
        background: 'var(--white)',
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-md)',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-badge.png",
      alt: "",
      style: {
        width: 48,
        height: 48,
        borderRadius: '50%'
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-script)',
        fontWeight: 700,
        fontSize: 22,
        color: 'var(--red-500)',
        lineHeight: 1
      }
    }, "\xA1Riqu\xEDsimo!"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: 'var(--text-muted)'
      }
    }, "plato m\xE1s pedido")))));
  }
  function HoursStrip() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--olive-700)',
        color: 'var(--olive-100)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1080,
        margin: '0 auto',
        padding: '18px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        flexWrap: 'wrap',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-script)',
        fontWeight: 700,
        fontSize: 26,
        color: 'var(--amber-300)'
      }
    }, "Un lugar para disfrutar en familia"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14.5,
        fontWeight: 600
      }
    }, "S\xE1bados y domingos \xB7 12:00 a 17:00 hs \xB7 Virgen de la Pe\xF1a, Salta")));
  }
  function Carta() {
    const [cat, setCat] = useState('regionales');
    return /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1080,
        margin: '0 auto',
        padding: '56px 28px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 20,
        flexWrap: 'wrap',
        marginBottom: 26
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 800,
        letterSpacing: '.12em',
        textTransform: 'uppercase',
        fontSize: 12.5,
        color: 'var(--red-600)',
        marginBottom: 8
      }
    }, "La carta"), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 38,
        color: 'var(--text-strong)',
        margin: 0
      }
    }, "Lo que sale de la cocina")), /*#__PURE__*/React.createElement(Tabs, {
      value: cat,
      onChange: setCat,
      items: [{
        value: 'regionales',
        label: 'Regionales'
      }, {
        value: 'parrilla',
        label: 'Parrilla'
      }, {
        value: 'pizzas',
        label: 'Pizzas'
      }]
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        gap: 22
      }
    }, HIGHLIGHTS[cat].map(d => /*#__PURE__*/React.createElement(DishCard, {
      key: d.name,
      d: d
    }))));
  }
  function Nosotros() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--cream-200)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1080,
        margin: '0 auto',
        padding: '56px 28px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 44,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)',
        aspectRatio: '4/3',
        backgroundImage: 'url(../../assets/photo-patio.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 800,
        letterSpacing: '.12em',
        textTransform: 'uppercase',
        fontSize: 12.5,
        color: 'var(--red-600)',
        marginBottom: 10
      }
    }, "Nosotros"), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 34,
        color: 'var(--text-strong)',
        margin: '0 0 16px',
        lineHeight: 1.1
      }
    }, "Comida de campo, mesa de familia"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 16,
        lineHeight: 1.65,
        color: 'var(--text-body)',
        margin: '0 0 14px'
      }
    }, "Do\xF1a Nilda es un comedor de fin de semana entre los cerros. Cocinamos a le\xF1a y a olla, con recetas que pasan de generaci\xF3n en generaci\xF3n."), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 16,
        lineHeight: 1.65,
        color: 'var(--text-body)',
        margin: 0
      }
    }, "Ven\xED con la familia y los amigos: mesa larga, jugo natural y el mejor sabor de la zona."))));
  }
  function Visita() {
    const cards = [{
      t: 'Horario',
      a: 'Sábados y domingos',
      b: '12:00 a 17:00 hs',
      icon: '🕒'
    }, {
      t: 'Dónde',
      a: 'Virgen de la Peña',
      b: 'Salta, Argentina',
      icon: '📍'
    }, {
      t: 'Reservas',
      a: 'WhatsApp',
      b: '+54 387 000 0000',
      icon: '💬'
    }];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1080,
        margin: '0 auto',
        padding: '56px 28px'
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 34,
        color: 'var(--text-strong)',
        margin: '0 0 24px',
        textAlign: 'center'
      }
    }, "Visit\xE1 Do\xF1a Nilda"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        gap: 20
      }
    }, cards.map(c => /*#__PURE__*/React.createElement(Card, {
      key: c.t,
      padding: "lg",
      elevation: "sm",
      style: {
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 30,
        marginBottom: 8
      }
    }, c.icon), /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 800,
        letterSpacing: '.08em',
        textTransform: 'uppercase',
        fontSize: 12,
        color: 'var(--text-muted)',
        marginBottom: 8
      }
    }, c.t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 20,
        color: 'var(--text-strong)'
      }
    }, c.a), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--text-muted)',
        marginTop: 2
      }
    }, c.b)))));
  }
  function Footer() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--brown-800)',
        color: 'var(--brown-100)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1080,
        margin: '0 auto',
        padding: '40px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-badge.png",
      alt: "",
      style: {
        width: 56,
        height: 56,
        borderRadius: '50%'
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-script)',
        fontWeight: 700,
        fontSize: 24,
        color: 'var(--amber-300)'
      }
    }, "Entre cerros y quebradas"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        opacity: .85
      }
    }, "el mejor sabor te espera"))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        opacity: .75,
        textAlign: 'right'
      }
    }, "Do\xF1a Nilda \xB7 Comedor \xB7 Virgen de la Pe\xF1a, Salta", /*#__PURE__*/React.createElement("br", null), "S\xE1b. y dom. de 12 a 17 hs")));
  }
  function Site() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--bg-app)',
        fontFamily: 'var(--font-body)',
        color: 'var(--text-body)'
      }
    }, /*#__PURE__*/React.createElement(TopNav, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(HoursStrip, null), /*#__PURE__*/React.createElement(Carta, null), /*#__PURE__*/React.createElement(Nosotros, null), /*#__PURE__*/React.createElement(Visita, null), /*#__PURE__*/React.createElement(Footer, null));
  }
  window.DonaWeb = Site;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/site.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.QtyStepper = __ds_scope.QtyStepper;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Tabs = __ds_scope.Tabs;

})();

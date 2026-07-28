/* @ds-bundle: {"format":4,"namespace":"TSPORTMEDIADesignSystem_968545","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"AboutStory","sourcePath":"ui_kits/website/AboutStory.jsx"},{"name":"BrandIntro","sourcePath":"ui_kits/website/BrandIntro.jsx"},{"name":"CasesBlock","sourcePath":"ui_kits/website/CasesBlock.jsx"},{"name":"ContactCTA","sourcePath":"ui_kits/website/ContactCTA.jsx"},{"name":"CoreTwo","sourcePath":"ui_kits/website/CoreTwo.jsx"},{"name":"Credentials","sourcePath":"ui_kits/website/Credentials.jsx"},{"name":"EventDetail","sourcePath":"ui_kits/website/EventDetail.jsx"},{"name":"EVENTS","sourcePath":"ui_kits/website/EventsGrid.jsx"},{"name":"EventsGrid","sourcePath":"ui_kits/website/EventsGrid.jsx"},{"name":"HomeHero","sourcePath":"ui_kits/website/HomeHero.jsx"},{"name":"MissionVision","sourcePath":"ui_kits/website/MissionVision.jsx"},{"name":"PageHero","sourcePath":"ui_kits/website/PageHero.jsx"},{"name":"PRODUCTS","sourcePath":"ui_kits/website/ProductGrid.jsx"},{"name":"ProductGrid","sourcePath":"ui_kits/website/ProductGrid.jsx"},{"name":"ProductsPreview","sourcePath":"ui_kits/website/ProductsPreview.jsx"},{"name":"Container","sourcePath":"ui_kits/website/Shell.jsx"},{"name":"Section","sourcePath":"ui_kits/website/Shell.jsx"},{"name":"SectionHead","sourcePath":"ui_kits/website/Shell.jsx"},{"name":"MediaSlot","sourcePath":"ui_kits/website/Shell.jsx"},{"name":"SiteFooter","sourcePath":"ui_kits/website/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"ui_kits/website/SiteHeader.jsx"},{"name":"Testimonials","sourcePath":"ui_kits/website/Testimonials.jsx"},{"name":"WhyUs","sourcePath":"ui_kits/website/WhyUs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"1499f05c00cf","components/core/Button.jsx":"49a4414e0e60","components/core/Card.jsx":"ce9fa4aa86ce","components/core/Icon.jsx":"859fa61a8960","components/core/IconButton.jsx":"4678c7ad32d0","components/core/Tag.jsx":"79276cfb3544","components/feedback/Dialog.jsx":"68966c7a0d24","components/feedback/Toast.jsx":"da5b1110e503","components/feedback/Tooltip.jsx":"7f542018b265","components/forms/Checkbox.jsx":"b5c2be78be05","components/forms/Input.jsx":"0580a2622752","components/forms/Radio.jsx":"eabc7e95aa09","components/forms/Select.jsx":"2fda95fb67d8","components/forms/Switch.jsx":"5f4382278a85","components/navigation/Tabs.jsx":"333c456fa189","ui_kits/website/AboutStory.jsx":"289a9a633f59","ui_kits/website/BrandIntro.jsx":"299bdd7a16a2","ui_kits/website/CasesBlock.jsx":"91bb1fec0f7f","ui_kits/website/ContactCTA.jsx":"ee0b3affb56b","ui_kits/website/CoreTwo.jsx":"29915213cd87","ui_kits/website/Credentials.jsx":"16f343cd3250","ui_kits/website/EventDetail.jsx":"6c8fcf147723","ui_kits/website/EventsGrid.jsx":"f11cea996276","ui_kits/website/HomeHero.jsx":"a272c3253e21","ui_kits/website/MissionVision.jsx":"337603493376","ui_kits/website/PageHero.jsx":"7947b6835d31","ui_kits/website/ProductGrid.jsx":"f206d564fa7f","ui_kits/website/ProductsPreview.jsx":"6a3c8c999a8d","ui_kits/website/Shell.jsx":"a67c58f22fd3","ui_kits/website/SiteFooter.jsx":"72ea57a24084","ui_kits/website/SiteHeader.jsx":"ce6cf8b9cf66","ui_kits/website/Testimonials.jsx":"59c5a6575e39","ui_kits/website/WhyUs.jsx":"3f48c34d4572","ui_kits/website/useViewport.jsx":"a9f49558a068"},"inlinedExternals":[],"unexposedExports":[{"name":"cols","sourcePath":"ui_kits/website/useViewport.jsx"},{"name":"useViewport","sourcePath":"ui_kits/website/useViewport.jsx"}]} */

(() => {

const __ds_ns = (window.TSPORTMEDIADesignSystem_968545 = window.TSPORTMEDIADesignSystem_968545 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BADGE_TONES = {
  neutral: {
    background: 'var(--grey-100)',
    color: 'var(--ink-800)',
    border: '1px solid var(--border-hairline)'
  },
  ink: {
    background: 'var(--ink-1000)',
    color: 'var(--white)',
    border: '1px solid var(--ink-1000)'
  },
  accent: {
    background: 'var(--accent)',
    color: 'var(--white)',
    border: '1px solid var(--accent)'
  },
  outline: {
    background: 'transparent',
    color: 'var(--ink-1000)',
    border: '1px solid var(--border-strong)'
  },
  live: {
    background: 'var(--accent)',
    color: 'var(--white)',
    border: '1px solid var(--accent)'
  }
};
function Badge({
  children,
  tone = 'neutral',
  uppercase = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: 'inline-flex',
      alignSelf: 'flex-start',
      width: 'fit-content',
      alignItems: 'center',
      gap: 6,
      height: 22,
      padding: '0 8px',
      font: 'var(--text-eyebrow)',
      fontSize: 'var(--fs-micro)',
      letterSpacing: uppercase ? '0.12em' : '0.02em',
      textTransform: uppercase ? 'uppercase' : 'none',
      borderRadius: 'var(--radius-xs)',
      ...BADGE_TONES[tone],
      ...style
    }
  }), tone === 'live' ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'var(--white)'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  children,
  media,
  eyebrow,
  title,
  description,
  footer,
  variant = 'outline',
  interactive = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const surfaces = {
    outline: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-hairline)'
    },
    plain: {
      background: 'transparent',
      border: '1px solid transparent'
    },
    subtle: {
      background: 'var(--surface-subtle)',
      border: '1px solid transparent'
    },
    inverse: {
      background: 'var(--surface-inverse)',
      border: '1px solid var(--border-inverse)',
      color: 'var(--white)'
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: 'flex',
      flexDirection: 'column',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden',
      transition: 'box-shadow var(--dur-base) var(--ease-standard), border-color var(--dur-base) var(--ease-standard)',
      boxShadow: interactive && hover ? 'var(--shadow-3)' : 'var(--shadow-none)',
      cursor: interactive ? 'pointer' : 'default',
      ...surfaces[variant],
      ...style
    }
  }), media ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--grey-200)'
    }
  }, media) : null, eyebrow || title || description || children || footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      padding: 'var(--space-5)'
    }
  }, eyebrow ? /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: variant === 'inverse' ? 'var(--grey-400)' : 'var(--text-secondary)'
    }
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h4)',
      color: 'inherit'
    }
  }, title) : null, description ? /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: variant === 'inverse' ? 'var(--grey-400)' : 'var(--text-secondary)'
    }
  }, description) : null, children, footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-2)'
    }
  }, footer) : null) : null);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LUCIDE = 'https://unpkg.com/lucide-static@0.428.0/icons/';
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  style,
  ...rest
}) {
  const url = LUCIDE + name + '.svg';
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "img",
    "aria-label": name
  }, rest, {
    style: {
      display: 'inline-block',
      flex: 'none',
      width: size,
      height: size,
      background: color,
      WebkitMaskImage: 'url(' + url + ')',
      maskImage: 'url(' + url + ')',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BTN_SIZES = {
  sm: {
    height: 'var(--control-h-sm)',
    padding: '0 14px',
    fontSize: 'var(--fs-caption)',
    gap: 6,
    icon: 14
  },
  md: {
    height: 'var(--control-h-md)',
    padding: '0 20px',
    fontSize: 'var(--fs-body-sm)',
    gap: 8,
    icon: 16
  },
  lg: {
    height: 'var(--control-h-lg)',
    padding: '0 28px',
    fontSize: 'var(--fs-body)',
    gap: 10,
    icon: 18
  }
};
const BTN_VARIANTS = {
  primary: {
    background: 'var(--ink-1000)',
    color: 'var(--white)',
    border: '1px solid var(--ink-1000)'
  },
  accent: {
    background: 'var(--accent)',
    color: 'var(--white)',
    border: '1px solid var(--accent)'
  },
  secondary: {
    background: 'transparent',
    color: 'var(--ink-1000)',
    border: '1px solid var(--border-strong)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--ink-1000)',
    border: '1px solid transparent'
  },
  metal: {
    background: 'var(--metal-sheen)',
    color: 'var(--ink-1000)',
    border: '1px solid var(--metal-3)'
  },
  inverse: {
    background: 'var(--white)',
    color: 'var(--ink-1000)',
    border: '1px solid var(--white)'
  }
};
const BTN_HOVER = {
  primary: {
    background: 'var(--ink-800)',
    borderColor: 'var(--ink-800)'
  },
  accent: {
    background: 'var(--accent-hover)',
    borderColor: 'var(--accent-hover)'
  },
  secondary: {
    background: 'var(--ink-1000)',
    color: 'var(--white)'
  },
  ghost: {
    background: 'var(--grey-100)'
  },
  metal: {
    filter: 'brightness(1.04)'
  },
  inverse: {
    background: 'var(--grey-200)',
    borderColor: 'var(--grey-200)'
  }
};
function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = BTN_SIZES[size] || BTN_SIZES.md;
  const v = BTN_VARIANTS[variant] || BTN_VARIANTS.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  }, rest, {
    style: {
      display: 'inline-flex',
      alignSelf: fullWidth ? 'stretch' : 'flex-start',
      alignItems: 'center',
      justifyContent: 'center',
      width: fullWidth ? '100%' : 'fit-content',
      height: s.height,
      padding: s.padding,
      gap: s.gap,
      font: 'var(--text-button)',
      fontSize: s.fontSize,
      fontWeight: 'var(--fw-medium)',
      letterSpacing: '0.01em',
      borderRadius: 'var(--radius-control)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.32 : 1,
      transition: 'var(--transition-control), transform var(--dur-instant) var(--ease-standard), filter var(--dur-fast) var(--ease-standard)',
      transform: press && !disabled ? 'scale(.985)' : 'none',
      ...v,
      ...(hover && !disabled ? BTN_HOVER[variant] : null),
      ...style
    }
  }), iconLeft ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: s.icon
  }) : null, children, iconRight ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.icon
  }) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const IB_SIZES = {
  sm: 32,
  md: 40,
  lg: 48
};
function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const box = IB_SIZES[size] || IB_SIZES.md;
  const base = variant === 'solid' ? {
    background: 'var(--ink-1000)',
    color: 'var(--white)',
    border: '1px solid var(--ink-1000)'
  } : variant === 'outline' ? {
    background: 'transparent',
    color: 'var(--ink-1000)',
    border: '1px solid var(--border-default)'
  } : {
    background: 'transparent',
    color: 'var(--ink-1000)',
    border: '1px solid transparent'
  };
  const hov = variant === 'solid' ? {
    background: 'var(--ink-800)'
  } : {
    background: 'var(--grey-100)',
    borderColor: variant === 'outline' ? 'var(--border-strong)' : 'transparent'
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: 'inline-flex',
      alignSelf: 'flex-start',
      flex: 'none',
      alignItems: 'center',
      justifyContent: 'center',
      width: box,
      height: box,
      borderRadius: 'var(--radius-control)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.32 : 1,
      transition: 'var(--transition-control)',
      ...base,
      ...(hover && !disabled ? hov : null),
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'sm' ? 16 : size === 'lg' ? 22 : 18
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  children,
  selected = false,
  onRemove,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: 'inline-flex',
      alignSelf: 'flex-start',
      width: 'fit-content',
      alignItems: 'center',
      gap: 6,
      height: 28,
      padding: '0 10px',
      font: 'var(--text-caption)',
      color: selected ? 'var(--white)' : 'var(--ink-800)',
      background: selected ? 'var(--ink-1000)' : hover ? 'var(--grey-100)' : 'transparent',
      border: '1px solid ' + (selected ? 'var(--ink-1000)' : 'var(--border-default)'),
      borderRadius: 'var(--radius-xs)',
      cursor: 'pointer',
      transition: 'var(--transition-control)',
      ...style
    }
  }), children, onRemove ? /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      display: 'inline-flex',
      opacity: 0.6
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 12
  })) : null);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Dialog({
  open = true,
  title,
  description,
  children,
  footer,
  onClose,
  width = 480,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-5)',
      background: 'var(--overlay-scrim)',
      backdropFilter: 'blur(2px)'
    }
  }, /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      width,
      maxWidth: '100%',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-4)',
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 'var(--space-4)',
      padding: 'var(--space-5) var(--space-5) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)'
    }
  }, title) : null, description ? /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, description) : null), onClose ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "\u5173\u95ED",
    onClick: onClose,
    size: "sm"
  }) : null), children ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-5)'
    }
  }, children) : /*#__PURE__*/React.createElement("div", {
    style: {
      height: 'var(--space-5)'
    }
  }), footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 'var(--space-3)',
      padding: 'var(--space-4) var(--space-5)',
      borderTop: '1px solid var(--border-hairline)'
    }
  }, footer) : null));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TOAST_ICONS = {
  info: 'info',
  success: 'check',
  error: 'triangle-alert'
};
function Toast({
  children,
  tone = 'info',
  onClose,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status"
  }, rest, {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: '12px 14px',
      background: 'var(--surface-inverse)',
      color: 'var(--white)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-3)',
      font: 'var(--text-body-sm)',
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: TOAST_ICONS[tone],
    size: 16,
    color: tone === 'error' ? 'var(--red-500)' : 'var(--white)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, children), onClose ? /*#__PURE__*/React.createElement("span", {
    onClick: onClose,
    style: {
      cursor: 'pointer',
      opacity: 0.6,
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14
  })) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tooltip({
  label,
  children,
  placement = 'top',
  style,
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  const pos = placement === 'bottom' ? {
    top: 'calc(100% + 8px)'
  } : {
    bottom: 'calc(100% + 8px)'
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false)
  }, rest, {
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    }
  }), children, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%) translateY(' + (open ? '0' : placement === 'bottom' ? '-4px' : '4px') + ')',
      ...pos,
      padding: '6px 8px',
      background: 'var(--ink-1000)',
      color: 'var(--white)',
      font: 'var(--text-caption)',
      fontSize: 'var(--fs-micro)',
      whiteSpace: 'nowrap',
      borderRadius: 'var(--radius-xs)',
      opacity: open ? 1 : 0,
      pointerEvents: 'none',
      transition: 'opacity var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)'
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  checked = false,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({}, rest, {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 18,
      height: 18,
      background: checked ? 'var(--ink-1000)' : 'var(--white)',
      border: '1px solid ' + (checked ? 'var(--ink-1000)' : 'var(--border-default)'),
      borderRadius: 'var(--radius-xs)',
      transition: 'var(--transition-control)'
    }
  }, checked ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 12,
    color: "var(--white)"
  }) : null), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  iconLeft,
  size = 'md',
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const h = size === 'sm' ? 'var(--control-h-sm)' : size === 'lg' ? 'var(--control-h-lg)' : 'var(--control-h-md)';
  const borderColor = error ? 'var(--accent)' : focus ? 'var(--ink-1000)' : 'var(--border-default)';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      fontWeight: 'var(--fw-medium)',
      color: 'var(--text-primary)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: h,
      padding: '0 12px',
      background: disabled ? 'var(--grey-100)' : 'var(--white)',
      border: '1px solid ' + borderColor,
      borderRadius: 'var(--radius-control)',
      transition: 'var(--transition-control)'
    }
  }, iconLeft ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: 16,
    color: "var(--grey-500)"
  }) : null, /*#__PURE__*/React.createElement("input", _extends({
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest, {
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'var(--text-body-sm)',
      color: 'var(--text-primary)'
    }
  }))), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--accent)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Radio({
  label,
  checked = false,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({}, rest, {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(true),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 18,
      height: 18,
      borderRadius: '50%',
      background: 'var(--white)',
      border: '1px solid ' + (checked ? 'var(--ink-1000)' : 'var(--border-default)'),
      transition: 'var(--transition-control)'
    }
  }, checked ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: 'var(--ink-1000)'
    }
  }) : null), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  options = [],
  hint,
  size = 'md',
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const h = size === 'sm' ? 'var(--control-h-sm)' : size === 'lg' ? 'var(--control-h-lg)' : 'var(--control-h-md)';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      fontWeight: 'var(--fw-medium)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      height: h,
      background: disabled ? 'var(--grey-100)' : 'var(--white)',
      border: '1px solid ' + (focus ? 'var(--ink-1000)' : 'var(--border-default)'),
      borderRadius: 'var(--radius-control)',
      transition: 'var(--transition-control)'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest, {
    style: {
      appearance: 'none',
      width: '100%',
      height: '100%',
      padding: '0 36px 0 12px',
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'var(--text-body-sm)',
      color: 'var(--text-primary)',
      cursor: disabled ? 'not-allowed' : 'pointer'
    }
  }), options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 16,
    color: "var(--grey-500)",
    style: {
      position: 'absolute',
      right: 12,
      pointerEvents: 'none'
    }
  })), hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  label,
  checked = false,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({}, rest, {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      position: 'relative',
      width: 40,
      height: 22,
      borderRadius: 'var(--radius-pill)',
      background: checked ? 'var(--ink-1000)' : 'var(--grey-300)',
      transition: 'background-color var(--dur-fast) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: checked ? 21 : 3,
      width: 16,
      height: 16,
      borderRadius: '50%',
      background: 'var(--white)',
      boxShadow: 'var(--shadow-1)',
      transition: 'left var(--dur-fast) var(--ease-standard)'
    }
  })), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tabs({
  items = [],
  value,
  onChange,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(null);
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist"
  }, rest, {
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      borderBottom: '1px solid var(--border-hairline)',
      ...style
    }
  }), items.map(it => {
    const active = it.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      role: "tab",
      "aria-selected": active,
      onClick: () => onChange && onChange(it.value),
      onMouseEnter: () => setHover(it.value),
      onMouseLeave: () => setHover(null),
      style: {
        position: 'relative',
        padding: '0 0 14px',
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        font: 'var(--text-body-sm)',
        fontWeight: active ? 'var(--fw-medium)' : 'var(--fw-regular)',
        color: active ? 'var(--text-primary)' : hover === it.value ? 'var(--ink-700)' : 'var(--text-secondary)',
        transition: 'var(--transition-control)'
      }
    }, it.label, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -1,
        height: 2,
        background: active ? 'var(--ink-1000)' : 'transparent',
        transition: 'background-color var(--dur-fast) var(--ease-standard)'
      }
    }));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/useViewport.jsx
try { (() => {
function useViewport() {
  const get = () => typeof window === 'undefined' ? 1280 : window.innerWidth;
  const [w, setW] = React.useState(get);
  React.useEffect(() => {
    const on = () => setW(get());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return {
    width: w,
    mobile: w < 760,
    tablet: w >= 760 && w < 1060
  };
}
function cols(mobile, tablet, desktop) {
  return mobile ? '1fr' : tablet;
}
Object.assign(__ds_scope, { useViewport, cols });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/useViewport.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactCTA.jsx
try { (() => {
function ContactCTA() {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-inverse)',
      color: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: mobile ? '56px 20px' : '80px var(--gutter)',
      display: 'flex',
      flexDirection: mobile ? 'column' : 'row',
      alignItems: mobile ? 'flex-start' : 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: mobile ? 'var(--text-h2)' : 'var(--text-h1)'
    }
  }, "\u6BD4\u8D5B\u53EA\u6709 90 \u5206\u949F\uFF0C", /*#__PURE__*/React.createElement("br", null), "\u4F46\u54C1\u724C\u7684\u8BB0\u5FC6\u53EF\u4EE5\u66F4\u957F\u3002"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--grey-400)',
      maxWidth: 520
    }
  }, "\u628A\u4F60\u7684\u54C1\u724C\u653E\u8FDB\u7403\u8FF7\u771F\u6B63\u5728\u770B\u7684\u5730\u65B9\u3002\u544A\u8BC9\u6211\u4EEC\u76EE\u6807\u4E0E\u9884\u7B97\uFF0C\u6211\u4EEC\u6765\u5339\u914D\u8D44\u6E90\u3002")), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "accent",
    size: "lg",
    iconRight: "arrow-right",
    fullWidth: mobile,
    onClick: () => {
      location.href = '#contact';
    }
  }, "\u8054\u7CFB\u6211\u4EEC")));
}
Object.assign(__ds_scope, { ContactCTA });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactCTA.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeHero.jsx
try { (() => {
function HomeHero() {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-inverse)',
      color: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: mobile ? '56px 20px 64px' : 'var(--space-10) var(--gutter)',
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : '1.05fr .95fr',
      gap: mobile ? 40 : 'var(--space-9)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "live",
    uppercase: false
  }, "\u4F53\u80B2\u5A92\u4F53 \xB7 \u8D5B\u4E8B\u5408\u4F5C"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: mobile ? 'var(--text-display-2)' : 'var(--text-display-1)',
      fontSize: mobile ? 40 : undefined,
      letterSpacing: 'var(--ls-display)'
    }
  }, "\u8BA9\u4F53\u80B2\uFF0C", /*#__PURE__*/React.createElement("br", null), "\u88AB\u770B\u89C1\u3002"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--grey-400)',
      maxWidth: 480
    }
  }, "TPower Media \u662F\u4E00\u5BB6\u4F53\u80B2\u5A92\u4F53\u516C\u53F8\uFF0C\u4E13\u6CE8\u4F53\u80B2\u5185\u5BB9\u4EA7\u54C1\u4E0E\u8D5B\u4E8B\u5408\u4F5C\u2014\u2014\u8BA9\u7403\u8FF7\u770B\u61C2\u6BCF\u4E00\u573A\u6BD4\u8D5B\uFF0C\u8BA9\u54C1\u724C\u88AB\u771F\u6B63\u7684\u7403\u8FF7\u770B\u89C1\u3002"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: mobile ? 'column' : 'row',
      gap: 'var(--space-3)',
      marginTop: 'var(--space-2)',
      alignSelf: 'stretch'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "inverse",
    size: "lg",
    iconRight: "arrow-right",
    fullWidth: mobile,
    onClick: () => {
      location.href = 'products.html';
    }
  }, "\u4F53\u80B2\u5A92\u4F53\u4EA7\u54C1"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    size: "lg",
    fullWidth: mobile,
    style: {
      color: 'var(--white)',
      borderColor: 'var(--border-inverse)'
    },
    onClick: () => {
      location.href = 'events.html';
    }
  }, "\u8D5B\u4E8B\u5408\u4F5C"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: mobile ? '4 / 3' : '5 / 4',
      background: 'var(--ink-900)',
      border: '1px solid var(--border-inverse)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: 'var(--text-caption)',
      color: 'var(--grey-500)'
    }
  }, "\u4E3B\u89C6\u89C9\u56FE\u4F4D \xB7 \u5F85\u63D0\u4F9B\u8D5B\u4E8B\u73B0\u573A\u56FE"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 120,
      background: 'var(--protect-bottom)',
      pointerEvents: 'none'
    }
  }))));
}
Object.assign(__ds_scope, { HomeHero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeHero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/PageHero.jsx
try { (() => {
function PageHero({
  eyebrow,
  title,
  lead,
  media = true,
  mediaLabel = '主视觉图位'
}) {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-inverse)',
      color: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: mobile ? '48px 20px 56px' : '96px var(--gutter)',
      display: 'grid',
      gridTemplateColumns: mobile || !media ? '1fr' : '1fr .8fr',
      gap: mobile ? 32 : 'var(--space-9)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, eyebrow ? /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--grey-500)'
    }
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: mobile ? 'var(--text-h1)' : 'var(--text-display-2)',
      letterSpacing: 'var(--ls-display)'
    }
  }, title), lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--grey-400)',
      maxWidth: 540
    }
  }, lead) : null), media ? /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4 / 3',
      background: 'var(--ink-900)',
      border: '1px solid var(--border-inverse)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: 'var(--text-caption)',
      color: 'var(--grey-500)'
    }
  }, mediaLabel) : null));
}
Object.assign(__ds_scope, { PageHero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/PageHero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProductGrid.jsx
try { (() => {
const PRODUCTS = [{
  icon: 'users',
  img: 'assets/img/prod-community.webp',
  title: '体育社区',
  slot: '足球看台球迷图（社区）',
  desc: '发现体育内容、热门话题与球迷观点'
}, {
  icon: 'radio',
  img: 'assets/img/prod-live.webp',
  title: '体育直播',
  slot: '足球比赛现场图（直播）',
  desc: '快速查看平台所提供的体育赛事直播入口与赛事列表'
}, {
  icon: 'chart-column',
  img: 'assets/img/prod-analysis.webp',
  title: '赛事分析',
  slot: '篮球战术／数据图（分析）',
  desc: '通过赛前内容、专家观点与比赛观察，帮助用户快速了解赛事背景、球队状态及重点看点'
}, {
  icon: 'timer',
  img: 'assets/img/prod-scores.webp',
  title: '即时比分',
  slot: '篮球比赛瞬间图（比分）',
  desc: '提供赛事时间、即时比分、比赛进度、赛果、积分榜与淘汰赛资讯'
}, {
  icon: 'share-2',
  img: 'assets/img/prod-social.webp',
  title: '社交媒体',
  slot: '跑车赛道图（社媒短视频）',
  desc: '体育先锋通过 Facebook 等社交媒体平台发布体育新闻、热门话题、图片、影片及球迷互动内容'
}, {
  icon: 'book-open',
  img: 'assets/img/prod-magazine.webp',
  title: '电子刊物',
  slot: '跑车特写图（刊物封面）',
  desc: '围绕体育赛事推出数字专题刊物'
}];
function ProductGrid({
  compact = false
}) {
  const {
    mobile,
    tablet
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : tablet ? '1fr 1fr' : 'repeat(3,1fr)',
      gap: 'var(--gutter)'
    }
  }, PRODUCTS.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.title,
    style: {
      background: 'var(--white)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '16 / 9',
      background: 'var(--grey-200)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: p.img,
    alt: p.title,
    width: 1200,
    height: 675,
    loading: "lazy",
    style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: p.icon,
    size: 22
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h4)',
      fontWeight: 'var(--fw-bold)'
    }
  }, p.title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, p.desc)))));
}
Object.assign(__ds_scope, { PRODUCTS, ProductGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProductGrid.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Shell.jsx
try { (() => {
function Container({
  children,
  style,
  narrow = false
}) {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: narrow ? 'var(--container-narrow)' : 'var(--container-max)',
      margin: '0 auto',
      padding: mobile ? '0 20px' : '0 var(--gutter)',
      ...style
    }
  }, children);
}
function Section({
  children,
  tone = 'page',
  compact = false,
  style
}) {
  const {
    mobile
  } = __ds_scope.useViewport();
  const bg = tone === 'subtle' ? 'var(--surface-subtle)' : tone === 'inverse' ? 'var(--surface-inverse)' : 'var(--surface-page)';
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: bg,
      color: tone === 'inverse' ? 'var(--white)' : 'var(--text-primary)',
      padding: (mobile ? compact ? 56 : 72 : compact ? 80 : 120) + 'px 0',
      ...style
    }
  }, /*#__PURE__*/React.createElement(Container, null, children));
}
function SectionHead({
  eyebrow,
  title,
  lead,
  align = 'left',
  tone = 'page',
  style
}) {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      marginBottom: mobile ? 32 : 'var(--space-7)',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align === 'center' ? 'center' : 'left',
      ...style
    }
  }, eyebrow ? /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: tone === 'inverse' ? 'var(--grey-500)' : 'var(--text-secondary)'
    }
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h2", {
    style: {
      font: mobile ? 'var(--text-h2)' : 'var(--text-h1)',
      maxWidth: 680
    }
  }, title) : null, lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: tone === 'inverse' ? 'var(--grey-400)' : 'var(--text-secondary)',
      maxWidth: 620
    }
  }, lead) : null);
}
function MediaSlot({
  label = '图片位',
  ratio = '16 / 10',
  tone = 'light',
  src,
  slotKey,
  style
}) {
  const page = (location.pathname.split('/').pop() || 'index').replace('.html', '');
  const uid = React.useId().replace(/:/g, '');
  const slotId = 'ms-' + page + '-' + label + '-' + (slotKey || uid);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      background: tone === 'dark' ? 'var(--ink-900)' : 'var(--grey-200)',
      border: tone === 'dark' ? '1px solid var(--border-inverse)' : 'none',
      position: 'relative',
      ...style
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: label,
    width: 1200,
    height: 675,
    loading: "lazy",
    style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' }
  }) : null);
}
Object.assign(__ds_scope, { Container, Section, SectionHead, MediaSlot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutStory.jsx
try { (() => {
function AboutStory() {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(__ds_scope.Section, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: mobile ? 28 : 37,
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, "STORY \xB7 \u6211\u4EEC\u662F\u8C01"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: mobile ? 'var(--text-h2)' : 'var(--text-h1)',
      fontWeight: 800
    }
  }, "关于 TPOWER MEDIA")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      fontSize: 24,
      fontWeight: 700
    }
  }, "TPower Media 是一家以体育媒体产品与体育赛事合作为核心的体育媒体公司。"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-secondary)'
    }
  }, "我们通过体育媒体产品连接线上体育受众，并通过赛事、队伍及体育项目合作走进真实体育现场，让数字内容与体育体验相互连接。旗下 T-Sport 体育先锋覆盖体育社区、体育直播、赛事分析、即时比分、体育社交媒体与体育电子刊物，构成 TPower Media 连接体育内容与体育受众的重要媒体基础。在体育现场，TPower Media 通过赛事赞助、队伍合作与内容传播参与不同体育项目，并将现场内容延伸至更广泛的数字受众。"))));
}
Object.assign(__ds_scope, { AboutStory });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutStory.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/BrandIntro.jsx
try { (() => {
const KEYS = [['01', '专业', '懂体育，也懂传播'], ['02', '可靠', '从赛事到落地，全程可控'], ['03', '年轻', '用年轻人的语言讲体育']];
function BrandIntro() {
  const { mobile } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(__ds_scope.Section, { compact: true },
    /*#__PURE__*/React.createElement("div", { style: { display: 'flex', flexDirection: mobile ? 'column' : 'row', gap: mobile ? 40 : 'var(--space-9)', alignItems: 'flex-start' } },
      /*#__PURE__*/React.createElement("p", { style: { font: mobile ? 'var(--text-h3)' : 'var(--text-h2)', fontWeight: 'var(--fw-medium)', lineHeight: 1.5, flex: '1.15 1 0' } }, "\u6211\u4EEC\u540C\u65F6\u62E5\u6709\u5A92\u4F53\u8D44\u6E90\u4E0E\u8D5B\u4E8B\u8D44\u6E90\u3002\u66DD\u5149\u4E0D\u662F\u4E70\u6D41\u91CF\uFF0C\u800C\u662F\u8BA9\u54C1\u724C\u8FDB\u5165\u771F\u5B9E\u7684\u4F53\u80B2\u573A\u666F\u3002"),
      /*#__PURE__*/React.createElement("div", { style: { display: 'flex', flexDirection: 'column', flex: '1 1 0', width: '100%', maxWidth: mobile ? 'none' : 420 } },
        KEYS.map(([n, k, d], i) => /*#__PURE__*/React.createElement("div", {
          key: k, className: "bi-row",
          style: { display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 'var(--space-4)', rowGap: 4, padding: '20px 0', borderTop: '1px solid var(--border-hairline)', borderBottom: i === KEYS.length - 1 ? '1px solid var(--border-hairline)' : 'none' } },
          /*#__PURE__*/React.createElement("span", { className: "bi-num", style: { font: 'var(--text-caption)', fontWeight: 'var(--fw-medium)', color: 'var(--accent)', letterSpacing: '.06em', paddingTop: 4 } }, n),
          /*#__PURE__*/React.createElement("span", { style: { font: 'var(--text-h4)', fontWeight: 'var(--fw-bold)' } }, k),
          /*#__PURE__*/React.createElement("span", null),
          /*#__PURE__*/React.createElement("span", { style: { font: 'var(--text-body-sm)', color: 'var(--text-secondary)' } }, d)))))); 
}
Object.assign(__ds_scope, { BrandIntro });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/BrandIntro.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CasesBlock.jsx
try { (() => {
const CASES = [['赛事赞助', '联赛官方合作伙伴', '品牌进入赛事命名、场边广告与官方内容体系。'], ['队伍合作', '球队年度赞助', '队服、训练基地与球员内容的长期品牌绑定。'], ['现场展示', '赛事现场品牌区', '互动展台与观赛体验区，把品牌放进球迷的当天。']];
function CasesBlock() {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(__ds_scope.Section, null, /*#__PURE__*/React.createElement(__ds_scope.SectionHead, {
    eyebrow: "CASE \xB7 \u6848\u4F8B",
    title: "\u8BA9\u54C1\u724C\u8FDB\u5165\u771F\u5B9E\u4F53\u80B2\u573A\u666F",
    lead: "\u901A\u8FC7\u8D5B\u4E8B\u8D5E\u52A9\u3001\u961F\u4F0D\u5408\u4F5C\u4E0E\u73B0\u573A\u54C1\u724C\u5C55\u793A\uFF0C\u54C1\u724C\u4E0D\u518D\u662F\u4E00\u4E2A\u5E7F\u544A\u4F4D\uFF0C\u800C\u662F\u8D5B\u4E8B\u7684\u4E00\u90E8\u5206\u3002"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)',
      gap: 'var(--gutter)'
    }
  }, CASES.map(([tag, title, desc]) => /*#__PURE__*/React.createElement("div", {
    key: title,
    style: {
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden',
      background: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.MediaSlot, {
    label: "\u6848\u4F8B\u56FE\u4F4D",
    slotKey: "v3-" + title
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "neutral",
    uppercase: false
  }, tag), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h4)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, desc))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    iconRight: "arrow-right",
    onClick: () => {
      location.href = 'events.html';
    }
  }, "\u67E5\u770B\u8D5B\u4E8B\u5408\u4F5C")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)',
      marginTop: 'var(--space-4)'
    }
  }, "* \u6848\u4F8B\u4E3A\u7ED3\u6784\u793A\u610F\uFF0C\u5F85\u8865\u5145\u771F\u5B9E\u9879\u76EE\u4E0E\u56FE\u7247\u3002"));
}
Object.assign(__ds_scope, { CasesBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CasesBlock.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CoreTwo.jsx
try { (() => {
const CORE = [{
  icon: 'monitor-play',
  title: '体育媒体产品',
  img: 'assets/img/core-products.webp',
  desc: '连接体育内容与线上体育受众。',
  href: 'products.html',
  cta: '查看产品'
}, {
  icon: 'handshake',
  title: '体育与赛事合作',
  img: 'assets/img/core-events.jpg',
  desc: '连接品牌与真实体育现场。',
  href: 'events.html',
  cta: '查看赛事'
}];
function CoreTwo() {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(__ds_scope.Section, {
    tone: "subtle"
  }, /*#__PURE__*/React.createElement(__ds_scope.SectionHead, {
    eyebrow: "CORE \xB7 \u6838\u5FC3\u677F\u5757",
    title: "\u4E24\u6761\u4E1A\u52A1\u7EBF\uFF0C\u4E00\u5957\u4F53\u80B2\u8D44\u6E90"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : '1fr 1fr',
      gap: 'var(--gutter)'
    }
  }, CORE.map(c => /*#__PURE__*/React.createElement("a", {
    key: c.title,
    href: c.href,
    style: {
      borderBottom: 'none',
      display: 'block',
      background: 'var(--white)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.MediaSlot, {
    label: c.title,
    ratio: "16 / 9",
    src: c.img
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: mobile ? 24 : 'var(--space-6)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: c.icon,
    size: 24
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)'
    }
  }, c.title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, c.desc), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      font: 'var(--text-body-sm)',
      fontWeight: 'var(--fw-medium)',
      marginTop: 'var(--space-2)'
    }
  }, c.cta, " ", /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 14
  })))))));
}
Object.assign(__ds_scope, { CoreTwo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CoreTwo.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Credentials.jsx
try { (() => {
const STEPS = [['01', '需求沟通', '了解你的品牌目标与预算范围'], ['02', '方案匹配', '匹配合适的赛事、媒体与内容资源'], ['03', '执行落地', '内容制作、赛事对接、渠道投放同步推进'], ['04', '成效回报', '提供曝光与传播数据，复盘下一步合作']];
const STATS = [['__ 场', '已合作体育赛事'], ['__ 项', '覆盖运动项目'], ['__ 万', '累计触达体育人群'], ['__ 个', '服务品牌客户']];
function Credentials() {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(__ds_scope.Section, {
    tone: "subtle"
  }, /*#__PURE__*/React.createElement(__ds_scope.SectionHead, {
    eyebrow: "PROCESS \xB7 \u5408\u4F5C\u6D41\u7A0B",
    title: "\u56DB\u6B65\uFF0C\u628A\u8D44\u6E90\u53D8\u6210\u7ED3\u679C"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : 'repeat(4,1fr)',
      gap: mobile ? 24 : 'var(--gutter)'
    }
  }, STEPS.map(([n, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      paddingTop: 'var(--space-4)',
      borderTop: '2px solid var(--border-strong)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)'
    }
  }, n), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h4)'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, d)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: mobile ? 48 : 'var(--space-9)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SectionHead, {
    eyebrow: "CREDENTIALS \xB7 \u8D44\u8D28\u4E0E\u6210\u7EE9",
    title: "\u6570\u5B57\u5F85\u8865\u5145",
    lead: "\u4EE5\u4E0B\u4E3A\u4EAE\u70B9\u5C55\u793A\u7ED3\u6784\uFF0C\u8BF7\u63D0\u4F9B\u771F\u5B9E\u6570\u636E\u540E\u4E0A\u7EBF\u3002"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr 1fr' : 'repeat(4,1fr)',
      gap: 'var(--gutter)'
    }
  }, STATS.map(([v, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: 'var(--white)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-h1)',
      color: 'var(--grey-400)'
    }
  }, v), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)'
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-4)',
      marginTop: 'var(--space-6)'
    }
  }, [1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: mobile ? 'calc(50% - 8px)' : 180,
      height: 72,
      border: '1px dashed var(--border-default)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: 'var(--text-caption)',
      color: 'var(--grey-500)'
    }
  }, "\u5408\u4F5C\u65B9 / \u8BA4\u8BC1\u6807\u5FD7\u4F4D")))));
}
Object.assign(__ds_scope, { Credentials });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Credentials.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/EventDetail.jsx
try { (() => {
const PILLARS = [{
  icon: 'megaphone',
  title: '赛事赞助',
  desc: '赛事命名、场边广告与官方权益包，品牌进入赛事本身。'
}, {
  icon: 'shirt',
  title: '队伍合作',
  desc: '球队与球员的长期绑定，队服、训练与个人内容同步露出。'
}, {
  icon: 'tent',
  title: '现场品牌展示',
  desc: '观赛动线上的互动展台与体验区，把品牌放进球迷的当天。'
}];
function EventDetail() {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(__ds_scope.Section, {
    compact: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : '1fr .9fr',
      gap: mobile ? 32 : 'var(--space-9)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: mobile ? 'var(--text-h2)' : 'var(--text-h1)'
    }
  }, "\u57CE\u5E02\u8DB3\u7403\u8054\u8D5B"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-secondary)'
    }
  }, "\u8986\u76D6\u6574\u4E2A\u8D5B\u5B63\u7684\u57CE\u5E02\u7EA7\u8DB3\u7403\u8054\u8D5B\uFF0C\u6211\u4EEC\u627F\u62C5\u8D5B\u4E8B\u76F4\u64AD\u3001\u5185\u5BB9\u51FA\u54C1\u4E0E\u54C1\u724C\u5408\u4F5C\u5BF9\u63A5\u3002\u54C1\u724C\u53EF\u4EE5\u5728\u8D5B\u4E8B\u3001\u7403\u961F\u4E0E\u73B0\u573A\u4E09\u4E2A\u5C42\u9762\u8FDB\u5165\uFF0C\u5F62\u6210\u4ECE\u9732\u51FA\u5230\u5185\u5BB9\u518D\u5230\u8BB0\u5FC6\u7684\u5B8C\u6574\u94FE\u8DEF\u3002"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      marginTop: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "accent",
    iconRight: "arrow-right",
    onClick: () => {
      location.href = '#contact';
    }
  }, "\u54A8\u8BE2\u5408\u4F5C"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    onClick: () => {
      location.href = 'events.html';
    }
  }, "\u8FD4\u56DE\u5217\u8868"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      padding: 'var(--space-5)'
    }
  }, [['calendar', '赛期', '每年 3 月 – 11 月'], ['map-pin', '城市', '待补充'], ['users', '现场观众', '__ 人 / 场'], ['link', '官方网站', 'www.example-league.com']].map(([i, k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: '8px 0',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: i,
    size: 16,
    color: "var(--grey-500)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)',
      width: 72
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)'
    }
  }, v)))))), /*#__PURE__*/React.createElement(__ds_scope.Section, {
    tone: "subtle"
  }, /*#__PURE__*/React.createElement(__ds_scope.SectionHead, {
    eyebrow: "PILLARS \xB7 \u4E09\u5927\u6838\u5FC3\u677F\u5757",
    title: "\u54C1\u724C\u53EF\u4EE5\u8FD9\u6837\u8FDB\u5165"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)',
      gap: 'var(--gutter)'
    }
  }, PILLARS.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.title,
    style: {
      background: 'var(--white)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.MediaSlot, {
    label: "\u677F\u5757\u56FE\u4F4D"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: p.icon,
    size: 22
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h4)',
      fontWeight: 'var(--fw-bold)'
    }
  }, p.title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, p.desc)))))));
}
Object.assign(__ds_scope, { EventDetail });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/EventDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/EventsGrid.jsx
try { (() => {
const EVENTS = [{
  slug: 'madbest',
  img: 'assets/img/event-madbest.webp',
  yt: 'P0KeHta7J10',
  detail: [['项目概览', '支持本地羽球赛事，并通过现场参与与记录赛事的竞技精神与社区活力。'], ['合作重点', '结合赛事现场、品牌展示与内容传播，让品牌自然进入本地羽球场景。'], ['内容呈现', '展示赛事影片、现场照片、宣传海报与活动重点，形成完整的项目记录。']],
  tag: '羽球赛事合作',
  title: 'MADBEST 羽球赛 2024',
  desc: '通过赛事赞助、现场品牌展示与内容传播，连接本地羽球爱好者。',
  url: 'https://youtu.be/P0KeHta7J10'
}, {
  slug: 'racing-underdog',
  img: 'assets/img/event-racing.webp',
  yt: 'aWPMnh7UYLI',
  detail: [['项目概览', '通过车队合作参与卡丁车运动与赛车文化，呈现速度感与竞技氛围。'], ['合作重点', '结合车队视觉、赛车环境与现场内容，建立更具动感的体育品牌形象。'], ['内容呈现', '通过影片与现场画面记录车队、比赛环境及项目合作内容。']],
  tag: '卡丁车队合作',
  title: 'Racing Underdog 卡丁车队',
  desc: 'TPower Media 与 Racing Underdog 卡丁车队合作，将媒体品牌带入速度、竞技与年轻文化，并通过车队形象、赛事现场及影片内容，延伸体育内容的表现形式。',
  url: 'https://youtu.be/aWPMnh7UYLI'
}, {
  slug: 'wsn-tarung',
  img: 'assets/img/event-wsn.webp',
  yt: 'Ij3bV1VqNdM',
  detail: [['项目概览', '参与拳击赛事现场，连接力量感、竞技精神与现场娱乐体验。'], ['合作重点', '结合赛事环境、品牌展示与活动记录，创造更鲜明的体育现场记忆。'], ['内容呈现', '通过赛事影片、现场照片与宣传内容，呈现拳击赛事的节奏与能量。']],
  tag: '拳击赛事合作',
  title: 'WSN Tarung Arena Championship',
  desc: 'TPower Media 参与 WSN Tarung Arena Championship，通过赛事合作、现场品牌展示与内容记录，将拳击运动的竞技能量转化为可持续传播的体育媒体内容。',
  url: 'https://youtu.be/Ij3bV1VqNdM'
}];
function EventsGrid({ more = false } = {}) {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(__ds_scope.Section, {
    compact: true
  }, /*#__PURE__*/React.createElement(__ds_scope.SectionHead, {
    eyebrow: "EVENTS \xB7 \u8D5B\u4E8B\u5408\u4F5C",
    title: "体育赛事合作",
    lead: "TPower Media 通过赛事赞助、队伍合作与体育项目合作，将媒体影响力延伸至真实竞技场景。我们连接赛事、队伍与品牌资源，并结合现场展示、内容制作及媒体传播，让体育合作不只发生在比赛现场，也能延伸至更广泛的数字受众。"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)',
      gap: 'var(--gutter)'
    }
  }, EVENTS.map(e => /*#__PURE__*/React.createElement("div", {
    key: e.title,
    onClick: () => { location.href = 'event-detail.html?e=' + e.slug; },
    className: "evt-card",
    style: {
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--white)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.MediaSlot, {
    label: e.title,
    src: e.img
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "neutral",
    uppercase: false,
    style: { fontSize: 'var(--fs-body-sm)', height: 26 }
  }, e.tag), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)',
      fontWeight: 'var(--fw-bold)'
    }
  }, e.title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)',
      flex: 1
    }
  }, e.desc), /*#__PURE__*/React.createElement("a", {
    href: e.url,
    target: "_blank",
    rel: "noreferrer",
    onClick: ev => { ev.stopPropagation(); },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)',
      borderTop: '1px solid var(--border-hairline)',
      borderBottom: 'none',
      paddingTop: 'var(--space-4)',
      wordBreak: 'break-all'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "youtube",
    size: 13
  }), e.url)))), more ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    size: "lg",
    iconRight: "arrow-right",
    fullWidth: mobile,
    onClick: () => { location.href = 'events.html'; }
  }, "了解更多赛事")) : null));
}
Object.assign(__ds_scope, { EVENTS, EventsGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/EventsGrid.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/MissionVision.jsx
try { (() => {
const VALUES = [['专业 Professional', '我们对每一场赛事、每一条内容都保持专业标准。'], ['共赢 Partnership', '赛事、品牌与观众，三方都要有收获。'], ['热爱 Passion', '我们先是球迷，再是媒体人。']];
function MissionVision() {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(__ds_scope.Section, {
    tone: "inverse"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : '1fr 1fr',
      gap: mobile ? 32 : 'var(--space-8)',
      paddingBottom: mobile ? 40 : 'var(--space-8)'
    }
  }, [['MISSION · 使命', '让每一份体育资源，被更多人看见，也被更好地使用。'], ['VISION · 愿景', '成为最懂体育、也最懂品牌的体育媒体伙伴。']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--grey-500)'
    }
  }, k), /*#__PURE__*/React.createElement("p", {
    style: {
      font: mobile ? 'var(--text-h3)' : 'var(--text-h2)',
      fontWeight: 'var(--fw-medium)',
      lineHeight: 1.45
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 2,
      background: 'var(--metal-hairline)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)',
      gap: mobile ? 24 : 'var(--gutter)',
      paddingTop: mobile ? 40 : 'var(--space-8)'
    }
  }, VALUES.map(([t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h4)'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--grey-400)'
    }
  }, d)))));
}
Object.assign(__ds_scope, { MissionVision });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/MissionVision.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProductsPreview.jsx
try { (() => {
function ProductsPreview() {
  return /*#__PURE__*/React.createElement(__ds_scope.Section, null, /*#__PURE__*/React.createElement(__ds_scope.SectionHead, {
    eyebrow: "PRODUCT \xB7 \u4F53\u80B2\u5A92\u4F53\u4EA7\u54C1",
    title: "六大产品，满足你全方位的需求",
    lead: "\u4ECE\u770B\u6BD4\u8D5B\u5230\u804A\u6BD4\u8D5B\uFF0C\u6211\u4EEC\u628A\u4F53\u80B2\u5185\u5BB9\u505A\u6210\u53EF\u6301\u7EED\u7ECF\u8425\u7684\u4EA7\u54C1\u3002"
  }), /*#__PURE__*/React.createElement(__ds_scope.ProductGrid, {
    compact: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    iconRight: "arrow-right",
    onClick: () => {
      location.href = 'products.html';
    }
  }, "\u4E86\u89E3\u5168\u90E8\u4EA7\u54C1")));
}
Object.assign(__ds_scope, { ProductsPreview });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProductsPreview.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteFooter.jsx
try { (() => {
const PAGES = [['首页', 'index.html'], ['关于我们', 'about.html'], ['体育媒体产品', 'products.html'], ['体育赛事合作', 'events.html']];
const SOCIAL = [['instagram', 'Instagram', 'https://www.instagram.com/tpowermedia99/'], ['facebook', 'Facebook', 'https://www.facebook.com/profile.php?id=61592831510841'], ['youtube', 'YouTube', 'https://www.youtube.com/channel/UCP7bpfMnVLQ5O1k8HlRAVgQ']];
function SiteFooter({ title, lead } = {}) {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement("footer", {
    id: "contact",
    style: {
      background: 'var(--surface-inverse)',
      color: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: mobile ? '56px 20px 24px' : 'var(--space-9) var(--gutter) var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: mobile ? 'column' : 'row',
      alignItems: mobile ? 'flex-start' : 'flex-end',
      justifyContent: 'space-between',
      gap: 'var(--space-6)',
      paddingBottom: mobile ? 40 : 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--grey-500)'
    }
  }, "LET'S TALK"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: mobile ? 'var(--text-h2)' : 'var(--text-h1)',
      maxWidth: 640
    }
  }, title || "\u8BA9\u4F53\u80B2\uFF0C\u88AB\u770B\u89C1\u3002"), lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--grey-400)',
      maxWidth: 560
    }
  }, lead) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "accent",
    size: "lg",
    iconRight: "arrow-right",
    onClick: () => {
      window.open('https://m.me/61592831510841', '_blank');
    }
  }, "\u5F00\u59CB\u5408\u4F5C"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    size: "lg",
    style: {
      color: 'var(--white)',
      borderColor: 'var(--border-inverse)'
    },
    onClick: () => {
      location.href = 'events.html';
    }
  }, "赛事合作"))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 2,
      background: 'var(--metal-hairline)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr 1fr' : '1.5fr 1fr 1fr 1.2fr',
      gap: mobile ? 32 : 'var(--space-7)',
      padding: (mobile ? 40 : 56) + 'px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      gridColumn: mobile ? 'span 2' : 'auto'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/logo-media-light.webp",
    alt: "TPower Media",
    width: 900,
    height: 390,
    loading: "lazy",
    style: {
      height: 42,
      width: 'auto',
      alignSelf: 'flex-start'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--grey-500)',
      maxWidth: 260
    }
  }, "TPower Media \xB7 \u4F53\u80B2\u5185\u5BB9\u4EA7\u54C1\u4E0E\u8D5B\u4E8B\u5408\u4F5C")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--grey-500)'
    }
  }, "\u9875\u9762"), PAGES.map(([l, h]) => /*#__PURE__*/React.createElement("a", {
    key: h,
    href: h,
    style: {
      borderBottom: 'none',
      font: 'var(--text-body-sm)',
      color: 'var(--grey-300)'
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--grey-500)'
    }
  }, "\u793E\u4EA4\u5A92\u4F53"), SOCIAL.map(([i, l, href]) => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: href,
    target: "_blank",
    rel: "noreferrer",
    className: "footer-social",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      font: 'var(--text-body-sm)',
      color: 'var(--grey-300)',
      borderBottom: 'none',
      width: 'fit-content'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: i,
    size: 14,
    color: "var(--grey-500)"
  }), l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      gridColumn: mobile ? 'span 2' : 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--grey-500)'
    }
  }, "\u8054\u7EDC\u65B9\u5F0F"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      font: 'var(--text-body-sm)',
      color: 'var(--grey-300)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "mail",
    size: 14,
    color: "var(--grey-500)"
  }), "tpowermedia99@gmail.com"))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-inverse)',
      paddingTop: 'var(--space-4)',
      display: 'flex',
      flexDirection: mobile ? 'column' : 'row',
      gap: 8,
      justifyContent: 'space-between',
      font: 'var(--text-caption)',
      color: 'var(--grey-500)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "© TPower Media 版权所有"), /*#__PURE__*/React.createElement("span", null, "\u9690\u79C1\u653F\u7B56 \xB7 \u670D\u52A1\u6761\u6B3E"))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteHeader.jsx
try { (() => {
const NAV = [{
  id: 'home',
  label: '首页',
  href: 'index.html'
}, {
  id: 'about',
  label: '关于我们',
  href: 'about.html'
}, {
  id: 'products',
  label: '体育媒体产品',
  href: 'products.html'
}, {
  id: 'events',
  label: '体育赛事合作',
  href: 'events.html'
}];
function SiteHeader({
  active = 'home'
}) {
  const {
    mobile
  } = __ds_scope.useViewport();
  const [open, setOpen] = React.useState(false);
  const [hover, setHover] = React.useState(null);
  const link = n => /*#__PURE__*/React.createElement("a", {
    key: n.id,
    href: n.href,
    onMouseEnter: () => setHover(n.id),
    onMouseLeave: () => setHover(null),
    onClick: () => setOpen(false),
    style: {
      borderBottom: 'none',
      font: mobile ? 'var(--text-h4)' : 'var(--text-body-sm)',
      fontWeight: active === n.id ? 'var(--fw-medium)' : 'var(--fw-regular)',
      color: active === n.id || hover === n.id ? 'var(--text-primary)' : 'var(--text-secondary)',
      transition: 'var(--transition-control)'
    }
  }, n.label);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 40,
      background: 'var(--panel-translucent)',
      backdropFilter: 'var(--blur-panel)',
      WebkitBackdropFilter: 'var(--blur-panel)',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: mobile ? '0 20px' : '0 var(--gutter)',
      height: mobile ? 60 : 72,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "index.html",
    style: {
      borderBottom: 'none',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/logo-media-dark.webp",
    alt: "TPower Media",
    style: {
      height: mobile ? 24 : 30
    }
  })), mobile ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: open ? 'x' : 'menu',
    label: "\u83DC\u5355",
    onClick: () => setOpen(!open)
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'var(--space-6)'
    }
  }, NAV.map(link)), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    variant: "accent",
    onClick: () => {
      location.href = 'index.html#contact';
    }
  }, "\u8054\u7CFB\u6211\u4EEC"))), mobile && open ? /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-hairline)',
      background: 'var(--white)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, NAV.map(link), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "md",
    variant: "accent",
    fullWidth: true,
    onClick: () => {
      location.href = 'index.html#contact';
    }
  }, "\u8054\u7CFB\u6211\u4EEC")) : null);
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Testimonials.jsx
try { (() => {
const QUOTES = [['他们不是在卖广告位，是在帮我们进入球迷的对话里。', '品牌方 · 运动饮料', '市场负责人'], ['一个团队把内容、赛事和投放都接住了，我们少对接了三家供应商。', '品牌方 · 汽车', '品牌传播经理'], ['赛事分析做得很扎实，球迷是真的在看，不是刷数据。', '赛事方 · 城市联赛', '运营总监']];
function Testimonials() {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(__ds_scope.Section, {
    tone: "subtle",
    compact: true
  }, /*#__PURE__*/React.createElement(__ds_scope.SectionHead, {
    eyebrow: "VOICES \xB7 \u987E\u5BA2\u8BC4\u4EF7",
    title: "\u5408\u4F5C\u65B9\u600E\u4E48\u8BF4"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)',
      gap: 'var(--gutter)'
    }
  }, QUOTES.map(([q, who, role]) => /*#__PURE__*/React.createElement("div", {
    key: q,
    style: {
      background: 'var(--white)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      padding: 'var(--space-6)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-h4)',
      fontWeight: 'var(--fw-regular)',
      lineHeight: 1.6
    }
  }, "\u300C", q, "\u300D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      borderTop: '1px solid var(--border-hairline)',
      paddingTop: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      fontWeight: 'var(--fw-medium)'
    }
  }, who), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)'
    }
  }, role))))), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)',
      marginTop: 'var(--space-4)'
    }
  }, "* \u793A\u610F\u6587\u6848\uFF0C\u8BF7\u66FF\u6362\u4E3A\u771F\u5B9E\u5BA2\u6237\u8BC4\u4EF7\u4E0E\u7F72\u540D\u3002"));
}
Object.assign(__ds_scope, { Testimonials });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Testimonials.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/WhyUs.jsx
try { (() => {
const REASONS = [['01', '媒体资源 + 赛事资源', '我们同时拥有两端资源，曝光不是买流量，而是进入真实的体育场景。'], ['02', '一站式完成', '内容、传播、赛事合作在一个团队内闭环，品牌不需要再对接多个供应商。'], ['03', '完整的品牌价值', '从露出，到内容，到用户记住你——我们让体育资源发挥完整价值。']];
function WhyUs({
  tone = 'page'
}) {
  const {
    mobile
  } = __ds_scope.useViewport();
  return /*#__PURE__*/React.createElement(__ds_scope.Section, {
    tone: tone
  }, /*#__PURE__*/React.createElement(__ds_scope.SectionHead, {
    eyebrow: "WHY US \xB7 \u4E3A\u4EC0\u4E48\u9009\u62E9\u6211\u4EEC",
    title: "TPower Media 让体育资源发挥更完整的品牌价值。",
    tone: tone
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)',
      gap: mobile ? 28 : 'var(--gutter)'
    }
  }, REASONS.map(([n, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      paddingTop: 'var(--space-4)',
      borderTop: '2px solid var(--border-strong)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)'
    }
  }, n), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, d)))));
}
Object.assign(__ds_scope, { WhyUs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/WhyUs.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.AboutStory = __ds_scope.AboutStory;

__ds_ns.BrandIntro = __ds_scope.BrandIntro;

__ds_ns.CasesBlock = __ds_scope.CasesBlock;

__ds_ns.ContactCTA = __ds_scope.ContactCTA;

__ds_ns.CoreTwo = __ds_scope.CoreTwo;

__ds_ns.Credentials = __ds_scope.Credentials;

__ds_ns.EventDetail = __ds_scope.EventDetail;

__ds_ns.EVENTS = __ds_scope.EVENTS;

__ds_ns.EventsGrid = __ds_scope.EventsGrid;

__ds_ns.HomeHero = __ds_scope.HomeHero;

__ds_ns.MissionVision = __ds_scope.MissionVision;

__ds_ns.PageHero = __ds_scope.PageHero;

__ds_ns.PRODUCTS = __ds_scope.PRODUCTS;

__ds_ns.ProductGrid = __ds_scope.ProductGrid;

__ds_ns.ProductsPreview = __ds_scope.ProductsPreview;

__ds_ns.Container = __ds_scope.Container;

__ds_ns.Section = __ds_scope.Section;

__ds_ns.SectionHead = __ds_scope.SectionHead;

__ds_ns.MediaSlot = __ds_scope.MediaSlot;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.Testimonials = __ds_scope.Testimonials;

__ds_ns.WhyUs = __ds_scope.WhyUs;

})();

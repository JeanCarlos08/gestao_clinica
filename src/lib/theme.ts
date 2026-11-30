export const colors = {
  primary: "var(--color-primary, #4DA768)",
  primaryHover: "var(--color-primary-hover, #439C5F)",
  primaryBright: "var(--color-primary-bright, #68B87C)",
  primaryDim: "var(--color-primary-dim, #358A5F)",
  
  secondary: "var(--color-secondary, #3b82f7)",
  secondaryHover: "var(--color-secondary-hover, #2563EB)",
  
  emerald: "var(--color-emerald, #10b981)",
  amber: "var(--color-amber, #f59e0b)",
  violet: "var(--color-violet, #8b5cf6)",
  teal: "var(--color-teal, #14b8a6)",
  
  background: "var(--color-background, #F8FAFC)",
  backgroundDark: "var(--color-background-dark, #F1F5F9)",
  card: "var(--color-card, #FFFFFF)",
  cardDark: "var(--color-card-dark, #F1F5F9)",
  
  border: "var(--color-border, #E2E8F0)",
  borderDark: "var(--color-border-dark, #CBD5E1)",
  
  text: "var(--color-text, #1E293B)",
  textMuted: "var(--color-text-muted, #64748B)",
  textInverted: "var(--color-text-inverted, #FFFFFF)",
  
  error: "var(--color-error, #EF4444)",
  warning: "var(--color-warning, #F59E0B)",
  success: "var(--color-success, #10B981)",
  info: "var(--color-info, #3B82F6)",
};

export const spacing = {
  1: "var(--spacing-1, 0.25rem)",   // 4px
  2: "var(--spacing-2, 0.5rem)",    // 8px
  3: "var(--spacing-3, 0.75rem)",   // 12px
  4: "var(--spacing-4, 1rem)",      // 16px
  5: "var(--spacing-5, 1.5rem)",    // 24px
  6: "var(--spacing-6, 2rem)",      // 32px
  7: "var(--spacing-7, 3rem)",      // 48px
  8: "var(--spacing-8, 4rem)",      // 64px
};

export const borders = {
  none: "var(--border-thin, 1px)",
  medium: "var(--border-medium, 2px)",
  thick: "var(--border-thick, 3px)",
};

export const radius = {
  none: "var(--radius-none, 0px)",
  sm: "var(--radius-sm, 0.125rem)",   // 2px
  md: "var(--radius-md, 0.25rem)",    // 4px
  lg: "var(--radius-lg, 0.5rem)",     // 8px
  full: "var(--radius-full, 9999px)",
};

export const shadows = {
  none: "var(--shadow-none, none)",
  sm: "var(--shadow-sm, 0 1px 2px 0 rgba(0, 0, 0, 0.05))",
  md: "var(--shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06))",
  lg: "var(--shadow-lg, 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05))",
  xl: "var(--shadow-xl, 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -5px rgba(0, 0, 0, 0.04))",
  inner: "var(--shadow-inner, inset 0 2px 4px 0 rgba(0, 0, 0, 0.05))",
  glass: "0 4px 20px rgba(0, 0, 0, 0.3), 0 1px 0 rgba(255, 255, 255, 0.05) inset",
};

export const transitions = {
  default: "var(--transition-default, all 0.2s ease-in-out)",
  fast: "var(--transition-fast, all 0.15s ease-in-out)",
  slow: "var(--transition-slow, all 0.3s ease-in-out)",
};

export const breakpoints = {
  sm: "var(--breakpoint-sm, @media (min-width: 640px))",
  md: "var(--breakpoint-md, @media (min-width: 768px))",
  lg: "var(--breakpoint-lg, @media (min-width: 1024px))",
  xl: "var(--breakpoint-xl, @media (min-width: 1280px))",
};

export const zIndex = {
  auto: "var(--zindex-auto, auto)",
  _0: "var(--zindex-0, 0)",
  _10: "var(--zindex-10, 10)",
  _20: "var(--zindex-20, 20)",
  _30: "var(--zindex-30, 30)",
  _40: "var(--zindex-40, 40)",
  _50: "var(--zindex-50, 50)",
};

export const glass = {
  bg: "rgba(255, 255, 255, 0.1)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  backdrop: "blur(12px)",
  bgHover: "rgba(255, 255, 255, 0.2)",
  borderHover: "1px solid rgba(255, 255, 255, 0.3)",
};
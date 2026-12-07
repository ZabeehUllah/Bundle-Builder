export const fontFamily = '"Figtree", "Helvetica Neue", Arial, sans-serif'

export const fontSizes = {
  xxs: 10,
  xs: 11,
  sm: 12,
  md: 13,
  base: 14,
  xl: 16,
  cta: 17,
  xxl: 18,
  heading: {
    sm: 20,
    md: 22,
    lg: 26,
    xl: 28,
    xxl: 30,
  },
} as const

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const

export const lineHeights = {
  none: 1,
  tight: 1.1,
  compact: 1.2,
  snug: 1.25,
  normal: 1.3,
  relaxed: 1.4,
  loose: 1.45,
  eyebrow: 1.6,
  variantLabel: 1.6,
  groupLabel: 16 / 12,
} as const

export const letterSpacings = {
  eyebrow: '0.12em',
  stepEyebrow: '1.6px',
  heading: '0.6px',
  groupLabel: '0.03em',
  lineItem: '0.005em',
  price: '0.6px',
  description: '0.6px',
  savings: '-0.06px',
  financing: '-0.05em',
  saveLink: '-0.02px',
  productTitle: '0.6px',
} as const

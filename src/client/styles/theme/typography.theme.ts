import type { TypographyVariantsOptions } from '@mui/material/styles'
import {
  fontFamily,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
} from '../tokens'
import { px } from '../utils/style.utils'
import { mediaUp } from './breakpoints.theme'
import type { CustomTypographyVariant } from './theme.types'

const baseVariants: TypographyVariantsOptions = {
  fontFamily,
  h1: {
    fontSize: fontSizes.heading.lg,
    fontWeight: fontWeights.bold,
    [mediaUp('sm')]: { fontSize: fontSizes.heading.xxl },
  },
  h2: {
    fontSize: fontSizes.heading.sm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.none,
    letterSpacing: letterSpacings.heading,
    [mediaUp('sm')]: { fontSize: fontSizes.heading.md },
    [mediaUp('md')]: { fontSize: fontSizes.heading.xl },
  },
  body1: { fontSize: fontSizes.base, lineHeight: lineHeights.relaxed },
  body2: { fontSize: fontSizes.sm, lineHeight: lineHeights.loose },
  button: { textTransform: 'none', fontWeight: fontWeights.semibold },
}

const headingVariants: TypographyVariantsOptions = {
  eyebrow: {
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacings.eyebrow,
    textTransform: 'uppercase',
    lineHeight: lineHeights.eyebrow,
  },
  stepTitle: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.none,
    [mediaUp('sm')]: { fontSize: fontSizes.heading.md },
    [mediaUp('md')]: { fontSize: fontSizes.heading.xl },
  },
  productTitle: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
    [mediaUp('xl')]: {
      fontSize: fontSizes.xxl,
      fontWeight: fontWeights.semibold,
      lineHeight: lineHeights.none,
      letterSpacing: letterSpacings.productTitle,
    },
  },
  guaranteeTitle: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacings.heading,
  },
}

const bodyVariants: TypographyVariantsOptions = {
  body3: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
    letterSpacing: letterSpacings.description,
  },
  caption2: { fontSize: fontSizes.xs, lineHeight: lineHeights.normal },
  lineItem: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.snug,
    letterSpacing: letterSpacings.lineItem,
    [mediaUp('sm')]: { fontSize: fontSizes.base },
    // Wide two-column review panel (Figma): 18px on a 16px line.
    [mediaUp('xl')]: { fontSize: fontSizes.xxl, lineHeight: px(16) },
  },
  savings: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.none,
    letterSpacing: letterSpacings.savings,
  },
}

const priceVariants: TypographyVariantsOptions = {
  priceCard: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.none,
    letterSpacing: letterSpacings.price,
  },
  priceReview: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.snug,
    letterSpacing: letterSpacings.lineItem,
    // Wide two-column review panel (Figma): 16px on a 16px line, like the item names.
    [mediaUp('xl')]: { fontSize: fontSizes.xl, lineHeight: px(16) },
  },
  total: {
    fontSize: fontSizes.heading.xl,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.tight,
  },
  compareAtTotal: {
    fontSize: fontSizes.heading.md,
    fontWeight: fontWeights.medium,
    lineHeight: px(20),
  },
}

const controlVariants: TypographyVariantsOptions = {
  stepperValue: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold,
    lineHeight: px(16),
  },
  badge: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    // 15px line + 2px top/bottom padding = the 19px pill in Figma.
    lineHeight: lineHeights.snug,
  },
  chip: {
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.none,
    letterSpacing: letterSpacings.description,
  },
  financing: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.none,
    letterSpacing: letterSpacings.financing,
  },
  buttonLarge: {
    fontSize: fontSizes.cta,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.none,
    letterSpacing: 0,
  },
  buttonMedium: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.semibold,
    lineHeight: px(24),
    letterSpacing: 0,
  },
  saveLink: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.regular,
    fontStyle: 'italic',
    lineHeight: lineHeights.compact,
    letterSpacing: letterSpacings.saveLink,
  },
}

export const typography: TypographyVariantsOptions = {
  ...baseVariants,
  ...headingVariants,
  ...bodyVariants,
  ...priceVariants,
  ...controlVariants,
}

export const typographyVariantMapping: Record<CustomTypographyVariant, string> =
  {
    eyebrow: 'p',
    stepTitle: 'h3',
    productTitle: 'h4',
    guaranteeTitle: 'p',
    body3: 'p',
    caption2: 'span',
    lineItem: 'p',
    savings: 'p',
    priceCard: 'span',
    priceReview: 'span',
    total: 'span',
    compareAtTotal: 'span',
    stepperValue: 'span',
    badge: 'span',
    chip: 'span',
    financing: 'span',
    buttonLarge: 'span',
    buttonMedium: 'span',
    saveLink: 'span',
  }

import type { TypographyStyle } from '@mui/material/styles'

export interface CustomPalette {
  surface: { main: string; divider: string; stepDivider: string }
  sale: { main: string }
  link: { main: string }
  chip: { border: string; activeBorder: string; activeBg: string }
  stepper: {
    fill: string
    idleBorder: string
    disabledBg: string
    disabledBorder: string
  }
}

export interface CustomTextColors {
  muted: string
  subtle: string
  price: string
  strike: string
  tertiary: string
  heading: string
  subheading: string
  groupLabel: string
}

export interface CustomTypographyVariants {
  eyebrow: TypographyStyle
  stepTitle: TypographyStyle
  productTitle: TypographyStyle
  guaranteeTitle: TypographyStyle
  body3: TypographyStyle
  caption2: TypographyStyle
  lineItem: TypographyStyle
  priceCard: TypographyStyle
  priceReview: TypographyStyle
  total: TypographyStyle
  compareAtTotal: TypographyStyle
  savings: TypographyStyle
  stepperValue: TypographyStyle
  badge: TypographyStyle
  chip: TypographyStyle
  financing: TypographyStyle
  buttonLarge: TypographyStyle
  buttonMedium: TypographyStyle
  saveLink: TypographyStyle
}

export type CustomTypographyVariant = keyof CustomTypographyVariants

declare module '@mui/material/styles' {
  interface Palette extends CustomPalette {}
  interface PaletteOptions extends Partial<CustomPalette> {}
  interface TypeText extends CustomTextColors {}
  interface TypographyVariants extends CustomTypographyVariants {}
  interface TypographyVariantsOptions extends Partial<CustomTypographyVariants> {}
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides extends Record<
    CustomTypographyVariant,
    true
  > {}
}

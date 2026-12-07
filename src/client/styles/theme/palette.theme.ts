import type { PaletteOptions } from '@mui/material/styles'
import { colors } from '../tokens'
import './theme.types'

export const palette: PaletteOptions = {
  primary: {
    main: colors.brand.primary,
    dark: colors.brand.primaryDark,
    contrastText: colors.brand.contrastText,
  },
  success: { main: colors.feedback.success },
  error: { main: colors.feedback.sale },
  text: {
    primary: colors.text.primary,
    secondary: colors.text.secondary,
    muted: colors.text.muted,
    subtle: colors.text.subtle,
    price: colors.text.price,
    strike: colors.text.strike,
    tertiary: colors.text.tertiary,
    heading: colors.text.heading,
    subheading: colors.text.subheading,
    groupLabel: colors.text.groupLabel,
  },
  divider: colors.border.divider,
  background: {
    default: colors.surface.page,
    paper: colors.surface.page,
  },

  surface: {
    main: colors.surface.panel,
    divider: colors.surface.panelDivider,
    stepDivider: colors.surface.stepDivider,
  },
  sale: { main: colors.feedback.sale },
  link: { main: colors.feedback.link },
  chip: {
    border: colors.chip.border,
    activeBorder: colors.chip.activeBorder,
    activeBg: colors.chip.activeBg,
  },
  stepper: {
    fill: colors.stepper.fill,
    idleBorder: colors.stepper.idleBorder,
    disabledBg: colors.stepper.disabledBg,
    disabledBorder: colors.stepper.disabledBorder,
  },
}

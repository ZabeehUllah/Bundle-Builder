import type { SxProps, Theme } from '@mui/material'
import {
  borderWidths,
  durations,
  fontSizes,
  fontWeights,
  radii,
  sizes,
} from '@/client/styles/tokens'
import { px, transition } from '@/client/styles/utils/style.utils'
import type { QuantityStepperAppearance } from './quantity-stepper.types'

// Figma: the card stepper puts 10px around its value; the review stepper is 72px wide with its
// buttons pushed to the ends.
const appearanceContainer: Record<QuantityStepperAppearance, SxProps<Theme>> = {
  outlined: {
    width: sizes.stepper.reviewWidth,
    justifyContent: 'space-between',
  },
  filled: { gap: px(10) },
}

const container = (appearance: QuantityStepperAppearance): SxProps<Theme> =>
  [
    { display: 'inline-flex', alignItems: 'center', flexShrink: 0 },
    appearanceContainer[appearance],
  ] as SxProps<Theme>

const baseButton: SxProps<Theme> = {
  width: sizes.stepper.button,
  height: sizes.stepper.button,
  color: 'text.primary',
  transition: transition(
    ['background-color', 'border-color', 'color'],
    durations.fast,
  ),
  '&:focus-visible': {
    outline: borderWidths.focusRing,
    outlineColor: 'primary.main',
    outlineOffset: 1,
  },
  '& svg': { fontSize: sizes.icon.xs },
}

const appearanceButton: Record<QuantityStepperAppearance, SxProps<Theme>> = {
  // Review panel: plain white squares; a locked line (the hub) is grey with a 1px border.
  outlined: {
    borderRadius: px(radii.sm),
    bgcolor: 'background.paper',
    '&:hover': { color: 'primary.main', bgcolor: 'stepper.fill' },
    '&.Mui-disabled': {
      bgcolor: 'stepper.disabledBg',
      color: 'text.subtle',
      border: borderWidths.thin,
      borderColor: 'stepper.disabledBorder',
    },
  },
  // Product card: filled squares; a button that can't be used turns white with a 2px border.
  filled: {
    borderRadius: px(radii.sm),
    bgcolor: 'stepper.fill',
    '&:hover': { bgcolor: 'stepper.idleBorder' },
    '&.Mui-disabled': {
      bgcolor: 'background.paper',
      color: 'text.subtle',
      border: borderWidths.focusRing,
      borderColor: 'stepper.idleBorder',
    },
  },
}

const stepButton = (appearance: QuantityStepperAppearance): SxProps<Theme> =>
  [baseButton, appearanceButton[appearance]] as SxProps<Theme>

const appearanceValue: Record<QuantityStepperAppearance, SxProps<Theme>> = {
  outlined: {},
  // Product card stepper (Figma): 16px Medium on a 20px line.
  filled: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.medium,
    lineHeight: px(20),
  },
}

const value = (appearance: QuantityStepperAppearance): SxProps<Theme> =>
  [
    { minWidth: sizes.stepper.valueMinWidth, textAlign: 'center' },
    appearanceValue[appearance],
  ] as SxProps<Theme>

export default {
  container,
  stepButton,
  value,
}

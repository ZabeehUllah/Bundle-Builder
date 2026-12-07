import type { SxProps, Theme } from '@mui/material'
import {
  borderWidths,
  durations,
  fontSizes,
  fontWeights,
  layout,
  letterSpacings,
  lineHeights,
  radii,
  sizes,
} from '@/client/styles/tokens'
import { px, transition } from '@/client/styles/utils/style.utils'

// Figma: steps sit 13px apart and an open step's panel has 15px above its label. One 15px top
// padding for both keeps the header from moving when a step opens; collapsed steps sit 2px further apart.
const STEP_INSET = 15
const STEP_PADDING_TOP = px(15)
const STEP_PADDING_Y = px(20)
const STEP_GAP = px(15)

const section = (expanded: boolean): SxProps<Theme> => ({
  scrollMarginTop: layout.scrollOffset,
  bgcolor: expanded ? 'surface.main' : 'transparent',
  borderRadius: { xs: px(radii.xxxl), xl: px(radii.xl) },
  px: px(STEP_INSET),
  pt: STEP_PADDING_TOP,
  pb: expanded ? STEP_PADDING_Y : 0,
  transition: transition(['background-color'], durations.slow),
})

const eyebrow: SxProps<Theme> = {
  pb: px(5),
  fontSize: fontSizes.sm,
  lineHeight: lineHeights.none,
  letterSpacing: letterSpacings.stepEyebrow,
  color: 'text.tertiary',
}

const accordion: SxProps<Theme> = {
  bgcolor: 'transparent',
  '&::before': { display: 'none' },
}

const summary = (expanded: boolean): SxProps<Theme> => ({
  // The height comes from the padding and the 30px row (Figma: 71px closed), not a minimum.
  minHeight: 0,
  // Reach past the card's padding so the divider lines span the full step, then pad the
  // content back in. Same in both states, so the header box never changes.
  width: `calc(100% + ${px(2 * STEP_INSET)})`,
  mx: px(-STEP_INSET),
  px: px(STEP_INSET),
  // Figma's 0.5px dividers. Both borders stay in both states (the bottom one only turns
  // transparent when open), so the header keeps its exact size and its content never shifts.
  borderTop: `${px(borderWidths.hairline)} solid`,
  borderBottom: `${px(borderWidths.hairline)} solid`,
  borderColor: 'surface.stepDivider',
  borderBottomColor: expanded ? 'transparent' : 'surface.stepDivider',
  '& .MuiAccordionSummary-content': {
    alignItems: 'center',
    // Figma says 3px, but its icon frames carry empty space ours don't; one spacing unit (8px)
    // gives the same visual gap.
    gap: 1,
    mt: STEP_PADDING_Y,
    // Open, the space below the header is the card's gap (on the details) instead.
    mb: expanded ? 0 : STEP_PADDING_Y,
  },
  '&.Mui-focusVisible': { bgcolor: 'action.focus' },
})

const icon: SxProps<Theme> = {
  fontSize: sizes.stepIcon,
  color: 'text.strike',
}

const title: SxProps<Theme> = {
  flex: 1,
}

const indicator: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  color: 'primary.main',
}

const selectedCount: SxProps<Theme> = {
  color: 'primary.main',
  whiteSpace: 'nowrap',
  fontSize: fontSizes.base,
  fontWeight: fontWeights.medium,
  lineHeight: px(16),
}

const details: SxProps<Theme> = {
  p: 0,
  pt: STEP_GAP,
}

const nextButtonWrapper: SxProps<Theme> = {
  display: 'flex',
  justifyContent: 'center',
  mt: STEP_GAP,
}

const nextButton: SxProps<Theme> = {
  bgcolor: 'background.paper',
  borderRadius: px(radii.button),
  border: borderWidths.thin,
  borderColor: 'primary.main',
  height: sizes.button.medium,
  gap: px(10),
  p: `${px(5)} ${px(24)}`,
  typography: 'buttonMedium',
  '&:hover': { bgcolor: 'background.paper', borderColor: 'primary.main' },
}

export default {
  section,
  eyebrow,
  accordion,
  summary,
  icon,
  title,
  indicator,
  selectedCount,
  details,
  nextButtonWrapper,
  nextButton,
}

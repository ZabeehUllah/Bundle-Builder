import type { SxProps, Theme } from '@mui/material'
import { borderWidths, radii, sizes } from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'

// Figma desktop keeps all of a card's chips on one row (three just fit in 205px), so there the
// chips size to their content and may shrink; narrower layouts wrap them instead.
const group: SxProps<Theme> = {
  flexWrap: { xs: 'wrap', xl: 'nowrap' },
  gap: 0.75,
}

const chip: SxProps<Theme> = {
  gap: 0.25,
  flexShrink: { xl: 1 },
  p: `${px(1)} ${px(3)}`,
  height: sizes.chip.height,
  minWidth: { xs: sizes.chip.minWidth, xl: 0 },
  typography: 'chip',
  color: 'text.primary',
  bgcolor: 'background.paper',
  textTransform: 'none',
  border: borderWidths.hairline,
  borderColor: 'chip.border',
  // Override ToggleButtonGroup's joined-button styles.
  '&&': {
    borderRadius: px(radii.xxs),
    ml: 0,
    borderLeft: borderWidths.hairline,
    borderLeftColor: 'chip.border',
  },
  '&.Mui-selected, &.Mui-selected:hover': {
    bgcolor: 'chip.activeBg',
    color: 'text.primary',
    borderColor: 'chip.activeBorder',
    borderLeftColor: 'chip.activeBorder',
  },
}

const swatch: SxProps<Theme> = {
  width: sizes.chip.swatch,
  height: sizes.chip.swatch,
  objectFit: 'contain',
}

export default {
  group,
  chip,
  swatch,
}

import type { SxProps, Theme } from '@mui/material'
import {
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
} from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'

const emptyMessage: SxProps<Theme> = {
  py: 3,
  textAlign: 'center',
  color: 'text.muted',
}

// Figma: every group starts with a divider, 10px below what precedes it (the rows add 6px) and
// 15px above the group label.
const divider: SxProps<Theme> = {
  borderColor: 'surface.divider',
  mt: px(4),
  mb: px(15),
}

const groupLabel: SxProps<Theme> = {
  color: 'text.groupLabel',
  mb: 0.25,
  fontSize: fontSizes.sm,
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.groupLabel,
  letterSpacing: letterSpacings.groupLabel,
}

const list: SxProps<Theme> = {
  listStyle: 'none',
  m: 0,
  p: 0,
}

export default {
  emptyMessage,
  divider,
  groupLabel,
  list,
}

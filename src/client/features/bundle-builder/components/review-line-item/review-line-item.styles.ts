import type { SxProps, Theme } from '@mui/material'
import {
  fontSizes,
  fontWeights,
  lineHeights,
  sizes,
} from '@/client/styles/tokens'

const row: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.5,
  py: 0.75,
}

const planIcon: SxProps<Theme> = {
  fontSize: sizes.planReviewIcon,
}

const details: SxProps<Theme> = {
  flex: 1,
  minWidth: 0,
}

// Figma: the plan name is 20px Bold.
const planName: SxProps<Theme> = {
  fontSize: { xl: fontSizes.heading.sm },
  fontWeight: fontWeights.bold,
  lineHeight: { xl: lineHeights.none },
}

const variant: SxProps<Theme> = {
  display: 'block',
  color: 'text.muted',
  fontSize: fontSizes.base,
  lineHeight: lineHeights.variantLabel,
}

const price: SxProps<Theme> = {
  // Wide layout: a fixed price column lines the quantity steppers up row to row.
  minWidth: {
    xs: sizes.reviewPrice.minWidth,
    xl: sizes.reviewPrice.minWidthWide,
  },
  display: 'flex',
  justifyContent: 'flex-end',
}

export default {
  row,
  planIcon,
  details,
  planName,
  variant,
  price,
}

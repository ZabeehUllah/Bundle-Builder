import type { SxProps, Theme } from '@mui/material'
import { fontSizes } from '@/client/styles/tokens'

// Figma's one-row desktop cards are 202.6px wide inside. A product marked compactText (the
// floodlight) uses a 16px title and 12px description there, so its name stays on one line.
const title = (compact: boolean): SxProps<Theme> => ({
  mb: 1,
  ...(compact && { fontSize: { xl: fontSizes.xl } }),
})

const description = (compact: boolean): SxProps<Theme> => ({
  color: 'text.subheading',
  ...(compact && { fontSize: { xl: fontSizes.sm } }),
})

const learnMore: SxProps<Theme> = {
  fontSize: 'inherit',
  whiteSpace: 'nowrap',
  color: 'link.main',
  textDecorationColor: 'currentColor',
}

export default {
  title,
  description,
  learnMore,
}

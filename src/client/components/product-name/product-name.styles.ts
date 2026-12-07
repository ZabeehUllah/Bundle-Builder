import type { SxProps, Theme } from '@mui/material'
import { fontWeights } from '@/client/styles/tokens'

const baseName: SxProps<Theme> = {
  fontWeight: fontWeights.bold,
}

const highlight: SxProps<Theme> = {
  color: 'primary.main',
  fontWeight: fontWeights.semibold,
}

export default {
  baseName,
  highlight,
}

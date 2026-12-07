import type { SxProps, Theme } from '@mui/material'
import { layout } from '@/client/styles/tokens'

const container: SxProps<Theme> = {
  display: 'grid',
  gap: 4,
  gridTemplateColumns: {
    xs: '1fr',
    md: `minmax(0, 1fr) ${layout.reviewPanelWidth}px`,
  },
}

export default {
  container,
}

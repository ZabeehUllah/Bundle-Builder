import type { SxProps, Theme } from '@mui/material'
import { layout } from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'

const container: SxProps<Theme> = {
  maxWidth: layout.maxWidth,
  py: { xs: 2, md: 4 },
}

const heading: SxProps<Theme> = {
  textAlign: 'center',
  mb: 2,
  display: { md: 'none' },
}

const layoutGrid: SxProps<Theme> = {
  display: 'grid',
  gap: { xs: 3, md: px(layout.columnGap) },
  gridTemplateColumns: {
    xs: 'minmax(0, 1fr)',
    md: `minmax(0, 1fr) ${px(layout.reviewPanelWidth)}`,
    xl: 'minmax(0, 1fr)',
  },
  alignItems: 'start',
}

const reviewColumn: SxProps<Theme> = {
  position: { md: 'sticky', xl: 'static' },
  top: { md: layout.stickyTop },
}

export default {
  container,
  heading,
  layoutGrid,
  reviewColumn,
}

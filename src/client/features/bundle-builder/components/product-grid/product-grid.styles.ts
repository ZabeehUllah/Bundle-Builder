import type { SxProps, Theme } from '@mui/material'
import { layout } from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'

const grid: SxProps<Theme> = {
  display: 'flex',
  // Wide layout keeps every card on one row (Figma); the cards shrink a little if space is short.
  flexWrap: { xs: 'wrap', xl: 'nowrap' },
  justifyContent: 'center',
  gap: { xs: 1.25, xl: 1.5 },
  '& > *': {
    flex: {
      xs: '1 1 100%',
      sm: '0 1 calc(50% - 5px)',
      lg: '0 1 calc(33.333% - 7px)',
      xl: `0 1 ${px(layout.cardWidthWide)}`,
    },
    minWidth: 0,
  },
}

export default {
  grid,
}

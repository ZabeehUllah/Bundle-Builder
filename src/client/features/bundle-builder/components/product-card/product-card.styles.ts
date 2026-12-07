import type { SxProps, Theme } from '@mui/material'
import { borderWidths, layout, radii } from '@/client/styles/tokens'
import { px, transition } from '@/client/styles/utils/style.utils'

const card = (isSelected: boolean): SxProps<Theme> => ({
  position: 'relative',
  display: 'flex',
  flexDirection: { xs: 'row', md: 'column' },
  gap: { xs: 1.5, sm: 2, md: px(layout.cardGapWide) },
  height: '100%',
  minHeight: { xl: layout.cardMinHeightWide },
  p: {
    xs: 1.5,
    sm: 2,
    md: `${px(layout.cardPaddingYWide)} ${px(layout.cardPaddingXWide)}`,
  },
  pl: { xs: 1, sm: 1.25, md: px(layout.cardPaddingXWide) },
  bgcolor: 'background.paper',
  borderRadius: { xs: px(radii.xxxl), xl: px(radii.xl) },
  borderStyle: 'solid',
  borderWidth: { xs: borderWidths.card, xl: borderWidths.cardWide },
  borderColor: isSelected ? 'primary.main' : 'transparent',
  transition: transition(['border-color']),
})

const content: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minWidth: 0,
  gap: 1,
}

export default {
  card,
  content,
}

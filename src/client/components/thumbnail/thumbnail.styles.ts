import type { SxProps, Theme } from '@mui/material'
import { radii, sizes } from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'

// Figma desktop: a 41px white tile with 5px corners.
const tile: SxProps<Theme> = {
  width: sizes.thumbnail,
  height: sizes.thumbnail,
  flexShrink: 0,
  display: 'grid',
  placeItems: 'center',
  borderRadius: px(radii.md),
  bgcolor: 'background.paper',
  overflow: 'hidden',
}

const image: SxProps<Theme> = {
  width: '85%',
  height: '85%',
  objectFit: 'contain',
}

export default {
  tile,
  image,
}

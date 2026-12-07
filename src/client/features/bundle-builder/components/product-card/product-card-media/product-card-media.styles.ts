import type { SxProps, Theme } from '@mui/material'
import { sizes } from '@/client/styles/tokens'

const badge: SxProps<Theme> = {
  position: 'absolute',
  top: sizes.badgeOffset,
  left: sizes.badgeOffset,
  zIndex: 1,
}

const media: SxProps<Theme> = {
  width: { ...sizes.productMedia.width, md: '100%' },
  height: { md: sizes.productMedia.stackedHeight },
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

const image: SxProps<Theme> = {
  width: '100%',
  height: { md: '100%' },
  aspectRatio: { xs: '1', md: 'auto' },
  objectFit: 'contain',
}

export default {
  badge,
  media,
  image,
}

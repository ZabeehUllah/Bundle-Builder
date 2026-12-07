import type { SxProps, Theme } from '@mui/material'
import { radii } from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'

const badge: SxProps<Theme> = {
  display: 'inline-block',
  px: 0.75,
  py: 0.25,
  borderRadius: px(radii.xl),
  bgcolor: 'primary.main',
  color: 'primary.contrastText',
  typography: 'badge',
  whiteSpace: 'nowrap',
}

export default {
  badge,
}

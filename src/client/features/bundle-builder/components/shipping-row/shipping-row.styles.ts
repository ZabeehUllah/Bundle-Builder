import type { SxProps, Theme } from '@mui/material'
import { radii, sizes } from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'

const row: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.5,
  py: 0.75,
}

// Figma: the truck sits in the same white tile as the product thumbnails.
const iconTile: SxProps<Theme> = {
  width: sizes.thumbnail,
  height: sizes.thumbnail,
  flexShrink: 0,
  display: 'grid',
  placeItems: 'center',
  borderRadius: px(radii.md),
  bgcolor: 'background.paper',
}

const icon: SxProps<Theme> = {
  fontSize: sizes.shippingIcon,
  color: 'success.main',
}

const label: SxProps<Theme> = {
  flex: 1,
}

export default {
  row,
  iconTile,
  icon,
  label,
}

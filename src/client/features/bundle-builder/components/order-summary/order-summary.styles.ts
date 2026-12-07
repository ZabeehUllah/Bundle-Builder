import type { SxProps, Theme } from '@mui/material'
import { radii, sizes } from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'

const totalsRow: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: { xs: 'space-between', xl: 'flex-end' },
  gap: 2,
}

const sealWrapper: SxProps<Theme> = {
  display: { xs: 'block', xl: 'none' },
}

const seal: SxProps<Theme> = {
  display: 'block',
  fontSize: sizes.seal.sm,
}

const priceColumn: SxProps<Theme> = {
  display: 'flex',
  flexDirection: { xs: 'column', xl: 'row' },
  alignItems: { xs: 'flex-end', xl: 'center' },
  justifyContent: { xl: 'space-between' },
  flex: { xl: 1 },
  gap: 0.75,
}

const financingChip: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  height: sizes.financingChip.height,
  px: 1,
  borderRadius: px(radii.xs),
  bgcolor: 'primary.main',
  color: 'primary.contrastText',
  typography: 'financing',
}

const totalRow: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'baseline',
  gap: 1,
}

const compareAtTotal: SxProps<Theme> = {
  color: 'text.strike',
}

const total: SxProps<Theme> = {
  color: 'primary.main',
}

const savings: SxProps<Theme> = {
  mt: px(14),
  mb: px(4),
  color: 'success.main',
  textAlign: 'center',
}

const checkoutButton = (hasSavings: boolean): SxProps<Theme> => ({
  mt: hasSavings ? 0 : 2,
  height: sizes.button.large,
  p: `${px(13)} ${px(16)}`,
  gap: 1,
  typography: 'buttonLarge',
  borderRadius: px(radii.sm),
})

const saveLinkWrapper: SxProps<Theme> = {
  textAlign: 'center',
  mt: 1,
}

const saveLink: SxProps<Theme> = {
  typography: 'saveLink',
  color: 'text.tertiary',
  textDecorationColor: 'currentColor',
}

export default {
  totalsRow,
  sealWrapper,
  seal,
  priceColumn,
  financingChip,
  totalRow,
  compareAtTotal,
  total,
  savings,
  checkoutButton,
  saveLinkWrapper,
  saveLink,
}

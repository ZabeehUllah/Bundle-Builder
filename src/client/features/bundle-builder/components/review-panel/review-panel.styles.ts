import type { SxProps, Theme } from '@mui/material'
import {
  fontSizes,
  fontWeights,
  layout,
  letterSpacings,
  lineHeights,
  radii,
  sizes,
} from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'

const panel: SxProps<Theme> = {
  bgcolor: 'surface.main',
  borderRadius: { xs: px(radii.xxxl), xl: px(radii.xl) },
  px: { xs: 1.5, sm: 2.5 },
  pt: { xs: 1, xl: px(35) },
  pb: { xs: 3, xl: px(31) },
  outline: 'none',
  scrollMarginTop: layout.scrollOffset,
}

const header: SxProps<Theme> = {
  display: { xl: 'none' },
}

const headerDivider: SxProps<Theme> = {
  mt: 0.5,
  mb: 2,
  mx: { xs: -1.5, sm: -2.5 },
}

const columns: SxProps<Theme> = {
  display: 'grid',
  gap: { xs: 2, sm: 4, md: 2, xl: px(52) },
  justifyContent: { xl: 'center' },
  gridTemplateColumns: {
    xs: '1fr',
    sm: 'minmax(0, 1.2fr) minmax(0, 1fr)',
    md: '1fr',
    xl: 'minmax(0, 552px) minmax(0, 486px)',
  },
}

const title: SxProps<Theme> = {
  color: 'text.heading',
}

const subtitle: SxProps<Theme> = {
  mt: px(5),
  mb: px(6),
  color: 'text.subheading',
  fontWeight: fontWeights.medium,
  lineHeight: lineHeights.normal,
  letterSpacing: letterSpacings.heading,
  fontSize: { md: fontSizes.xl },
}

// Figma: 10px above each divider (the rows add 6px), 15px of padding below it (the row adds 6px).
const shippingDivider: SxProps<Theme> = {
  borderColor: 'surface.divider',
  mt: px(4),
  mb: px(9),
}

const summaryColumn: SxProps<Theme> = {
  alignSelf: { sm: 'center', md: 'auto', xl: 'start' },
}

const guarantee: SxProps<Theme> = {
  display: { xs: 'none', sm: 'flex', md: 'none', xl: 'flex' },
  alignItems: 'center',
  gap: 3,
  mb: 3,
}

const guaranteeSeal: SxProps<Theme> = {
  display: { xs: 'none', xl: 'block' },
  flexShrink: 0,
  fontSize: sizes.seal.lg,
}

const guaranteeDescription: SxProps<Theme> = {
  mt: `${lineHeights.tight}em`,
  color: 'text.heading',
  fontSize: fontSizes.xxl,
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.tight,
  letterSpacing: letterSpacings.heading,
}

export default {
  panel,
  header,
  headerDivider,
  columns,
  title,
  subtitle,
  shippingDivider,
  summaryColumn,
  guarantee,
  guaranteeSeal,
  guaranteeDescription,
}

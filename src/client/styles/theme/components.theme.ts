import type { Components, Theme } from '@mui/material/styles'
import { radii } from '../tokens'
import { typographyVariantMapping } from './typography.theme'

export const components: Components<Theme> = {
  MuiCssBaseline: {
    styleOverrides: {
      html: { scrollbarGutter: 'stable' },
      body: {
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        paddingRight: '0 !important',
      },
    },
  },
  MuiTypography: {
    defaultProps: {
      variantMapping: typographyVariantMapping,
    },
  },
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: { root: { borderRadius: radii.sm } },
  },
  MuiLink: {
    defaultProps: { underline: 'always' },
  },
}

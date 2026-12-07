import { createTheme } from '@mui/material/styles'
import { radii } from '../tokens'
import { breakpoints } from './breakpoints.theme'
import { components } from './components.theme'
import { palette } from './palette.theme'
import { typography } from './typography.theme'

export const theme = createTheme({
  breakpoints,
  palette,
  typography,
  shape: { borderRadius: radii.lg },
  components,
})

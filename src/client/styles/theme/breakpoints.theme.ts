import type { BreakpointsOptions } from '@mui/material/styles'
import { breakpointValues } from '../tokens'

export const breakpoints: BreakpointsOptions = {
  values: breakpointValues,
}

export const mediaUp = (key: keyof typeof breakpointValues) =>
  `@media (min-width:${breakpointValues[key]}px)`

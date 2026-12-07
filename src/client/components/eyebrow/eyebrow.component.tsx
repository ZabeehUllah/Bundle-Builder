import type { FC } from 'react'
import { Typography, type TypographyProps } from '@mui/material'

import styles from './eyebrow.styles'

export const Eyebrow: FC<TypographyProps> = ({ sx, ...props }) => (
  <Typography
    variant="eyebrow"
    sx={[styles.eyebrow, ...(Array.isArray(sx) ? sx : [sx])]}
    {...props}
  />
)

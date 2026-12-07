import type { FC } from 'react'
import { Box } from '@mui/material'

import styles from './discount-badge.styles'

interface DiscountBadgeProps {
  label: string
}

export const DiscountBadge: FC<DiscountBadgeProps> = ({ label }) => (
  <Box component="span" sx={styles.badge}>
    {label}
  </Box>
)

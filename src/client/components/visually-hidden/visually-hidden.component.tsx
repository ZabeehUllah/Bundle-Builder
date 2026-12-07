import type { FC, ReactNode } from 'react'
import { Box } from '@mui/material'

import styles from './visually-hidden.styles'

interface VisuallyHiddenProps {
  children: ReactNode
}

export const VisuallyHidden: FC<VisuallyHiddenProps> = ({ children }) => (
  <Box component="span" sx={styles.hidden}>
    {children}
  </Box>
)

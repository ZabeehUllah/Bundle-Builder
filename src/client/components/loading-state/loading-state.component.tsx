import type { FC } from 'react'
import { Box, Skeleton, Stack } from '@mui/material'

import styles from './loading-state.styles'

const STEP_PLACEHOLDERS = [0, 1, 2]

export const LoadingState: FC = () => (
  <Box
    role="status"
    aria-label="Loading your bundle builder"
    sx={styles.container}
  >
    <Stack spacing={1.5}>
      <Skeleton variant="rounded" height={420} />
      {STEP_PLACEHOLDERS.map((key) => (
        <Skeleton key={key} variant="rounded" height={64} />
      ))}
    </Stack>
    <Skeleton variant="rounded" height={560} />
  </Box>
)

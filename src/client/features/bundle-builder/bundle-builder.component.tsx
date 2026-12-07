import { useRef, type FC } from 'react'
import { Box, Container, Typography } from '@mui/material'

import { BuilderSteps } from './components/builder-steps/builder-steps.component'
import { ReviewPanel } from './components/review-panel/review-panel.component'
import { REDUCED_MOTION_QUERY } from './components/builder-steps/builder-steps.constants'
import styles from './bundle-builder.styles'

export const BundleBuilder: FC = () => {
  const reviewRef = useRef<HTMLElement>(null)

  const focusReview = () => {
    const reduceMotion =
      window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false
    reviewRef.current?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    reviewRef.current?.focus({ preventScroll: true })
  }

  return (
    <Container component="main" maxWidth={false} sx={styles.container}>
      <Typography variant="h1" sx={styles.heading}>
        Let&apos;s get started!
      </Typography>

      <Box sx={styles.layoutGrid}>
        <BuilderSteps onComplete={focusReview} />
        <Box sx={styles.reviewColumn}>
          <ReviewPanel ref={reviewRef} />
        </Box>
      </Box>
    </Container>
  )
}

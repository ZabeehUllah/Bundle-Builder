import type { FC } from 'react'
import { Box } from '@mui/material'

import { DiscountBadge } from '@/client/components/discount-badge/discount-badge.component'
import styles from './product-card-media.styles'

interface ProductCardMediaProps {
  image: string
  alt: string
  badge?: string
}

export const ProductCardMedia: FC<ProductCardMediaProps> = ({
  image,
  alt,
  badge,
}) => (
  <>
    {badge && (
      <Box sx={styles.badge}>
        <DiscountBadge label={badge} />
      </Box>
    )}
    <Box sx={styles.media}>
      <Box
        component="img"
        src={image}
        alt={alt}
        loading="lazy"
        sx={styles.image}
      />
    </Box>
  </>
)

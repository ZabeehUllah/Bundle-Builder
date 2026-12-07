import type { FC } from 'react'
import { Box } from '@mui/material'

import styles from './thumbnail.styles'

interface ThumbnailProps {
  src: string
}

/** A decorative product image: the line item next to it carries the name. */
export const Thumbnail: FC<ThumbnailProps> = ({ src }) => (
  <Box sx={styles.tile}>
    <Box component="img" src={src} alt="" loading="lazy" sx={styles.image} />
  </Box>
)

import type { FC } from 'react'
import { Box, Typography } from '@mui/material'

import { IconShipping } from '@/client/components/icons'
import { useBundle } from '../../hooks/use-bundle/use-bundle.hook'
import { PriceStack } from '@/client/components/price-stack/price-stack.component'
import styles from './shipping-row.styles'

export const ShippingRow: FC = () => {
  const { shipping } = useBundle().catalog

  return (
    <Box sx={styles.row}>
      <Box sx={styles.iconTile}>
        <IconShipping aria-hidden sx={styles.icon} />
      </Box>
      <Typography variant="lineItem" sx={styles.label}>
        {shipping.label}
      </Typography>
      <PriceStack
        tone="review"
        priceCents={shipping.priceCents}
        compareAtCents={shipping.compareAtCents}
      />
    </Box>
  )
}

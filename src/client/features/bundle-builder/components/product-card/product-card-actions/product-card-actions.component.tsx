import type { FC } from 'react'
import CheckIcon from '@mui/icons-material/Check'
import { Box, Button } from '@mui/material'

import { SELECTION_MODE } from '@/client/constants/catalog.constants'
import { PriceStack } from '@/client/components/price-stack/price-stack.component'
import { QuantityStepper } from '@/client/components/quantity-stepper/quantity-stepper.component'
import type { ProductCardActionsProps } from './product-card-actions.types'
import { getMaxQuantity, getMinQuantity } from '@/client/utils/quantity.utils'
import styles from './product-card-actions.styles'

export const ProductCardActions: FC<ProductCardActionsProps> = ({
  product,
  selectionMode,
  quantity,
  lineLabel,
  onQuantityChange,
  onToggleSelected,
}) => {
  const isChosen = quantity > 0

  return (
    <Box sx={styles.footer}>
      {selectionMode === SELECTION_MODE.SINGLE ? (
        <Button
          size="small"
          variant={isChosen ? 'contained' : 'outlined'}
          startIcon={isChosen ? <CheckIcon /> : undefined}
          aria-pressed={isChosen}
          onClick={onToggleSelected}
        >
          {isChosen ? 'Selected' : 'Select'}
        </Button>
      ) : (
        <QuantityStepper
          label={lineLabel}
          value={quantity}
          min={getMinQuantity(product)}
          max={getMaxQuantity(product)}
          onChange={onQuantityChange}
          appearance="filled"
        />
      )}
      <PriceStack
        priceCents={product.priceCents}
        compareAtCents={product.compareAtCents}
        billing={product.billing}
      />
    </Box>
  )
}

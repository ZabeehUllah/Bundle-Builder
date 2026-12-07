import { memo, type FC } from 'react'
import { Box, Typography } from '@mui/material'

import { useBundle } from '../../hooks/use-bundle/use-bundle.hook'
import { IconPlanReview } from '@/client/components/icons'
import { PriceStack } from '@/client/components/price-stack/price-stack.component'
import { ProductName } from '@/client/components/product-name/product-name.component'
import { QuantityStepper } from '@/client/components/quantity-stepper/quantity-stepper.component'
import { Thumbnail } from '@/client/components/thumbnail/thumbnail.component'
import type { ReviewLine } from '@/client/types/bundle.types'
import { getMaxQuantity, getMinQuantity } from '@/client/utils/quantity.utils'
import styles from './review-line-item.styles'

interface ReviewLineItemProps {
  line: ReviewLine
  adjustable: boolean
}

const ReviewLineItemBase: FC<ReviewLineItemProps> = ({ line, adjustable }) => {
  const { setQuantity } = useBundle()
  const { product, variant, quantity } = line
  const label = variant ? `${product.name} (${variant.label})` : product.name

  return (
    <Box component="li" sx={styles.row}>
      {adjustable ? (
        <Thumbnail src={variant?.image ?? product.image} />
      ) : (
        <IconPlanReview aria-hidden sx={styles.planIcon} />
      )}

      <Box sx={styles.details}>
        <Typography
          variant="lineItem"
          sx={adjustable ? undefined : styles.planName}
        >
          <ProductName product={product} />
        </Typography>
        {variant && (
          <Typography variant="caption2" sx={styles.variant}>
            {variant.label}
          </Typography>
        )}
      </Box>

      {adjustable && (
        <QuantityStepper
          label={label}
          value={quantity}
          min={Math.min(getMinQuantity(product), quantity)}
          max={getMaxQuantity(product)}
          onChange={(next) => setQuantity(product, variant?.id, next)}
        />
      )}

      <Box sx={styles.price}>
        <PriceStack
          tone="review"
          priceCents={line.totalCents}
          compareAtCents={line.compareAtTotalCents}
          billing={product.billing}
        />
      </Box>
    </Box>
  )
}

export const ReviewLineItem = memo(ReviewLineItemBase)

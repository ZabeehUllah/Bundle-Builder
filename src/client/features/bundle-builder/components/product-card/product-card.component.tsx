import { memo, type FC } from 'react'
import { Box } from '@mui/material'

import type { Product, SelectionMode } from '@/client/types/catalog.types'
import { VariantSelector } from '../variant-selector/variant-selector.component'
import { ProductCardActions } from './product-card-actions/product-card-actions.component'
import { ProductCardDetails } from './product-card-details/product-card-details.component'
import { ProductCardMedia } from './product-card-media/product-card-media.component'
import { useProductCard } from './use-product-card.hook'
import styles from './product-card.styles'

interface ProductCardProps {
  product: Product
  selectionMode: SelectionMode
}

const ProductCardBase: FC<ProductCardProps> = ({ product, selectionMode }) => {
  const {
    activeVariantId,
    quantity,
    isSelected,
    image,
    imageAlt,
    lineLabel,
    handleQuantityChange,
    handleToggleSelected,
    handleSelectVariant,
  } = useProductCard(product)

  return (
    <Box
      component="article"
      aria-label={product.name}
      sx={styles.card(isSelected)}
    >
      <ProductCardMedia image={image} alt={imageAlt} badge={product.badge} />

      <Box sx={styles.content}>
        <ProductCardDetails product={product} />

        {product.variants?.length ? (
          <VariantSelector
            productName={product.name}
            variants={product.variants}
            value={activeVariantId}
            onChange={handleSelectVariant}
          />
        ) : null}

        <ProductCardActions
          product={product}
          selectionMode={selectionMode}
          quantity={quantity}
          lineLabel={lineLabel}
          onQuantityChange={handleQuantityChange}
          onToggleSelected={handleToggleSelected}
        />
      </Box>
    </Box>
  )
}

export const ProductCard = memo(ProductCardBase)

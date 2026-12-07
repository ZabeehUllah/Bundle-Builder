import type { FC } from 'react'
import { Box } from '@mui/material'

import type { Product, SelectionMode } from '@/client/types/catalog.types'
import { ProductCard } from '../product-card/product-card.component'
import styles from './product-grid.styles'

interface ProductGridProps {
  products: Product[]
  selectionMode: SelectionMode
}

export const ProductGrid: FC<ProductGridProps> = ({
  products,
  selectionMode,
}) => (
  <Box sx={styles.grid}>
    {products.map((product) => (
      <Box key={product.id}>
        <ProductCard product={product} selectionMode={selectionMode} />
      </Box>
    ))}
  </Box>
)

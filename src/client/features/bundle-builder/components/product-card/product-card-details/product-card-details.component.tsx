import type { FC } from 'react'
import { Box, Link, Typography } from '@mui/material'

import { ProductName } from '@/client/components/product-name/product-name.component'
import { VisuallyHidden } from '@/client/components/visually-hidden/visually-hidden.component'
import type { Product } from '@/client/types/catalog.types'
import styles from './product-card-details.styles'

interface ProductCardDetailsProps {
  product: Pick<
    Product,
    | 'name'
    | 'nameHighlight'
    | 'required'
    | 'description'
    | 'learnMoreUrl'
    | 'compactText'
  >
}

export const ProductCardDetails: FC<ProductCardDetailsProps> = ({
  product,
}) => (
  <Box>
    <Typography
      variant="productTitle"
      sx={styles.title(product.compactText ?? false)}
    >
      <ProductName product={product} />
    </Typography>
    <Typography
      variant="body3"
      sx={styles.description(product.compactText ?? false)}
    >
      {product.description}{' '}
      {product.learnMoreUrl && (
        <Link href={product.learnMoreUrl} sx={styles.learnMore}>
          Learn More
          <VisuallyHidden> about {product.name}</VisuallyHidden>
        </Link>
      )}
    </Typography>
  </Box>
)

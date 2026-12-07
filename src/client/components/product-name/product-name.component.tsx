import type { FC } from 'react'
import { Box } from '@mui/material'

import type { Product } from '@/client/types/catalog.types'
import styles from './product-name.styles'

interface ProductNameProps {
  product: Pick<Product, 'name' | 'nameHighlight' | 'required'>
}

export const ProductName: FC<ProductNameProps> = ({ product }) => {
  const { name, nameHighlight, required } = product
  const highlightIndex = nameHighlight ? name.lastIndexOf(nameHighlight) : -1
  const suffix = required ? ' (Required)' : ''

  if (!nameHighlight || highlightIndex < 0) {
    return <>{`${name}${suffix}`}</>
  }

  return (
    <>
      <Box component="span" sx={styles.baseName}>
        {name.slice(0, highlightIndex)}
      </Box>
      <Box component="span" sx={styles.highlight}>
        {nameHighlight}
      </Box>
      {suffix}
    </>
  )
}

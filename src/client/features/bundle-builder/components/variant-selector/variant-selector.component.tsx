import type { FC } from 'react'
import { Box, ToggleButton, ToggleButtonGroup } from '@mui/material'

import type { VariantSelectorProps } from './variant-selector.types'
import styles from './variant-selector.styles'

export const VariantSelector: FC<VariantSelectorProps> = ({
  productName,
  variants,
  value,
  onChange,
}) => (
  <ToggleButtonGroup
    exclusive
    value={value ?? null}
    onChange={(_, next: string | null) => {
      if (next) {
        onChange(next)
      }
    }}
    aria-label={`${productName} colour`}
    sx={styles.group}
  >
    {variants.map((variant) => (
      <ToggleButton
        key={variant.id}
        value={variant.id}
        aria-label={variant.label}
        sx={styles.chip}
      >
        <Box component="img" src={variant.image} alt="" sx={styles.swatch} />
        {variant.label}
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
)

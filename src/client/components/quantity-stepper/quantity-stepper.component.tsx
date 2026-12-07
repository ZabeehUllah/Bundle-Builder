import { memo, type FC } from 'react'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import { Box, ButtonBase, Typography } from '@mui/material'

import styles from './quantity-stepper.styles'
import type { QuantityStepperProps } from './quantity-stepper.types'

const QuantityStepperBase: FC<QuantityStepperProps> = ({
  value,
  onChange,
  label,
  min = 0,
  max = Number.POSITIVE_INFINITY,
  appearance = 'outlined',
}) => (
  <Box
    role="group"
    aria-label={`Quantity of ${label}`}
    sx={styles.container(appearance)}
  >
    <ButtonBase
      aria-label={`Decrease quantity of ${label}`}
      disabled={value <= min}
      onClick={() => onChange(value - 1)}
      sx={styles.stepButton(appearance)}
    >
      <RemoveIcon />
    </ButtonBase>
    <Typography
      variant="stepperValue"
      component="output"
      aria-live="polite"
      sx={styles.value(appearance)}
    >
      {value}
    </Typography>
    <ButtonBase
      aria-label={`Increase quantity of ${label}`}
      disabled={value >= max}
      onClick={() => onChange(value + 1)}
      sx={styles.stepButton(appearance)}
    >
      <AddIcon />
    </ButtonBase>
  </Box>
)

export const QuantityStepper = memo(QuantityStepperBase)

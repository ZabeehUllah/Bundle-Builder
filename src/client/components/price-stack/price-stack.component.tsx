import type { FC } from 'react'
import { Box, Typography } from '@mui/material'

import { BILLING_TYPE } from '@/client/constants/catalog.constants'
import { useMoney } from '@/client/hooks/use-money/use-money.hook'
import type { PriceStackProps } from './price-stack.types'
import { VisuallyHidden } from '../visually-hidden/visually-hidden.component'
import styles, { TONE_VARIANTS } from './price-stack.styles'

export const PriceStack: FC<PriceStackProps> = ({
  priceCents,
  compareAtCents,
  billing,
  tone = 'card',
}) => {
  const formatMoney = useMoney()
  const suffix = billing === BILLING_TYPE.MONTHLY ? '/mo' : ''
  const hasDiscount =
    compareAtCents !== undefined && compareAtCents > priceCents
  const priceLabel =
    priceCents === 0 ? 'FREE' : `${formatMoney(priceCents)}${suffix}`

  return (
    <Box sx={styles.container(tone)}>
      {hasDiscount && (
        <Typography
          variant={TONE_VARIANTS[tone]}
          component="s"
          sx={styles.compareAtPrice(tone)}
        >
          <VisuallyHidden>Was </VisuallyHidden>
          {formatMoney(compareAtCents)}
          {suffix}
        </Typography>
      )}
      <Typography variant={TONE_VARIANTS[tone]} sx={styles.activePrice(tone)}>
        {hasDiscount && <VisuallyHidden>Now </VisuallyHidden>}
        {priceLabel}
      </Typography>
    </Box>
  )
}

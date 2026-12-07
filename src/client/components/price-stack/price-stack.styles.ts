import type { SxProps, Theme } from '@mui/material'
import { fontWeights } from '@/client/styles/tokens'
import { px } from '@/client/styles/utils/style.utils'
import type { PriceTone } from './price-stack.types'

// Figma: card prices are Regular with 3px between them; review prices put a Medium strike 10px
// from the SemiBold price.
const TONES: Record<
  PriceTone,
  { strike: string; price: string; strikeWeight: number; gap: string }
> = {
  card: {
    strike: 'sale.main',
    price: 'text.price',
    strikeWeight: fontWeights.regular,
    gap: px(3),
  },
  review: {
    strike: 'text.strike',
    price: 'primary.main',
    strikeWeight: fontWeights.medium,
    gap: px(10),
  },
}

export const TONE_VARIANTS = {
  card: 'priceCard',
  review: 'priceReview',
} as const satisfies Record<PriceTone, string>

const container = (tone: PriceTone): SxProps<Theme> => ({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  alignItems: 'baseline',
  columnGap: TONES[tone].gap,
  // Wrap between the two prices, never inside one (e.g. at the "/" of "/mo").
  '& > *': { whiteSpace: 'nowrap' },
})

const compareAtPrice = (tone: PriceTone): SxProps<Theme> => ({
  color: TONES[tone].strike,
  fontWeight: TONES[tone].strikeWeight,
})

const activePrice = (tone: PriceTone): SxProps<Theme> => ({
  color: TONES[tone].price,
})

export default {
  container,
  compareAtPrice,
  activePrice,
}

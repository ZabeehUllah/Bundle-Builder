import type { FC } from 'react'
import { Box, Button, Link, Typography } from '@mui/material'

import { useBundleSummary } from '../../hooks/use-bundle-summary/use-bundle-summary.hook'
import { useMoney } from '@/client/hooks/use-money/use-money.hook'
import { VisuallyHidden } from '@/client/components/visually-hidden/visually-hidden.component'
import { IconGuaranteeSeal } from '@/client/components/icons'
import styles from './order-summary.styles'

interface OrderSummaryProps {
  onCheckout: () => void
  onSave: () => void
}

export const OrderSummary: FC<OrderSummaryProps> = ({ onCheckout, onSave }) => {
  const { totals, isEmpty } = useBundleSummary()
  const formatMoney = useMoney()
  const hasSavings = totals.savingsCents > 0

  return (
    <Box>
      <Box sx={styles.totalsRow}>
        <Box sx={styles.sealWrapper}>
          <IconGuaranteeSeal sx={styles.seal} />
        </Box>
        <Box sx={styles.priceColumn}>
          {totals.financingMonthlyCents > 0 && (
            <Box component="span" sx={styles.financingChip}>
              as low as {formatMoney(totals.financingMonthlyCents)}/mo
            </Box>
          )}
          <Box sx={styles.totalRow}>
            {hasSavings && (
              <Typography
                variant="compareAtTotal"
                component="s"
                sx={styles.compareAtTotal}
              >
                <VisuallyHidden>Was </VisuallyHidden>
                {formatMoney(totals.compareAtTotalCents)}
              </Typography>
            )}
            <Typography variant="total" aria-live="polite" sx={styles.total}>
              <VisuallyHidden>Total </VisuallyHidden>
              {formatMoney(totals.totalCents)}
            </Typography>
          </Box>
        </Box>
      </Box>

      {hasSavings && (
        <Typography variant="savings" sx={styles.savings}>
          Congrats! You&apos;re saving {formatMoney(totals.savingsCents)} on
          your security bundle!
        </Typography>
      )}

      <Button
        fullWidth
        variant="contained"
        disabled={isEmpty}
        onClick={onCheckout}
        sx={styles.checkoutButton(hasSavings)}
      >
        Checkout
      </Button>

      <Box sx={styles.saveLinkWrapper}>
        <Link
          component="button"
          type="button"
          onClick={onSave}
          sx={styles.saveLink}
        >
          Save my system for later
        </Link>
      </Box>
    </Box>
  )
}

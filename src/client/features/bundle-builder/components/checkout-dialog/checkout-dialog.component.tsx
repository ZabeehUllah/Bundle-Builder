import type { FC } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material'

import { useBundleSummary } from '../../hooks/use-bundle-summary/use-bundle-summary.hook'
import { useMoney } from '@/client/hooks/use-money/use-money.hook'

interface CheckoutDialogProps {
  open: boolean
  onClose: () => void
}

export const CheckoutDialog: FC<CheckoutDialogProps> = ({ open, onClose }) => {
  const { totals } = useBundleSummary()
  const formatMoney = useMoney()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="checkout-dialog-title"
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle id="checkout-dialog-title">Ready to check out</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Your security system comes to{' '}
          <strong>{formatMoney(totals.totalCents)}</strong>, including shipping.
          Applicable taxes are calculated at payment, and you can review or
          change your system before you place your order.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained">
          Continue
        </Button>
      </DialogActions>
    </Dialog>
  )
}

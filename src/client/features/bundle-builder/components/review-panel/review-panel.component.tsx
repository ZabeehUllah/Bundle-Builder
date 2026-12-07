import { useState, type FC, type Ref } from 'react'
import { Alert, Box, Divider, Snackbar, Typography } from '@mui/material'

import { useBundle } from '../../hooks/use-bundle/use-bundle.hook'
import { Eyebrow } from '@/client/components/eyebrow/eyebrow.component'
import { REVIEW_PANEL_TITLE_ID } from '../../bundle-builder.constants'
import { CheckoutDialog } from '../checkout-dialog/checkout-dialog.component'
import { IconGuaranteeSeal } from '@/client/components/icons'
import { OrderSummary } from '../order-summary/order-summary.component'
import { ReviewGroups } from '../review-groups/review-groups.component'
import { ShippingRow } from '../shipping-row/shipping-row.component'
import {
  SAVE_MESSAGES,
  SAVE_STATUS,
  SNACKBAR_AUTO_HIDE_MS,
  type SaveStatus,
} from './review-panel.constants'
import styles from './review-panel.styles'

interface ReviewPanelProps {
  ref?: Ref<HTMLElement>
}

export const ReviewPanel: FC<ReviewPanelProps> = ({ ref }) => {
  const { catalog, saveSystem } = useBundle()
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>(SAVE_STATUS.IDLE)

  const handleSave = () =>
    setSaveStatus(saveSystem() ? SAVE_STATUS.SAVED : SAVE_STATUS.FAILED)
  const handleCloseSnackbar = () => setSaveStatus(SAVE_STATUS.IDLE)
  const hasSaveFailed = saveStatus === SAVE_STATUS.FAILED

  return (
    <Box
      ref={ref}
      component="aside"
      aria-labelledby={REVIEW_PANEL_TITLE_ID}
      tabIndex={-1}
      sx={styles.panel}
    >
      <Box sx={styles.header}>
        <Eyebrow>Review</Eyebrow>
        <Divider sx={styles.headerDivider} />
      </Box>

      <Box sx={styles.columns}>
        <Box>
          <Typography
            id={REVIEW_PANEL_TITLE_ID}
            variant="h2"
            component="h2"
            sx={styles.title}
          >
            Your security system
          </Typography>
          <Typography variant="body1" sx={styles.subtitle}>
            Review your personalized protection system designed to keep what
            matters most safe.
          </Typography>

          <ReviewGroups />
          <Divider sx={styles.shippingDivider} />
          <ShippingRow />
        </Box>

        <Box sx={styles.summaryColumn}>
          <Box sx={styles.guarantee}>
            <IconGuaranteeSeal sx={styles.guaranteeSeal} />
            <Box>
              <Typography
                variant="guaranteeTitle"
                component="p"
                sx={styles.title}
              >
                {catalog.guarantee.title}
              </Typography>
              <Typography variant="body1" sx={styles.guaranteeDescription}>
                {catalog.guarantee.description}
              </Typography>
            </Box>
          </Box>
          <OrderSummary
            onCheckout={() => setCheckoutOpen(true)}
            onSave={handleSave}
          />
        </Box>
      </Box>

      <CheckoutDialog
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />

      <Snackbar
        open={saveStatus !== SAVE_STATUS.IDLE}
        autoHideDuration={SNACKBAR_AUTO_HIDE_MS}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          variant="filled"
          severity={hasSaveFailed ? 'error' : 'success'}
          onClose={handleCloseSnackbar}
        >
          {hasSaveFailed ? SAVE_MESSAGES.FAILED : SAVE_MESSAGES.SAVED}
        </Alert>
      </Snackbar>
    </Box>
  )
}

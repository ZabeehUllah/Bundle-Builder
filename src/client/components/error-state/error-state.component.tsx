import type { FC } from 'react'
import { Alert, AlertTitle, Button } from '@mui/material'

interface ErrorStateProps {
  message: string
  onRetry?: () => void
}

export const ErrorState: FC<ErrorStateProps> = ({ message, onRetry }) => (
  <Alert
    severity="error"
    action={
      onRetry && (
        <Button color="inherit" size="small" onClick={onRetry}>
          Try again
        </Button>
      )
    }
  >
    <AlertTitle>We couldn&apos;t load the bundle builder</AlertTitle>
    {message}
  </Alert>
)

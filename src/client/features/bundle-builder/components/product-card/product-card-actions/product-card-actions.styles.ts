import type { SxProps, Theme } from '@mui/material'

const footer: SxProps<Theme> = {
  mt: 'auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 1,
  // The button / stepper and the price always share one row. The control keeps its size; when
  // space runs out the price shrinks instead, so its own wrap stacks the old price over the new.
  '& > :first-child': { flexShrink: 0 },
  '& > :last-child': { minWidth: 0, ml: 'auto' },
}

export default {
  footer,
}

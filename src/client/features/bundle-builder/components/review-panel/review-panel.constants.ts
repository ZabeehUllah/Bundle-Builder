export const SAVE_STATUS = {
  IDLE: 'idle',
  SAVED: 'saved',
  FAILED: 'failed',
} as const

export type SaveStatus = (typeof SAVE_STATUS)[keyof typeof SAVE_STATUS]

export const SNACKBAR_AUTO_HIDE_MS = 4000

export const SAVE_MESSAGES = {
  SAVED: "Your system is saved. We'll restore it when you come back.",
  FAILED:
    "We couldn't save your system. Please check your browser's storage settings.",
} as const

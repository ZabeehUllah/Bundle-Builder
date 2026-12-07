export const SAVED_SYSTEM_STORAGE_KEY = 'bundle-builder:system'

export const SAVED_SYSTEM_SCHEMA_VERSION = 1

export const REVIEW_PANEL_TITLE_ID = 'review-title'

export const getStepSectionId = (stepId: string) => `step-${stepId}`
export const getStepHeaderId = (stepId: string) => `step-${stepId}-header`
export const getStepPanelId = (stepId: string) => `step-${stepId}-panel`

export const BUNDLE_ACTION = {
  SET_QUANTITIES: 'setQuantities',
  SELECT_VARIANT: 'selectVariant',
} as const

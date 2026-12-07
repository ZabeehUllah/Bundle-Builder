import type { FC } from 'react'
import type { SvgIconProps } from '@mui/material'

import {
  IconStepCamera,
  IconStepExtraProtection,
  IconStepPlan,
  IconStepSensors,
} from '@/client/components/icons'
import { STEP_ICON } from '@/client/constants/catalog.constants'
import type { StepIconName } from '@/client/types/catalog.types'

export const STEP_ICONS: Record<StepIconName, FC<SvgIconProps>> = {
  [STEP_ICON.CAMERA]: IconStepCamera,
  [STEP_ICON.PLAN]: IconStepPlan,
  [STEP_ICON.SENSORS]: IconStepSensors,
  [STEP_ICON.EXTRA_PROTECTION]: IconStepExtraProtection,
}

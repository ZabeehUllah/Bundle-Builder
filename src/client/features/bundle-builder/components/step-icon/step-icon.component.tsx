import type { FC } from 'react'
import type { SvgIconProps } from '@mui/material'

import type { StepIconName } from '@/client/types/catalog.types'
import { STEP_ICONS } from './step-icon.constants'

interface StepIconProps extends SvgIconProps {
  name: StepIconName
}

export const StepIcon: FC<StepIconProps> = ({ name, ...props }) => {
  const Icon = STEP_ICONS[name]
  return <Icon aria-hidden {...props} />
}

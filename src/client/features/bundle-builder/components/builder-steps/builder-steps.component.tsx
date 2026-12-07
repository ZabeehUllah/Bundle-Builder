import { type FC } from 'react'
import { Stack } from '@mui/material'

import useBuilderSteps from './use-builder-steps.hook'
import { BuilderStep } from '../builder-step/builder-step.component'
import { countSelectedProducts } from '@/client/utils/selection.utils'
import { LAST_STEP_NEXT_LABEL } from './builder-steps.constants'

interface BuilderStepsProps {
  onComplete: () => void
}

export const BuilderSteps: FC<BuilderStepsProps> = ({ onComplete }) => {
  const {
    expandedId,
    toggle,
    steps,
    state,
    productsByStep,
    goToStep,
    handleEntered,
  } = useBuilderSteps({ onComplete })

  return (
    // No gap between steps: each step's own top padding spaces them, so opening one never
    // shifts its header (see builder-step.styles.ts).
    <Stack component="div" aria-label="Build your system">
      {steps.map((step, index) => {
        const stepProducts = productsByStep.get(step.id) ?? []
        const nextStep = steps[index + 1]
        return (
          <BuilderStep
            key={step.id}
            step={step}
            index={index}
            totalSteps={steps.length}
            products={stepProducts}
            selectedCount={countSelectedProducts(
              stepProducts,
              state.quantities,
            )}
            expanded={expandedId === step.id}
            nextLabel={
              nextStep ? `Next: ${nextStep.title}` : LAST_STEP_NEXT_LABEL
            }
            onToggle={toggle}
            onNext={() => goToStep(index + 1)}
            onEntered={handleEntered}
          />
        )
      })}
    </Stack>
  )
}

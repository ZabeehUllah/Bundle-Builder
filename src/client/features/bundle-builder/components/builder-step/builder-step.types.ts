import type { Product, Step } from '@/client/types/catalog.types'

export interface BuilderStepProps {
  step: Step
  index: number
  totalSteps: number
  products: Product[]
  selectedCount: number
  expanded: boolean
  nextLabel: string
  onToggle: (stepId: string) => void
  onNext: () => void
  onEntered?: (stepId: string) => void
}

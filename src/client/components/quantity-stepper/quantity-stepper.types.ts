export type QuantityStepperAppearance = 'outlined' | 'filled'

export interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  label: string
  min?: number
  max?: number
  appearance?: QuantityStepperAppearance
}

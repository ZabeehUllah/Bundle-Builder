import type { z } from 'zod'
import type {
  BILLING_TYPE,
  SELECTION_MODE,
  STEP_ICON,
} from '../constants/catalog.constants'
import type {
  catalogSchema,
  productSchema,
  productVariantSchema,
  shippingSchema,
  stepSchema,
} from '../schemas/catalog.schema'

export type Cents = number

export type BillingType = (typeof BILLING_TYPE)[keyof typeof BILLING_TYPE]
export type SelectionMode = (typeof SELECTION_MODE)[keyof typeof SELECTION_MODE]
export type StepIconName = (typeof STEP_ICON)[keyof typeof STEP_ICON]

export type ProductVariant = z.infer<typeof productVariantSchema>
export type Product = z.infer<typeof productSchema>
export type Step = z.infer<typeof stepSchema>
export type Shipping = z.infer<typeof shippingSchema>
export type Catalog = z.infer<typeof catalogSchema>

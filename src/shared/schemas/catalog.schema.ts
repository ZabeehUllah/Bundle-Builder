import { z } from 'zod'
import {
  BILLING_TYPE,
  SELECTION_MODE,
  STEP_ICON,
} from '../constants/catalog.constants'

const id = z.string().min(1)
const cents = z.number().int().nonnegative()
const quantity = z.number().int().nonnegative()

export const productVariantSchema = z.object({
  id,
  label: z.string().min(1),
  image: z.string().min(1),
  initialQuantity: quantity.optional(),
})

export const productSchema = z
  .object({
    id,
    stepId: id,
    category: id,
    name: z.string().min(1),
    nameHighlight: z.string().optional(),
    required: z.boolean().optional(),
    description: z.string(),
    /** Smaller card text on the one-row desktop layout, for a long name (Figma: the floodlight). */
    compactText: z.boolean().optional(),
    learnMoreUrl: z.string().optional(),
    image: z.string().min(1),
    badge: z.string().optional(),
    priceCents: cents,
    compareAtCents: cents.optional(),
    billing: z.enum(BILLING_TYPE),
    minQuantity: quantity.optional(),
    maxQuantity: quantity.optional(),
    initialQuantity: quantity.optional(),
    variants: z.array(productVariantSchema).min(1).optional(),
  })
  .refine(
    (product) =>
      (product.minQuantity ?? 0) <= (product.maxQuantity ?? Infinity),
    {
      message: 'minQuantity must not exceed maxQuantity',
      path: ['minQuantity'],
    },
  )

export const stepSchema = z.object({
  id,
  title: z.string().min(1),
  icon: z.enum(STEP_ICON),
  selection: z.enum(SELECTION_MODE),
})

const reviewGroupSchema = z.object({
  category: id,
  label: z.string().min(1),
})

export const shippingSchema = z.object({
  label: z.string().min(1),
  priceCents: cents,
  compareAtCents: cents.optional(),
})

const guaranteeSchema = z.object({
  title: z.string().min(1),
  description: z.string(),
})

export const catalogSchema = z
  .object({
    currency: z.string().length(3),
    locale: z.string().min(1),
    financingMonths: z.number().int().positive(),
    steps: z.array(stepSchema).min(1),
    reviewGroups: z.array(reviewGroupSchema),
    products: z.array(productSchema),
    shipping: shippingSchema,
    guarantee: guaranteeSchema,
  })
  .superRefine((catalog, ctx) => {
    const stepIds = new Set(catalog.steps.map((step) => step.id))
    const categories = new Set(
      catalog.reviewGroups.map((group) => group.category),
    )
    const productIds = new Set<string>()

    catalog.products.forEach((product, index) => {
      if (productIds.has(product.id)) {
        ctx.addIssue({
          code: 'custom',
          message: `Duplicate product id "${product.id}"`,
          path: ['products', index, 'id'],
        })
      }
      productIds.add(product.id)

      if (!stepIds.has(product.stepId)) {
        ctx.addIssue({
          code: 'custom',
          message: `Unknown stepId "${product.stepId}"`,
          path: ['products', index, 'stepId'],
        })
      }
      if (!categories.has(product.category)) {
        ctx.addIssue({
          code: 'custom',
          message: `No review group for category "${product.category}"`,
          path: ['products', index, 'category'],
        })
      }
    })
  })

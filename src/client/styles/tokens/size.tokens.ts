export const sizes = {
  icon: {
    xs: 14,
  },
  stepper: {
    button: 20,
    // Figma review stepper: 72px wide, buttons pushed to the ends.
    reviewWidth: 72,
    valueMinWidth: 20,
  },
  chip: {
    height: 26,
    minWidth: 65,
    swatch: 22,
  },
  button: {
    large: 48,
    medium: 39,
  },
  thumbnail: { xs: 32, xl: 41 },
  shippingIcon: { xs: 24, xl: 29 },
  planReviewIcon: 31,
  stepIcon: 30,
  seal: {
    sm: 64,
    lg: 131,
  },
  financingChip: {
    height: 27,
  },
  reviewPrice: {
    minWidth: 64,
    // Figma: 101px price column + the 4px its 16px gap adds over the row gap.
    minWidthWide: 105,
  },
  productMedia: {
    width: { xs: 80, sm: 96 },
    stackedHeight: 120,
  },
  badgeOffset: 8,
} as const

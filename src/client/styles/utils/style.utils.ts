import { durations, easings } from '../tokens'

export const px = (value: number) => `${value}px`

export const transition = (
  properties: string[],
  duration: number = durations.base,
) =>
  properties
    .map((property) => `${property} ${duration}ms ${easings.standard}`)
    .join(', ')

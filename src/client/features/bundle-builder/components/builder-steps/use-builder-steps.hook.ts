import { useBundle } from '../../hooks/use-bundle/use-bundle.hook'
import { useAccordion } from '@/client/hooks/use-accordion/use-accordion.hook'
import { useMemo, useRef } from 'react'
import type { Product } from '@/client/types/catalog.types'
import { getStepSectionId } from '../../bundle-builder.constants'
import { REDUCED_MOTION_QUERY } from './builder-steps.constants'

const useBuilderSteps = ({ onComplete }: { onComplete: () => void }) => {
  const { catalog, state } = useBundle()
  const { steps, products } = catalog
  const { expandedId, toggle, open } = useAccordion(steps[0]?.id ?? null)

  const pendingScrollId = useRef<string | null>(null)

  const productsByStep = useMemo(() => {
    const map = new Map<string, Product[]>()
    for (const product of products) {
      map.set(product.stepId, [...(map.get(product.stepId) ?? []), product])
    }
    return map
  }, [products])

  const goToStep = (index: number) => {
    const next = steps[index]
    if (!next) {
      open(null)
      onComplete()
      return
    }
    pendingScrollId.current = next.id
    open(next.id)
  }

  const handleEntered = (stepId: string) => {
    if (pendingScrollId.current !== stepId) {
      return
    }
    pendingScrollId.current = null
    const reduceMotion =
      window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false
    document.getElementById(getStepSectionId(stepId))?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return {
    expandedId,
    state,
    steps,
    toggle,
    productsByStep,
    goToStep,
    handleEntered,
  }
}

export default useBuilderSteps

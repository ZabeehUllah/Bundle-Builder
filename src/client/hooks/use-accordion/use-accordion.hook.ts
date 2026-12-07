import { useCallback, useState } from 'react'

export const useAccordion = (initialId: string | null = null) => {
  const [expandedId, setExpandedId] = useState<string | null>(initialId)

  const toggle = useCallback((id: string) => {
    setExpandedId((current) => (current === id ? null : id))
  }, [])

  const open = useCallback((id: string | null) => setExpandedId(id), [])

  return { expandedId, toggle, open }
}

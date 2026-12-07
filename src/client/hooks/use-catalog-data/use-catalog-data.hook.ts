import { useContext } from 'react'
import { CatalogContext } from '@/client/context/catalog.context'
import type { Catalog } from '@/client/types/catalog.types'

export const useCatalogData = (): Catalog => {
  const catalog = useContext(CatalogContext)
  if (!catalog) {
    throw new Error(
      'useCatalogData must be used within a <CatalogContext.Provider>',
    )
  }
  return catalog
}

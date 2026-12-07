import { createContext } from 'react'
import type { Catalog } from '@/client/types/catalog.types'

export const CatalogContext = createContext<Catalog | null>(null)

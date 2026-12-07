import type { CATALOG_STATUS } from '@/client/constants/catalog.constants'
import type { Catalog } from '@/shared/types/catalog.types'

// The catalog's shape is shared with the server (`src/shared`). Only client state lives here.
export type * from '@/shared/types/catalog.types'

export type CatalogState =
  | { status: typeof CATALOG_STATUS.LOADING; data: null; error: null }
  | { status: typeof CATALOG_STATUS.SUCCESS; data: Catalog; error: null }
  | { status: typeof CATALOG_STATUS.ERROR; data: null; error: string }

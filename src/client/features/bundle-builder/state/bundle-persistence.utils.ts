import type { Catalog } from '@/client/types/catalog.types'
import type { BundleState } from '@/client/types/bundle.types'
import { readStorage, writeStorage } from '@/client/utils/storage.utils'
import {
  SAVED_SYSTEM_SCHEMA_VERSION,
  SAVED_SYSTEM_STORAGE_KEY,
} from '../bundle-builder.constants'
import { sanitizeState } from './bundle-state.utils'

interface SavedSystem {
  version: number
  savedAt: string
  state: BundleState
}

export const saveSystem = (state: BundleState): boolean =>
  writeStorage(SAVED_SYSTEM_STORAGE_KEY, {
    version: SAVED_SYSTEM_SCHEMA_VERSION,
    savedAt: new Date().toISOString(),
    state,
  } satisfies SavedSystem)

export const loadSavedSystem = (catalog: Catalog): BundleState | null => {
  const saved = readStorage<SavedSystem>(SAVED_SYSTEM_STORAGE_KEY)
  if (
    !saved ||
    saved.version !== SAVED_SYSTEM_SCHEMA_VERSION ||
    typeof saved.state !== 'object'
  ) {
    return null
  }
  return sanitizeState(saved.state, catalog)
}

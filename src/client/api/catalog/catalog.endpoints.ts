import { httpClient } from '../utils/http-client.utils'
import { API_ENDPOINTS } from '@/client/constants/common.constants'
import type { Catalog } from '@/client/types/catalog.types'

export const fetchCatalog = async (signal?: AbortSignal): Promise<Catalog> => {
  const { data } = await httpClient.get<Catalog>(API_ENDPOINTS.CATALOG, {
    signal,
  })
  return data
}

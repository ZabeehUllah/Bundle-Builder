import { useCallback, useEffect, useState } from 'react'
import { CATALOG_STATUS } from '@/client/constants/catalog.constants'
import { fetchCatalog } from '@/client/api/catalog/catalog.endpoints'
import { getErrorMessage } from '@/client/api/utils/error.utils'
import type { CatalogState } from '@/client/types/catalog.types'

const LOADING_STATE: CatalogState = {
  status: CATALOG_STATUS.LOADING,
  data: null,
  error: null,
}

export const useCatalog = () => {
  const [state, setState] = useState<CatalogState>(LOADING_STATE)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchCatalog(controller.signal)
      .then((data) =>
        setState({ status: CATALOG_STATUS.SUCCESS, data, error: null }),
      )
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return
        }
        setState({
          status: CATALOG_STATUS.ERROR,
          data: null,
          error: getErrorMessage(error),
        })
      })

    return () => controller.abort()
  }, [attempt])

  const retry = useCallback(() => {
    setState(LOADING_STATE)
    setAttempt((value) => value + 1)
  }, [])

  return { ...state, retry }
}

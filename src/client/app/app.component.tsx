import type { FC } from 'react'
import { Container } from '@mui/material'

import { CATALOG_STATUS } from '../constants/catalog.constants'
import { CatalogContext } from '../context/catalog.context'
import { ErrorState } from '../components/error-state/error-state.component'
import { LoadingState } from '../components/loading-state/loading-state.component'
import { BundleProvider } from '../features/bundle-builder/context/bundle-provider.component'
import { useCatalog } from '../hooks/use-catalog/use-catalog.hook'
import BundleBuilderPage from '../pages/bundle-builder/bundle-builder.page'
import styles from './app.styles'

const App: FC = () => {
  const catalog = useCatalog()

  if (catalog.status !== CATALOG_STATUS.SUCCESS) {
    return (
      <Container maxWidth={false} sx={styles.statusContainer}>
        {catalog.status === CATALOG_STATUS.LOADING ? (
          <LoadingState />
        ) : (
          <ErrorState message={catalog.error} onRetry={catalog.retry} />
        )}
      </Container>
    )
  }

  return (
    <CatalogContext.Provider value={catalog.data}>
      <BundleProvider catalog={catalog.data}>
        <BundleBuilderPage />
      </BundleProvider>
    </CatalogContext.Provider>
  )
}

export default App

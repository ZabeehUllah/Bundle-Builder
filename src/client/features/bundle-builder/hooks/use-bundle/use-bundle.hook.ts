import { useContext } from 'react'
import {
  BundleContext,
  type BundleContextValue,
} from '../../context/bundle.context'

export const useBundle = (): BundleContextValue => {
  const context = useContext(BundleContext)
  if (!context) {
    throw new Error('useBundle must be used within a <BundleProvider>')
  }
  return context
}

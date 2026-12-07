import { Component, type ErrorInfo, type ReactNode } from 'react'

import { ErrorState } from '../error-state/error-state.component'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorState
          message="An unexpected error occurred. Reloading the page usually fixes it."
          onRetry={() => window.location.reload()}
        />
      )
    }
    return this.props.children
  }
}

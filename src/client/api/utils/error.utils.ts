import { AxiosError } from 'axios'

interface ApiErrorResponse {
  status?: string
  message?: string
}

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    const serverMessage = (error.response?.data as ApiErrorResponse | undefined)
      ?.message
    if (serverMessage) {
      return serverMessage
    }
    if (error.code === AxiosError.ECONNABORTED) {
      return 'The request timed out. Please try again.'
    }
    if (!error.response) {
      return 'We could not reach the server. Check your connection and try again.'
    }
  }
  return 'Something went wrong. Please try again.'
}

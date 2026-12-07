import axios from 'axios'
import {
  API_TIMEOUT_MS,
  DEFAULT_API_BASE_URL,
} from '@/client/constants/common.constants'

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: { Accept: 'application/json' },
})

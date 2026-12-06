import { API_BASE_URL } from '../config'
import { store } from '../store/index'

export interface RequestOptions {
  /** A path such as '/products' (added to API_BASE_URL) or a full https:// URL. */
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  /** GET: sent as the query string. POST and PUT: sent as the JSON body. */
  data?: WechatMiniprogram.IAnyObject
  /** Send the logged-in user's token in the Authorization header. */
  auth?: boolean
}

/** An Error that also carries the HTTP status (0 when the server was never reached). */
export interface ApiError extends Error {
  statusCode: number
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof Error && typeof (error as ApiError).statusCode === 'number'
}

function apiError(message: string, statusCode: number): ApiError {
  const error = new Error(message) as ApiError
  error.statusCode = statusCode
  return error
}

/**
 * Promise wrapper around wx.request, the HTTP client of a miniapp.
 * There is no fetch or XMLHttpRequest: the host app sends the request for you.
 */
export function request<T>(options: RequestOptions): Promise<T> {
  const { url, method = 'GET', data, auth = false } = options
  const header: Record<string, string> = { 'content-type': 'application/json' }
  const { token } = store.getState()
  if (auth && token) {
    header.Authorization = `Bearer ${token}`
  }

  return new Promise<T>((resolve, reject) => {
    wx.request({
      url: url.indexOf('https://') === 0 ? url : API_BASE_URL + url,
      method,
      data,
      header,
      timeout: 15000,
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data as T)
          return
        }
        const body = res.data as { message?: string } | null
        const message =
          body && typeof body === 'object' && body.message
            ? body.message
            : `Request failed (${res.statusCode})`
        reject(apiError(message, res.statusCode))
      },
      fail(err) {
        reject(apiError(err.errMsg || 'Network error', 0))
      }
    })
  })
}

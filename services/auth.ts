import { request } from '../utils/request'
import type { LoginResponse, User } from './types'

/** POST /auth/login. Returns the user plus an access token. */
export function login(username: string, password: string): Promise<LoginResponse> {
  return request<LoginResponse>({
    url: '/auth/login',
    method: 'POST',
    data: { username, password, expiresInMins: 60 }
  })
}

/** GET /auth/me. Needs the token, so it is sent with auth: true. */
export function getMe(): Promise<User> {
  return request<User>({ url: '/auth/me', auth: true })
}

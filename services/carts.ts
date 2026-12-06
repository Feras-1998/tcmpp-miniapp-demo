import { request } from '../utils/request'
import type { CartItem } from '../store/index'
import type { CheckoutResponse } from './types'

/**
 * POST /carts/add. DummyJSON only simulates this: it returns the totals but stores nothing.
 */
export function checkout(userId: number, items: CartItem[]): Promise<CheckoutResponse> {
  return request<CheckoutResponse>({
    url: '/carts/add',
    method: 'POST',
    data: {
      userId,
      products: items.map((item) => ({ id: item.id, quantity: item.quantity }))
    }
  })
}

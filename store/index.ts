/**
 * Shared state for the whole miniapp: the logged-in user and the cart.
 * Any page can read it, change it through the actions below, and subscribe to changes
 * (see store/connect.ts). It is saved to local storage so it survives a restart.
 */
import { Store } from './store'
import type { Product, User } from '../services/types'

export interface CartItem {
  id: number
  title: string
  price: number
  thumbnail: string
  quantity: number
}

export interface AppState {
  token: string | null
  user: User | null
  cart: CartItem[]
}

const STORAGE_KEY = 'mini-shop-state'

function loadState(): AppState {
  const initial: AppState = { token: null, user: null, cart: [] }
  try {
    const saved: Partial<AppState> | '' = wx.getStorageSync(STORAGE_KEY)
    if (!saved) {
      return initial
    }
    return {
      token: saved.token || null,
      user: saved.user || null,
      cart: Array.isArray(saved.cart) ? saved.cart : []
    }
  } catch {
    return initial
  }
}

export const store = new Store<AppState>(loadState())

// Persist every change.
store.subscribe((state) => {
  wx.setStorage({ key: STORAGE_KEY, data: state })
})

// ----- Actions: the only places that change the state -----

export const cartActions = {
  add(product: Pick<Product, 'id' | 'title' | 'price' | 'thumbnail'>, quantity = 1): void {
    const { cart } = store.getState()
    const existing = cart.find((item) => item.id === product.id)
    const next = existing
      ? cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        )
      : cart.concat({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity
        })
    store.setState({ cart: next })
  },

  setQuantity(id: number, quantity: number): void {
    const cart = store.getState().cart.map((item) => (item.id === id ? { ...item, quantity } : item))
    store.setState({ cart })
  },

  remove(id: number): void {
    store.setState({ cart: store.getState().cart.filter((item) => item.id !== id) })
  },

  clear(): void {
    store.setState({ cart: [] })
  }
}

export const authActions = {
  login(token: string, user: User): void {
    store.setState({ token, user })
  },

  updateUser(user: User): void {
    store.setState({ user })
  },

  logout(): void {
    store.setState({ token: null, user: null })
  }
}

// ----- Selectors: values computed from the state -----

export function selectCartCount(state: AppState): number {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0)
}

export function selectCartTotal(state: AppState): number {
  return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

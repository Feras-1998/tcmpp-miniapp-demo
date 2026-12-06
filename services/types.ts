// Shapes of the DummyJSON responses this demo uses. Docs: https://dummyjson.com/docs

export interface Review {
  rating: number
  comment: string
  date: string
  reviewerName: string
}

export interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand?: string
  thumbnail: string
  images: string[]
  reviews?: Review[]
}

/** The fields the list endpoints return when called with ?select=... */
export type ProductSummary = Pick<
  Product,
  'id' | 'title' | 'price' | 'discountPercentage' | 'rating' | 'stock' | 'thumbnail'
>

export interface ProductPage {
  products: ProductSummary[]
  total: number
  skip: number
  limit: number
}

export interface Category {
  slug: string
  name: string
  url: string
}

export interface User {
  id: number
  username: string
  email: string
  firstName: string
  lastName: string
  image: string
}

export interface LoginResponse extends User {
  accessToken: string
  refreshToken: string
}

export interface CheckoutResponse {
  id: number
  total: number
  discountedTotal: number
  totalProducts: number
  totalQuantity: number
}

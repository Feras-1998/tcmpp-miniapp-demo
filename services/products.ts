import { PAGE_SIZE } from '../config'
import { request } from '../utils/request'
import type { Category, Product, ProductPage } from './types'

// Ask only for the fields the list shows: smaller responses and smaller setData calls.
const LIST_FIELDS = 'title,price,discountPercentage,rating,stock,thumbnail'

/** One page of products, optionally in one category. GET /products or /products/category/:slug */
export function getProducts(skip: number, category?: string): Promise<ProductPage> {
  return request<ProductPage>({
    url: category ? `/products/category/${category}` : '/products',
    data: { limit: PAGE_SIZE, skip, select: LIST_FIELDS }
  })
}

/** Search by keyword. GET /products/search?q=... */
export function searchProducts(keyword: string, skip: number): Promise<ProductPage> {
  return request<ProductPage>({
    url: '/products/search',
    data: { q: keyword, limit: PAGE_SIZE, skip, select: LIST_FIELDS }
  })
}

/** One product with all its images and reviews. GET /products/:id */
export function getProduct(id: number): Promise<Product> {
  return request<Product>({ url: `/products/${id}` })
}

/** All product categories. GET /products/categories */
export function getCategories(): Promise<Category[]> {
  return request<Category[]>({ url: '/products/categories' })
}

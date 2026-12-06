/**
 * App-wide constants.
 * DummyJSON is a free fake REST API used here as the "backend": https://dummyjson.com/docs
 * On a real device, this domain must be in the miniapp's request domain allow-list (TCSAS console).
 */
export const API_BASE_URL = 'https://dummyjson.com'

/** Products loaded per page on the home list. */
export const PAGE_SIZE = 10

/** A demo account that DummyJSON accepts on POST /auth/login. */
export const DEMO_USER = { username: 'emilys', password: 'emilyspass' }

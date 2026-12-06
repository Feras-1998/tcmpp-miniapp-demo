"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEMO_USER = exports.PAGE_SIZE = exports.API_BASE_URL = void 0;
/**
 * App-wide constants.
 * DummyJSON is a free fake REST API used here as the "backend": https://dummyjson.com/docs
 * On a real device, this domain must be in the miniapp's request domain allow-list (TCSAS console).
 */
exports.API_BASE_URL = 'https://dummyjson.com';
/** Products loaded per page on the home list. */
exports.PAGE_SIZE = 10;
/** A demo account that DummyJSON accepts on POST /auth/login. */
exports.DEMO_USER = { username: 'emilys', password: 'emilyspass' };

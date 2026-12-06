"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProducts = getProducts;
exports.searchProducts = searchProducts;
exports.getProduct = getProduct;
exports.getCategories = getCategories;
const config_1 = require("../config");
const request_1 = require("../utils/request");
// Ask only for the fields the list shows: smaller responses and smaller setData calls.
const LIST_FIELDS = 'title,price,discountPercentage,rating,stock,thumbnail';
/** One page of products, optionally in one category. GET /products or /products/category/:slug */
function getProducts(skip, category) {
    return (0, request_1.request)({
        url: category ? `/products/category/${category}` : '/products',
        data: { limit: config_1.PAGE_SIZE, skip, select: LIST_FIELDS }
    });
}
/** Search by keyword. GET /products/search?q=... */
function searchProducts(keyword, skip) {
    return (0, request_1.request)({
        url: '/products/search',
        data: { q: keyword, limit: config_1.PAGE_SIZE, skip, select: LIST_FIELDS }
    });
}
/** One product with all its images and reviews. GET /products/:id */
function getProduct(id) {
    return (0, request_1.request)({ url: `/products/${id}` });
}
/** All product categories. GET /products/categories */
function getCategories() {
    return (0, request_1.request)({ url: '/products/categories' });
}

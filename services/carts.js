"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkout = checkout;
const request_1 = require("../utils/request");
/**
 * POST /carts/add. DummyJSON only simulates this: it returns the totals but stores nothing.
 */
function checkout(userId, items) {
    return (0, request_1.request)({
        url: '/carts/add',
        method: 'POST',
        data: {
            userId,
            products: items.map((item) => ({ id: item.id, quantity: item.quantity }))
        }
    });
}

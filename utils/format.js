"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatPrice = formatPrice;
exports.priceBeforeDiscount = priceBeforeDiscount;
exports.formatTime = formatTime;
exports.toProductCard = toProductCard;
/** 12.5 -> "$12.50" */
function formatPrice(value) {
    return `$${value.toFixed(2)}`;
}
/** Price before the discount: 90 at 10% off -> 100 */
function priceBeforeDiscount(price, discountPercentage) {
    return price / (1 - discountPercentage / 100);
}
/** A Date -> "14:05:09" */
function formatTime(date) {
    const pad = (n) => (n < 10 ? `0${n}` : String(n));
    return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}
/**
 * Build display strings in JS before setData. WXML expressions cannot call
 * JS functions such as toFixed, so templates should get values ready to print.
 */
function toProductCard(product) {
    return Object.assign(Object.assign({}, product), { priceText: formatPrice(product.price), originalPriceText: product.discountPercentage >= 1
            ? formatPrice(priceBeforeDiscount(product.price, product.discountPercentage))
            : '' });
}

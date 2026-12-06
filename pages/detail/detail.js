"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Product detail, opened with wx.navigateTo('/pages/detail/detail?id=5').
 * Shows: URL parameters, loading one item, swiper and image preview,
 * a controlled component (quantity-stepper), writing to the shared store,
 * and switchTab to jump to a tab page.
 */
const products_1 = require("../../services/products");
const index_1 = require("../../store/index");
const connect_1 = require("../../store/connect");
const format_1 = require("../../utils/format");
const ui_1 = require("../../utils/ui");
Page({
    data: {
        product: null,
        priceText: '',
        originalPriceText: '',
        reviews: [],
        quantity: 1,
        inCart: 0, // from the shared store
        loading: true
    },
    productId: 0,
    unsubscribe: null,
    onLoad(query) {
        this.productId = Number(query.id);
        // Keep "n in cart" up to date, even when the cart changes on another page.
        this.unsubscribe = (0, connect_1.connect)(this, (state) => {
            const item = state.cart.find((cartItem) => cartItem.id === this.productId);
            return { inCart: item ? item.quantity : 0 };
        });
        this.load();
    },
    onUnload() {
        if (this.unsubscribe) {
            this.unsubscribe();
        }
    },
    async load() {
        wx.showLoading({ title: 'Loading' });
        try {
            const product = await (0, products_1.getProduct)(this.productId);
            this.setData({
                product,
                priceText: (0, format_1.formatPrice)(product.price),
                originalPriceText: product.discountPercentage >= 1
                    ? (0, format_1.formatPrice)((0, format_1.priceBeforeDiscount)(product.price, product.discountPercentage))
                    : '',
                reviews: (product.reviews || []).map((review, index) => (Object.assign(Object.assign({}, review), { key: index, stars: '★'.repeat(Math.round(review.rating)) }))),
                loading: false
            });
            wx.setNavigationBarTitle({ title: product.title });
            wx.hideLoading();
        }
        catch (error) {
            wx.hideLoading();
            this.setData({ loading: false });
            (0, ui_1.showError)(error);
        }
    },
    onQuantityChange(e) {
        this.setData({ quantity: e.detail.value });
    },
    onPreview(e) {
        const { product } = this.data;
        if (product) {
            wx.previewImage({ current: e.currentTarget.dataset.url, urls: product.images });
        }
    },
    addToCart() {
        const { product, quantity } = this.data;
        if (!product) {
            return;
        }
        index_1.cartActions.add(product, quantity);
        wx.showToast({ title: `Added ${quantity} to cart`, icon: 'success' });
    },
    buyNow() {
        const { product, quantity } = this.data;
        if (!product) {
            return;
        }
        index_1.cartActions.add(product, quantity);
        // Tab pages can only be opened with switchTab. It also closes the non-tab pages.
        wx.switchTab({ url: '/pages/cart/cart' });
    }
});

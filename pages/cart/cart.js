"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Cart tab. Everything on screen comes from the shared store, so items added on
 * Home or Detail appear here, and the tab badge stays in sync.
 * Shows: connect() to the store, store actions, wx.showModal, a POST request,
 * and navigating to login when the user must sign in first.
 */
const carts_1 = require("../../services/carts");
const index_1 = require("../../store/index");
const connect_1 = require("../../store/connect");
const format_1 = require("../../utils/format");
const tabbar_1 = require("../../utils/tabbar");
const ui_1 = require("../../utils/ui");
Page({
    data: {
        items: [],
        count: 0,
        totalText: '$0.00',
        loggedIn: false,
        submitting: false
    },
    unsubscribe: null,
    onLoad() {
        // Map store state to what this page renders. Runs now and after every store change.
        this.unsubscribe = (0, connect_1.connect)(this, (state) => ({
            items: state.cart.map((item) => (Object.assign(Object.assign({}, item), { priceText: (0, format_1.formatPrice)(item.price) }))),
            count: (0, index_1.selectCartCount)(state),
            totalText: (0, format_1.formatPrice)((0, index_1.selectCartTotal)(state)),
            loggedIn: Boolean(state.token)
        }), tabbar_1.syncCartBadge);
    },
    onShow() {
        (0, tabbar_1.syncCartBadge)();
    },
    onUnload() {
        if (this.unsubscribe) {
            this.unsubscribe();
        }
    },
    // data-id on <quantity-stepper> arrives in e.currentTarget.dataset, the new value in e.detail
    onQuantityChange(e) {
        index_1.cartActions.setQuantity(e.currentTarget.dataset.id, e.detail.value);
    },
    onRemove(e) {
        const { id } = e.currentTarget.dataset;
        wx.showModal({
            title: 'Remove item?',
            content: 'The product will be removed from your cart.',
            confirmText: 'Remove',
            success: (res) => {
                if (res.confirm) {
                    index_1.cartActions.remove(id);
                }
            }
        });
    },
    openProduct(e) {
        wx.navigateTo({ url: `/pages/detail/detail?id=${e.currentTarget.dataset.id}` });
    },
    goShopping() {
        wx.switchTab({ url: '/pages/index/index' });
    },
    async onCheckout() {
        const { user, cart } = index_1.store.getState();
        if (!user) {
            // The login page returns here with navigateBack after a successful login.
            wx.navigateTo({ url: '/pages/login/login' });
            return;
        }
        this.setData({ submitting: true });
        try {
            const order = await (0, carts_1.checkout)(user.id, cart);
            index_1.cartActions.clear();
            wx.showModal({
                title: 'Order placed',
                content: `${order.totalQuantity} items, total ${(0, format_1.formatPrice)(order.discountedTotal)}. (Simulated by DummyJSON.)`,
                showCancel: false
            });
        }
        catch (error) {
            (0, ui_1.showError)(error);
        }
        finally {
            this.setData({ submitting: false });
        }
    }
});

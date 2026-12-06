"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authActions = exports.cartActions = exports.store = void 0;
exports.selectCartCount = selectCartCount;
exports.selectCartTotal = selectCartTotal;
/**
 * Shared state for the whole miniapp: the logged-in user and the cart.
 * Any page can read it, change it through the actions below, and subscribe to changes
 * (see store/connect.ts). It is saved to local storage so it survives a restart.
 */
const store_1 = require("./store");
const STORAGE_KEY = 'mini-shop-state';
function loadState() {
    const initial = { token: null, user: null, cart: [] };
    try {
        const saved = wx.getStorageSync(STORAGE_KEY);
        if (!saved) {
            return initial;
        }
        return {
            token: saved.token || null,
            user: saved.user || null,
            cart: Array.isArray(saved.cart) ? saved.cart : []
        };
    }
    catch (_a) {
        return initial;
    }
}
exports.store = new store_1.Store(loadState());
// Persist every change.
exports.store.subscribe((state) => {
    wx.setStorage({ key: STORAGE_KEY, data: state });
});
// ----- Actions: the only places that change the state -----
exports.cartActions = {
    add(product, quantity = 1) {
        const { cart } = exports.store.getState();
        const existing = cart.find((item) => item.id === product.id);
        const next = existing
            ? cart.map((item) => item.id === product.id ? Object.assign(Object.assign({}, item), { quantity: item.quantity + quantity }) : item)
            : cart.concat({
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
                quantity
            });
        exports.store.setState({ cart: next });
    },
    setQuantity(id, quantity) {
        const cart = exports.store.getState().cart.map((item) => (item.id === id ? Object.assign(Object.assign({}, item), { quantity }) : item));
        exports.store.setState({ cart });
    },
    remove(id) {
        exports.store.setState({ cart: exports.store.getState().cart.filter((item) => item.id !== id) });
    },
    clear() {
        exports.store.setState({ cart: [] });
    }
};
exports.authActions = {
    login(token, user) {
        exports.store.setState({ token, user });
    },
    updateUser(user) {
        exports.store.setState({ user });
    },
    logout() {
        exports.store.setState({ token: null, user: null });
    }
};
// ----- Selectors: values computed from the state -----
function selectCartCount(state) {
    return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}
function selectCartTotal(state) {
    return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

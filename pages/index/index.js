"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Home tab: a paged product list from GET https://dummyjson.com/products
 * Shows: lifecycle hooks, external API calls, pull-down refresh, infinite scroll,
 * search, list rendering with a custom component, navigation with EventChannel,
 * and reading/writing the shared store.
 */
const products_1 = require("../../services/products");
const index_1 = require("../../store/index");
const connect_1 = require("../../store/connect");
const format_1 = require("../../utils/format");
const tabbar_1 = require("../../utils/tabbar");
const ui_1 = require("../../utils/ui");
Page({
    data: {
        products: [],
        total: 0,
        status: 'idle',
        loaded: false, // true after the first response, so the empty state does not flash
        keyword: '', // text in the search box
        activeKeyword: '', // keyword of the results on screen
        category: null,
        userName: '' // from the shared store
    },
    // Custom fields live on the page instance (this.x) but are not rendered.
    unsubscribe: null,
    loadId: 0,
    // ----- Lifecycle -----
    onLoad() {
        // Shared state: show the logged-in user's name, and update it when they log in or out.
        this.unsubscribe = (0, connect_1.connect)(this, (state) => ({
            userName: state.user ? state.user.firstName : ''
        }));
        this.loadPage(true);
    },
    onShow() {
        // Tab pages are created once and kept alive. onShow runs every time the tab appears.
        (0, tabbar_1.syncCartBadge)();
    },
    onUnload() {
        if (this.unsubscribe) {
            this.unsubscribe();
        }
    },
    // Needs "enablePullDownRefresh": true in index.json
    async onPullDownRefresh() {
        await this.loadPage(true);
        wx.stopPullDownRefresh();
    },
    // Fires when the user scrolls near the bottom of the page
    onReachBottom() {
        if (this.data.status === 'idle') {
            this.loadPage(false);
        }
    },
    // ----- Data loading -----
    /** Load the first page (reset = true) or the next page of products. */
    async loadPage(reset) {
        const loadId = ++this.loadId;
        const skip = reset ? 0 : this.data.products.length;
        this.setData({ status: 'loading' });
        try {
            const { activeKeyword, category } = this.data;
            const page = activeKeyword
                ? await (0, products_1.searchProducts)(activeKeyword, skip)
                : await (0, products_1.getProducts)(skip, category ? category.slug : undefined);
            if (loadId !== this.loadId) {
                return; // a newer load started while this one was running: drop this result
            }
            const cards = page.products.map(format_1.toProductCard);
            const products = reset ? cards : this.data.products.concat(cards);
            this.setData({
                products,
                total: page.total,
                status: products.length >= page.total ? 'noMore' : 'idle',
                loaded: true
            });
        }
        catch (error) {
            if (loadId !== this.loadId) {
                return;
            }
            this.setData({ status: 'error', loaded: true });
            (0, ui_1.showError)(error);
        }
    },
    onRetry() {
        this.loadPage(this.data.products.length === 0);
    },
    /** Clear the list and load page 1 again, for a new keyword or category. */
    restart() {
        this.setData({ products: [], total: 0, loaded: false });
        wx.pageScrollTo({ scrollTop: 0, duration: 0 });
        this.loadPage(true);
    },
    // ----- Search -----
    onKeywordInput(e) {
        this.setData({ keyword: e.detail.value });
    },
    onSearch() {
        this.setData({ activeKeyword: this.data.keyword.trim(), category: null });
        this.restart();
    },
    onClearSearch() {
        this.setData({ keyword: '', activeKeyword: '' });
        this.restart();
    },
    // ----- Navigation -----
    /** Open the category picker and get the chosen category back through an EventChannel. */
    openCategories() {
        const current = this.data.category ? this.data.category.slug : '';
        wx.navigateTo({
            url: `/pages/categories/categories?current=${current}`,
            events: {
                // The categories page calls eventChannel.emit('select', category) before it closes.
                select: (category) => {
                    this.setData({ category, keyword: '', activeKeyword: '' });
                    this.restart();
                }
            }
        });
    },
    /** <product-card bind:open> : open the detail page, passing the id in the URL. */
    onOpenProduct(e) {
        wx.navigateTo({ url: `/pages/detail/detail?id=${e.detail.id}` });
    },
    /** <product-card bind:add> : put the product in the shared cart. */
    onAddToCart(e) {
        index_1.cartActions.add(e.detail.product);
        (0, tabbar_1.syncCartBadge)();
        wx.showToast({ title: 'Added to cart', icon: 'success' });
    }
});

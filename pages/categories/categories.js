"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Category picker, opened from Home with wx.navigateTo.
 * Shows: reading URL parameters in onLoad, and sending a result back to the
 * page that opened this one through getOpenerEventChannel().
 */
const products_1 = require("../../services/products");
const ui_1 = require("../../utils/ui");
Page({
    data: {
        categories: [],
        current: '',
        loading: true
    },
    async onLoad(query) {
        // URL parameters arrive as strings: /pages/categories/categories?current=smartphones
        this.setData({ current: query.current || '' });
        try {
            const categories = await (0, products_1.getCategories)();
            this.setData({ categories, loading: false });
        }
        catch (error) {
            this.setData({ loading: false });
            (0, ui_1.showError)(error);
        }
    },
    onSelect(e) {
        const { slug } = e.currentTarget.dataset;
        const category = this.data.categories.find((item) => item.slug === slug) || null;
        // Send the choice to the opener (Home), then close this page.
        // The channel is empty when this page was not opened with navigateTo (for example from a share).
        const channel = this.getOpenerEventChannel();
        if (channel.emit) {
            channel.emit('select', category);
        }
        wx.navigateBack();
    }
});

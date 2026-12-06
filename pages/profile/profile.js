"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Profile tab.
 * Shows: the shared store (user), an authenticated request (GET /auth/me with the token),
 * reLaunch on logout, globalData from app.ts, and the super-app host bridge.
 */
const auth_1 = require("../../services/auth");
const host_1 = require("../../services/host");
const index_1 = require("../../store/index");
const connect_1 = require("../../store/connect");
const request_1 = require("../../utils/request");
const tabbar_1 = require("../../utils/tabbar");
const ui_1 = require("../../utils/ui");
Page({
    data: {
        user: null,
        appInfo: [],
        refreshing: false
    },
    unsubscribe: null,
    onLoad() {
        this.unsubscribe = (0, connect_1.connect)(this, (state) => ({ user: state.user }));
        // globalData: plain app-wide values that app.ts filled in during onLaunch.
        const { globalData } = getApp();
        const launch = globalData.launchOptions;
        const device = globalData.systemInfo;
        this.setData({
            appInfo: [
                { label: 'Launch count', value: String(globalData.launchCount) },
                { label: 'Launch scene', value: launch ? String(launch.scene) : '-' },
                { label: 'Launch path', value: launch ? launch.path : '-' },
                { label: 'Device', value: device ? `${device.model} (${device.platform})` : '-' },
                { label: 'Window', value: device ? `${device.windowWidth} × ${device.windowHeight}` : '-' }
            ]
        });
    },
    onShow() {
        (0, tabbar_1.syncCartBadge)();
    },
    onUnload() {
        if (this.unsubscribe) {
            this.unsubscribe();
        }
    },
    goLogin() {
        wx.navigateTo({ url: '/pages/login/login' });
    },
    openBasics() {
        wx.navigateTo({ url: '/pages/basics/basics' });
    },
    /** An authenticated request: request() adds "Authorization: Bearer <token>". */
    async refreshProfile() {
        this.setData({ refreshing: true });
        try {
            const user = await (0, auth_1.getMe)();
            index_1.authActions.updateUser(user);
            wx.showToast({ title: 'Profile updated', icon: 'success' });
        }
        catch (error) {
            if ((0, request_1.isApiError)(error) && error.statusCode === 401) {
                index_1.authActions.logout();
                (0, ui_1.showError)('Your session expired. Please log in again.');
            }
            else {
                (0, ui_1.showError)(error);
            }
        }
        finally {
            this.setData({ refreshing: false });
        }
    },
    logout() {
        wx.showModal({
            title: 'Log out?',
            content: 'Your cart stays on this device.',
            success: (res) => {
                if (!res.confirm) {
                    return;
                }
                index_1.authActions.logout();
                // reLaunch closes every open page and starts again from one page.
                wx.reLaunch({ url: '/pages/index/index' });
            }
        });
    },
    /** Ask the super-app host for something only it knows. Fails in DevTools by design. */
    async askHost() {
        try {
            const result = await (0, host_1.callHostApi)('getSuperAppUser');
            wx.showModal({ title: 'Host replied', content: JSON.stringify(result), showCancel: false });
        }
        catch (error) {
            wx.showModal({
                title: 'No host API here',
                content: `${error.message}. In the real super app, the host team registers "getSuperAppUser" in native code.`,
                showCancel: false
            });
        }
    }
});

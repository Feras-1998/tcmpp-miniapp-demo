"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Login form, opened with navigateTo from Profile or Cart.
 * Shows: form inputs (bindinput + setData), validation, a POST request,
 * saving the token and user in the shared store, then navigateBack.
 */
const config_1 = require("../../config");
const auth_1 = require("../../services/auth");
const index_1 = require("../../store/index");
Page({
    data: {
        username: config_1.DEMO_USER.username,
        password: config_1.DEMO_USER.password,
        showPassword: false,
        error: '',
        submitting: false
    },
    // Each input copies its value into data. Data -> view is automatic, view -> data is this handler.
    onUsernameInput(e) {
        this.setData({ username: e.detail.value, error: '' });
    },
    onPasswordInput(e) {
        this.setData({ password: e.detail.value, error: '' });
    },
    togglePassword() {
        this.setData({ showPassword: !this.data.showPassword });
    },
    async onSubmit() {
        const username = this.data.username.trim();
        const { password } = this.data;
        if (!username || !password) {
            this.setData({ error: 'Enter a username and a password.' });
            return;
        }
        this.setData({ submitting: true, error: '' });
        try {
            const res = await (0, auth_1.login)(username, password);
            // Keep only what the app needs; the token goes in the store, not in the user object.
            const user = {
                id: res.id,
                username: res.username,
                email: res.email,
                firstName: res.firstName,
                lastName: res.lastName,
                image: res.image
            };
            index_1.authActions.login(res.accessToken, user);
            wx.showToast({ title: `Welcome, ${user.firstName}`, icon: 'success' });
            // Return to the page that opened the login page.
            setTimeout(() => wx.navigateBack(), 800);
        }
        catch (error) {
            this.setData({ error: error instanceof Error ? error.message : 'Login failed' });
        }
        finally {
            this.setData({ submitting: false });
        }
    }
});

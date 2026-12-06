"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isApiError = isApiError;
exports.request = request;
const config_1 = require("../config");
const index_1 = require("../store/index");
function isApiError(error) {
    return error instanceof Error && typeof error.statusCode === 'number';
}
function apiError(message, statusCode) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}
/**
 * Promise wrapper around wx.request, the HTTP client of a miniapp.
 * There is no fetch or XMLHttpRequest: the host app sends the request for you.
 */
function request(options) {
    const { url, method = 'GET', data, auth = false } = options;
    const header = { 'content-type': 'application/json' };
    const { token } = index_1.store.getState();
    if (auth && token) {
        header.Authorization = `Bearer ${token}`;
    }
    return new Promise((resolve, reject) => {
        wx.request({
            url: url.indexOf('https://') === 0 ? url : config_1.API_BASE_URL + url,
            method,
            data,
            header,
            timeout: 15000,
            success(res) {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    resolve(res.data);
                    return;
                }
                const body = res.data;
                const message = body && typeof body === 'object' && body.message
                    ? body.message
                    : `Request failed (${res.statusCode})`;
                reject(apiError(message, res.statusCode));
            },
            fail(err) {
                reject(apiError(err.errMsg || 'Network error', 0));
            }
        });
    });
}

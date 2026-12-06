"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.callHostApi = callHostApi;
/**
 * Bridge to the super-app host (TCSAS only).
 *
 * The host app registers "custom APIs" in its native code (Android: BaseJsPlugin,
 * iOS: TMAExternalJSPlugin) and the miniapp calls them with wx.invokeNativePlugin.
 * In DevTools, or in a host that did not register the API, the call fails,
 * so callers must always handle the error.
 */
function callHostApi(apiName, data = {}) {
    return new Promise((resolve, reject) => {
        if (typeof wx.invokeNativePlugin !== 'function') {
            reject(new Error('wx.invokeNativePlugin is not available here (normal in DevTools)'));
            return;
        }
        wx.invokeNativePlugin({
            api_name: apiName,
            data,
            success: (result) => resolve(result),
            fail: (error) => reject(new Error(error.errMsg || `Host API "${apiName}" failed`))
        });
    });
}

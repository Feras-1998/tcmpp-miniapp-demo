"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showError = showError;
/** Show anything that was thrown (usually a failed request) as a short toast. */
function showError(error) {
    const message = error instanceof Error ? error.message : String(error);
    wx.showToast({ title: message || 'Something went wrong', icon: 'none', duration: 2500 });
}

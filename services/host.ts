/**
 * Bridge to the super-app host (TCSAS only).
 *
 * The host app registers "custom APIs" in its native code (Android: BaseJsPlugin,
 * iOS: TMAExternalJSPlugin) and the miniapp calls them with wx.invokeNativePlugin.
 * In DevTools, or in a host that did not register the API, the call fails,
 * so callers must always handle the error.
 */
export function callHostApi<T>(apiName: string, data: WechatMiniprogram.IAnyObject = {}): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    if (typeof wx.invokeNativePlugin !== 'function') {
      reject(new Error('wx.invokeNativePlugin is not available here (normal in DevTools)'))
      return
    }
    wx.invokeNativePlugin({
      api_name: apiName,
      data,
      success: (result) => resolve(result as T),
      fail: (error) => reject(new Error(error.errMsg || `Host API "${apiName}" failed`))
    })
  })
}

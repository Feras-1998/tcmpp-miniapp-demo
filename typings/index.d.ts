/// <reference types="miniprogram-api-typings" />
// Global types for this project. This file has no import/export, so everything here is global.

/** Type of getApp<IAppOption>(): the App() options plus globalData. */
interface IAppOption {
  globalData: {
    /** What the host passed when it opened the miniapp (path, query, scene). */
    launchOptions: WechatMiniprogram.App.LaunchShowOption | null
    /** How many times the miniapp has launched on this device (kept in local storage). */
    launchCount: number
    /** Device details read once in onLaunch. */
    systemInfo: {
      platform: string
      model: string
      windowWidth: number
      windowHeight: number
    } | null
  }
}

/** A tap (or other built-in) event whose element carries data-* attributes of type D. */
type TapEvent<D extends WechatMiniprogram.IAnyObject = WechatMiniprogram.IAnyObject> =
  WechatMiniprogram.BaseEvent<WechatMiniprogram.IAnyObject, D>

declare namespace WechatMiniprogram {
  /** Options for wx.invokeNativePlugin (TCSAS only: not part of WeChat). */
  interface InvokeNativePluginOption {
    /** Name of the custom API that the host app registered. */
    api_name: string
    data?: IAnyObject
    /** true for custom APIs the host implements synchronously. */
    sync?: boolean
    success?: (result: unknown) => void
    fail?: (error: { errMsg?: string }) => void
    complete?: () => void
  }

  interface Wx {
    /**
     * TCSAS: call a custom API that the super-app host registered natively.
     * Optional, because DevTools and WeChat may not have it.
     */
    invokeNativePlugin?: (option: InvokeNativePluginOption) => unknown
  }
}

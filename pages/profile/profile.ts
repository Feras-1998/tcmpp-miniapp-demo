/**
 * Profile tab.
 * Shows: the shared store (user), an authenticated request (GET /auth/me with the token),
 * reLaunch on logout, globalData from app.ts, and the super-app host bridge.
 */
import { getMe } from '../../services/auth'
import { callHostApi } from '../../services/host'
import type { User } from '../../services/types'
import { authActions } from '../../store/index'
import { connect } from '../../store/connect'
import { isApiError } from '../../utils/request'
import { syncCartBadge } from '../../utils/tabbar'
import { showError } from '../../utils/ui'

interface InfoRow {
  label: string
  value: string
}

Page({
  data: {
    user: null as User | null,
    appInfo: [] as InfoRow[],
    refreshing: false
  },

  unsubscribe: null as (() => void) | null,

  onLoad() {
    this.unsubscribe = connect(this, (state) => ({ user: state.user }))

    // globalData: plain app-wide values that app.ts filled in during onLaunch.
    const { globalData } = getApp<IAppOption>()
    const launch = globalData.launchOptions
    const device = globalData.systemInfo
    this.setData({
      appInfo: [
        { label: 'Launch count', value: String(globalData.launchCount) },
        { label: 'Launch scene', value: launch ? String(launch.scene) : '-' },
        { label: 'Launch path', value: launch ? launch.path : '-' },
        { label: 'Device', value: device ? `${device.model} (${device.platform})` : '-' },
        { label: 'Window', value: device ? `${device.windowWidth} × ${device.windowHeight}` : '-' }
      ]
    })
  },

  onShow() {
    syncCartBadge()
  },

  onUnload() {
    if (this.unsubscribe) {
      this.unsubscribe()
    }
  },

  goLogin() {
    wx.navigateTo({ url: '/pages/login/login' })
  },

  openBasics() {
    wx.navigateTo({ url: '/pages/basics/basics' })
  },

  /** An authenticated request: request() adds "Authorization: Bearer <token>". */
  async refreshProfile() {
    this.setData({ refreshing: true })
    try {
      const user = await getMe()
      authActions.updateUser(user)
      wx.showToast({ title: 'Profile updated', icon: 'success' })
    } catch (error) {
      if (isApiError(error) && error.statusCode === 401) {
        authActions.logout()
        showError('Your session expired. Please log in again.')
      } else {
        showError(error)
      }
    } finally {
      this.setData({ refreshing: false })
    }
  },

  logout() {
    wx.showModal({
      title: 'Log out?',
      content: 'Your cart stays on this device.',
      success: (res) => {
        if (!res.confirm) {
          return
        }
        authActions.logout()
        // reLaunch closes every open page and starts again from one page.
        wx.reLaunch({ url: '/pages/index/index' })
      }
    })
  },

  /** Ask the super-app host for something only it knows. Fails in DevTools by design. */
  async askHost() {
    try {
      const result = await callHostApi<WechatMiniprogram.IAnyObject>('getSuperAppUser')
      wx.showModal({ title: 'Host replied', content: JSON.stringify(result), showCancel: false })
    } catch (error) {
      wx.showModal({
        title: 'No host API here',
        content: `${(error as Error).message}. In the real super app, the host team registers "getSuperAppUser" in native code.`,
        showCancel: false
      })
    }
  }
})

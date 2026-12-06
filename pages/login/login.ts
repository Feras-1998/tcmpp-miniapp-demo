/**
 * Login form, opened with navigateTo from Profile or Cart.
 * Shows: form inputs (bindinput + setData), validation, a POST request,
 * saving the token and user in the shared store, then navigateBack.
 */
import { DEMO_USER } from '../../config'
import { login } from '../../services/auth'
import type { User } from '../../services/types'
import { authActions } from '../../store/index'

Page({
  data: {
    username: DEMO_USER.username,
    password: DEMO_USER.password,
    showPassword: false,
    error: '',
    submitting: false
  },

  // Each input copies its value into data. Data -> view is automatic, view -> data is this handler.
  onUsernameInput(e: WechatMiniprogram.Input) {
    this.setData({ username: e.detail.value, error: '' })
  },

  onPasswordInput(e: WechatMiniprogram.Input) {
    this.setData({ password: e.detail.value, error: '' })
  },

  togglePassword() {
    this.setData({ showPassword: !this.data.showPassword })
  },

  async onSubmit() {
    const username = this.data.username.trim()
    const { password } = this.data
    if (!username || !password) {
      this.setData({ error: 'Enter a username and a password.' })
      return
    }

    this.setData({ submitting: true, error: '' })
    try {
      const res = await login(username, password)
      // Keep only what the app needs; the token goes in the store, not in the user object.
      const user: User = {
        id: res.id,
        username: res.username,
        email: res.email,
        firstName: res.firstName,
        lastName: res.lastName,
        image: res.image
      }
      authActions.login(res.accessToken, user)
      wx.showToast({ title: `Welcome, ${user.firstName}`, icon: 'success' })
      // Return to the page that opened the login page.
      setTimeout(() => wx.navigateBack(), 800)
    } catch (error) {
      this.setData({ error: error instanceof Error ? error.message : 'Login failed' })
    } finally {
      this.setData({ submitting: false })
    }
  }
})

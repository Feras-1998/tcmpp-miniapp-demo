/**
 * Cart tab. Everything on screen comes from the shared store, so items added on
 * Home or Detail appear here, and the tab badge stays in sync.
 * Shows: connect() to the store, store actions, wx.showModal, a POST request,
 * and navigating to login when the user must sign in first.
 */
import { checkout } from '../../services/carts'
import { cartActions, selectCartCount, selectCartTotal, store } from '../../store/index'
import type { CartItem } from '../../store/index'
import { connect } from '../../store/connect'
import { formatPrice } from '../../utils/format'
import { syncCartBadge } from '../../utils/tabbar'
import { showError } from '../../utils/ui'

interface CartRow extends CartItem {
  priceText: string
}

Page({
  data: {
    items: [] as CartRow[],
    count: 0,
    totalText: '$0.00',
    loggedIn: false,
    submitting: false
  },

  unsubscribe: null as (() => void) | null,

  onLoad() {
    // Map store state to what this page renders. Runs now and after every store change.
    this.unsubscribe = connect(
      this,
      (state) => ({
        items: state.cart.map((item) => ({ ...item, priceText: formatPrice(item.price) })),
        count: selectCartCount(state),
        totalText: formatPrice(selectCartTotal(state)),
        loggedIn: Boolean(state.token)
      }),
      syncCartBadge
    )
  },

  onShow() {
    syncCartBadge()
  },

  onUnload() {
    if (this.unsubscribe) {
      this.unsubscribe()
    }
  },

  // data-id on <quantity-stepper> arrives in e.currentTarget.dataset, the new value in e.detail
  onQuantityChange(e: WechatMiniprogram.CustomEvent<{ value: number }, WechatMiniprogram.IAnyObject, { id: number }>) {
    cartActions.setQuantity(e.currentTarget.dataset.id, e.detail.value)
  },

  onRemove(e: TapEvent<{ id: number }>) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: 'Remove item?',
      content: 'The product will be removed from your cart.',
      confirmText: 'Remove',
      success: (res) => {
        if (res.confirm) {
          cartActions.remove(id)
        }
      }
    })
  },

  openProduct(e: TapEvent<{ id: number }>) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${e.currentTarget.dataset.id}` })
  },

  goShopping() {
    wx.switchTab({ url: '/pages/index/index' })
  },

  async onCheckout() {
    const { user, cart } = store.getState()
    if (!user) {
      // The login page returns here with navigateBack after a successful login.
      wx.navigateTo({ url: '/pages/login/login' })
      return
    }
    this.setData({ submitting: true })
    try {
      const order = await checkout(user.id, cart)
      cartActions.clear()
      wx.showModal({
        title: 'Order placed',
        content: `${order.totalQuantity} items, total ${formatPrice(order.discountedTotal)}. (Simulated by DummyJSON.)`,
        showCancel: false
      })
    } catch (error) {
      showError(error)
    } finally {
      this.setData({ submitting: false })
    }
  }
})

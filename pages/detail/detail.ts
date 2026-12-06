/**
 * Product detail, opened with wx.navigateTo('/pages/detail/detail?id=5').
 * Shows: URL parameters, loading one item, swiper and image preview,
 * a controlled component (quantity-stepper), writing to the shared store,
 * and switchTab to jump to a tab page.
 */
import { getProduct } from '../../services/products'
import type { Product, Review } from '../../services/types'
import { cartActions } from '../../store/index'
import { connect } from '../../store/connect'
import { formatPrice, priceBeforeDiscount } from '../../utils/format'
import { showError } from '../../utils/ui'

interface ReviewRow extends Review {
  key: number
  stars: string
}

Page({
  data: {
    product: null as Product | null,
    priceText: '',
    originalPriceText: '',
    reviews: [] as ReviewRow[],
    quantity: 1,
    inCart: 0, // from the shared store
    loading: true
  },

  productId: 0,
  unsubscribe: null as (() => void) | null,

  onLoad(query) {
    this.productId = Number(query.id)
    // Keep "n in cart" up to date, even when the cart changes on another page.
    this.unsubscribe = connect(this, (state) => {
      const item = state.cart.find((cartItem) => cartItem.id === this.productId)
      return { inCart: item ? item.quantity : 0 }
    })
    this.load()
  },

  onUnload() {
    if (this.unsubscribe) {
      this.unsubscribe()
    }
  },

  async load() {
    wx.showLoading({ title: 'Loading' })
    try {
      const product = await getProduct(this.productId)
      this.setData({
        product,
        priceText: formatPrice(product.price),
        originalPriceText:
          product.discountPercentage >= 1
            ? formatPrice(priceBeforeDiscount(product.price, product.discountPercentage))
            : '',
        reviews: (product.reviews || []).map((review, index) => ({
          ...review,
          key: index,
          stars: '★'.repeat(Math.round(review.rating))
        })),
        loading: false
      })
      wx.setNavigationBarTitle({ title: product.title })
      wx.hideLoading()
    } catch (error) {
      wx.hideLoading()
      this.setData({ loading: false })
      showError(error)
    }
  },

  onQuantityChange(e: WechatMiniprogram.CustomEvent<{ value: number }>) {
    this.setData({ quantity: e.detail.value })
  },

  onPreview(e: TapEvent<{ url: string }>) {
    const { product } = this.data
    if (product) {
      wx.previewImage({ current: e.currentTarget.dataset.url, urls: product.images })
    }
  },

  addToCart() {
    const { product, quantity } = this.data
    if (!product) {
      return
    }
    cartActions.add(product, quantity)
    wx.showToast({ title: `Added ${quantity} to cart`, icon: 'success' })
  },

  buyNow() {
    const { product, quantity } = this.data
    if (!product) {
      return
    }
    cartActions.add(product, quantity)
    // Tab pages can only be opened with switchTab. It also closes the non-tab pages.
    wx.switchTab({ url: '/pages/cart/cart' })
  }
})

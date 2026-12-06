/**
 * Category picker, opened from Home with wx.navigateTo.
 * Shows: reading URL parameters in onLoad, and sending a result back to the
 * page that opened this one through getOpenerEventChannel().
 */
import { getCategories } from '../../services/products'
import type { Category } from '../../services/types'
import { showError } from '../../utils/ui'

Page({
  data: {
    categories: [] as Category[],
    current: '',
    loading: true
  },

  async onLoad(query) {
    // URL parameters arrive as strings: /pages/categories/categories?current=smartphones
    this.setData({ current: query.current || '' })
    try {
      const categories = await getCategories()
      this.setData({ categories, loading: false })
    } catch (error) {
      this.setData({ loading: false })
      showError(error)
    }
  },

  onSelect(e: TapEvent<{ slug: string }>) {
    const { slug } = e.currentTarget.dataset
    const category = this.data.categories.find((item) => item.slug === slug) || null
    // Send the choice to the opener (Home), then close this page.
    // The channel is empty when this page was not opened with navigateTo (for example from a share).
    const channel = this.getOpenerEventChannel()
    if (channel.emit) {
      channel.emit('select', category)
    }
    wx.navigateBack()
  }
})

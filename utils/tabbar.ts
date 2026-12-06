import { selectCartCount, store } from '../store/index'

const CART_TAB_INDEX = 1 // position of "Cart" in app.json tabBar.list

/**
 * Show the number of items in the cart as a badge on the Cart tab.
 * Tab bar APIs only work while a tab page is on screen, so tab pages call this in onShow.
 */
export function syncCartBadge(): void {
  const count = selectCartCount(store.getState())
  const ignore = () => undefined // fails harmlessly when a non-tab page is on screen
  if (count > 0) {
    wx.setTabBarBadge({ index: CART_TAB_INDEX, text: count > 99 ? '99+' : String(count), fail: ignore })
  } else {
    wx.removeTabBarBadge({ index: CART_TAB_INDEX, fail: ignore })
  }
}

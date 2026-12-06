/** Show anything that was thrown (usually a failed request) as a short toast. */
export function showError(error: unknown): void {
  const message = error instanceof Error ? error.message : String(error)
  wx.showToast({ title: message || 'Something went wrong', icon: 'none', duration: 2500 })
}

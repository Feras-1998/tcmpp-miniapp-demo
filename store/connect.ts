import { store } from './index'
import type { AppState } from './index'

/** Anything with setData: a Page or a Component instance. */
interface SetDataTarget {
  setData(data: WechatMiniprogram.IAnyObject): void
}

/**
 * Copy the part of the store that a page needs into its data, now and after every change.
 * Call it in onLoad and call the function it returns in onUnload, or the page keeps
 * receiving updates after it is closed.
 *
 *   this.unsubscribe = connect(this, (state) => ({ user: state.user }))
 */
export function connect<M extends WechatMiniprogram.IAnyObject>(
  target: SetDataTarget,
  mapState: (state: AppState) => M,
  onChange?: (mapped: M) => void
): () => void {
  const update = () => {
    const mapped = mapState(store.getState())
    target.setData(mapped)
    if (onChange) {
      onChange(mapped)
    }
  }
  update()
  return store.subscribe(update)
}

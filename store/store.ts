export type Listener<S> = (state: S, previous: S) => void

/**
 * A tiny observable store.
 * - The state is one object that is replaced (never mutated) on every update.
 * - Listeners run after each update. Pages use them to copy state into their data.
 */
export class Store<S extends object> {
  private state: S
  private listeners: Listener<S>[] = []

  constructor(initialState: S) {
    this.state = initialState
  }

  getState(): S {
    return this.state
  }

  /** Merge a partial update into the state, then notify every listener. */
  setState(patch: Partial<S>): void {
    const previous = this.state
    this.state = { ...previous, ...patch }
    this.listeners.forEach((listener) => listener(this.state, previous))
  }

  /** Start listening for changes. Returns a function that stops listening. */
  subscribe(listener: Listener<S>): () => void {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((item) => item !== listener)
    }
  }
}

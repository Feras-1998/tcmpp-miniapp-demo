"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Store = void 0;
/**
 * A tiny observable store.
 * - The state is one object that is replaced (never mutated) on every update.
 * - Listeners run after each update. Pages use them to copy state into their data.
 */
class Store {
    constructor(initialState) {
        this.listeners = [];
        this.state = initialState;
    }
    getState() {
        return this.state;
    }
    /** Merge a partial update into the state, then notify every listener. */
    setState(patch) {
        const previous = this.state;
        this.state = Object.assign(Object.assign({}, previous), patch);
        this.listeners.forEach((listener) => listener(this.state, previous));
    }
    /** Start listening for changes. Returns a function that stops listening. */
    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter((item) => item !== listener);
        };
    }
}
exports.Store = Store;

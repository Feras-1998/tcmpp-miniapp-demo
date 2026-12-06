"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connect = connect;
const index_1 = require("./index");
/**
 * Copy the part of the store that a page needs into its data, now and after every change.
 * Call it in onLoad and call the function it returns in onUnload, or the page keeps
 * receiving updates after it is closed.
 *
 *   this.unsubscribe = connect(this, (state) => ({ user: state.user }))
 */
function connect(target, mapState, onChange) {
    const update = () => {
        const mapped = mapState(index_1.store.getState());
        target.setData(mapped);
        if (onChange) {
            onChange(mapped);
        }
    };
    update();
    return index_1.store.subscribe(update);
}

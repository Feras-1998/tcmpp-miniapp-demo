"use strict";
/**
 * <quantity-stepper value="{{qty}}" min="{{1}}" max="{{10}}" bind:change="onQtyChange" />
 *
 * A "controlled" component: it never changes its own value. It tells the parent
 * the value it wants (event detail { value }), and the parent passes the new value back in.
 * That keeps the parent (or the store) as the single source of truth.
 */
Component({
    properties: {
        value: { type: Number, value: 1 },
        min: { type: Number, value: 1 },
        max: { type: Number, value: 99 }
    },
    methods: {
        onMinus() {
            this.emitChange(this.data.value - 1);
        },
        onPlus() {
            this.emitChange(this.data.value + 1);
        },
        emitChange(next) {
            const { min, max } = this.data;
            if (next < min || next > max) {
                return;
            }
            this.triggerEvent('change', { value: next });
        }
    }
});

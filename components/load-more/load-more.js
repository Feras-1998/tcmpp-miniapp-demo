"use strict";
/**
 * <load-more status="{{status}}" bind:retry="onRetry" />
 * Footer for paged lists. status: 'idle' | 'loading' | 'noMore' | 'error'
 */
Component({
    properties: {
        status: { type: String, value: 'idle' }
    },
    methods: {
        onRetry() {
            this.triggerEvent('retry');
        }
    }
});

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
Component({
    properties: {
        // Input from the parent page. Built with toProductCard() in utils/format.ts.
        product: { type: Object, value: {} }
    },
    methods: {
        onOpen() {
            // triggerEvent sends a custom event up to the parent: bind:open="handler"
            this.triggerEvent('open', { id: this.data.product.id });
        },
        onAdd() {
            this.triggerEvent('add', { product: this.data.product });
        }
    }
});

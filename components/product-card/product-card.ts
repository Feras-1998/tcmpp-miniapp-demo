/**
 * <product-card product="{{item}}" bind:open="..." bind:add="..." />
 * A presentational component: it shows a product and reports taps to its parent.
 * It never calls the API or the store itself.
 */
import type { ProductCardData } from '../../utils/format'

Component({
  properties: {
    // Input from the parent page. Built with toProductCard() in utils/format.ts.
    product: { type: Object, value: {} as ProductCardData }
  },

  methods: {
    onOpen() {
      // triggerEvent sends a custom event up to the parent: bind:open="handler"
      this.triggerEvent('open', { id: this.data.product.id })
    },

    onAdd() {
      this.triggerEvent('add', { product: this.data.product })
    }
  }
})

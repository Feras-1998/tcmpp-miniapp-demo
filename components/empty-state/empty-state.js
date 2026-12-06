"use strict";
/**
 * <empty-state icon="🛒" title="..." description="...">
 *   <button>Any content here goes into the slot</button>
 * </empty-state>
 */
Component({
    properties: {
        icon: { type: String, value: '📭' },
        title: { type: String, value: 'Nothing here yet' },
        description: { type: String, value: '' }
    }
});

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logLifecycle = logLifecycle;
exports.getLifecycleLog = getLifecycleLog;
const format_1 = require("./format");
// Module-level state: every file that imports this module shares the same array,
// so App hooks and page hooks end up in one log.
const entries = [];
let nextId = 1;
/** Record that a lifecycle hook ran, newest first. Also printed to the DevTools console. */
function logLifecycle(source, hook) {
    entries.unshift({ id: nextId++, time: (0, format_1.formatTime)(new Date()), source, hook });
    if (entries.length > 40) {
        entries.pop();
    }
    console.log(`[lifecycle] ${source}.${hook}`);
}
function getLifecycleLog() {
    return entries.slice();
}

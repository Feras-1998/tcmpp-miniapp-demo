"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Rendering and lifecycle playground, opened from Profile.
 * Shows: every page lifecycle hook (logged on screen), the page stack,
 * navigateTo / redirectTo / navigateBack, setData (including path keys),
 * wx:if / hidden, wx:for, and bindtap versus catchtap.
 */
const lifecycle_log_1 = require("../../utils/lifecycle-log");
// Module scope is shared by every instance of this page, so it can number them.
let instanceCount = 0;
Page({
    data: {
        name: '', // "basics#1", "basics#2", ...
        log: [],
        stackText: '',
        stackDepth: 0,
        count: 0,
        showTip: true,
        todos: [
            { id: 1, text: 'Read app.json', done: true },
            { id: 2, text: 'Open a page with navigateTo', done: false },
            { id: 3, text: 'Call an API', done: false }
        ],
        newTodo: '',
        outerTaps: 0,
        innerTaps: 0
    },
    nextTodoId: 4,
    // ----- Lifecycle: each hook adds a line to the log on screen -----
    onLoad() {
        instanceCount += 1;
        this.setData({ name: `basics#${instanceCount}` });
        this.track('onLoad');
    },
    onShow() {
        this.track('onShow');
        this.updateStack();
    },
    onReady() {
        this.track('onReady');
    },
    onHide() {
        this.track('onHide');
    },
    onUnload() {
        // The page is being destroyed, so only log it. The page below shows it when it reappears.
        (0, lifecycle_log_1.logLifecycle)(this.data.name, 'onUnload');
    },
    track(hook) {
        (0, lifecycle_log_1.logLifecycle)(this.data.name, hook);
        this.setData({ log: (0, lifecycle_log_1.getLifecycleLog)() });
    },
    updateStack() {
        const pages = getCurrentPages();
        this.setData({
            stackDepth: pages.length,
            stackText: pages.map((page) => page.route.split('/').pop()).join(' › ')
        });
    },
    // ----- Navigation -----
    openAnother() {
        wx.navigateTo({ url: '/pages/basics/basics' }); // push: the stack grows by one
    },
    replaceThis() {
        wx.redirectTo({ url: '/pages/basics/basics' }); // replace: this page unloads, depth stays
    },
    goBack() {
        wx.navigateBack(); // pop one page
    },
    goBackToFirst() {
        wx.navigateBack({ delta: getCurrentPages().length - 1 }); // pop to the bottom page
    },
    // ----- Data binding and setData -----
    increment() {
        this.setData({ count: this.data.count + 1 });
    },
    decrement() {
        this.setData({ count: this.data.count - 1 });
    },
    reset() {
        this.setData({ count: 0 });
    },
    toggleTip() {
        this.setData({ showTip: !this.data.showTip });
    },
    // ----- Lists -----
    onNewTodoInput(e) {
        this.setData({ newTodo: e.detail.value });
    },
    addTodo() {
        const text = this.data.newTodo.trim();
        if (!text) {
            return;
        }
        const todo = { id: this.nextTodoId++, text, done: false };
        this.setData({ todos: this.data.todos.concat(todo), newTodo: '' });
    },
    toggleTodo(e) {
        const { index } = e.currentTarget.dataset;
        // A path key updates one field instead of sending the whole list to the view again.
        this.setData({ [`todos[${index}].done`]: !this.data.todos[index].done });
    },
    removeTodo(e) {
        const todos = this.data.todos.slice();
        todos.splice(e.currentTarget.dataset.index, 1);
        this.setData({ todos });
    },
    // ----- Events -----
    onOuterTap() {
        this.setData({ outerTaps: this.data.outerTaps + 1 });
    },
    onInnerTap() {
        this.setData({ innerTaps: this.data.innerTaps + 1 });
    }
});

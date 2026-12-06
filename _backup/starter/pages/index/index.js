const app = getApp();

Page({
  data: { 
    count: 0,
    user: null,
  },
  onLoad(query) {
    console.log('index page loaded', query);
  },
  onShow() {
    this.setData({user: app.globalData.user});
    console.log('index page onShow');
  },
  onReady() {
    console.log('index page onReady');
  },
  onHide() {
    console.log('index page onHide');
  },
  onUnload() {
    console.log('index page onUnload');
  },
  onPullDownRefresh() {
    console.log('index page onPullDownRefresh');
  },
  onReachBottom() {
    console.log('index page onReachBottom');
  },
  onShareAppMessage() {
    console.log('index page onShareAppMessage');
  },
  onTap() {
    this.setData({ count: this.data.count + 1 });
  }
});

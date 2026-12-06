App({
  onLaunch(options) {
    console.log('TCMPP MiniApp launched', options);  
  },
  onShow(options) {
    console.log('TCMPP MiniApp show', options);  
  },
  onHide() {
    console.log('TCMPP MiniApp hide');  
  },
  onError(msg) {
    console.log('TCMPP MiniApp error', msg);
  },
  onPageNotFound(res) {
    console.log('TCMPP MiniApp Page Not Found', res);
  },
  globalData: {
    user: {username: 'Feras Masoud'}
  }
});

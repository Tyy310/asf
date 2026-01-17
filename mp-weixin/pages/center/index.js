Page({
  data: {
    userInfo: null
  },

  onShow() {
    this.checkLogin();
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({ userInfo });
    } else {
      this.setData({ userInfo: null });
    }
  },

  toLogin() {
    wx.navigateTo({
      url: '/pages/login/login'
    });
  },

  toOrder() {
    if (!this.data.userInfo) {
      this.toLogin();
      return;
    }
    wx.switchTab({
      url: '/pages/order/list'
    });
  },

  toFeedback() {
    if (!this.data.userInfo) {
      this.toLogin();
      return;
    }
    wx.navigateTo({
      url: '/pages/feedback/index'
    });
  },

  logout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('token');
          wx.removeStorageSync('userInfo');
          this.setData({ userInfo: null });
          wx.showToast({ title: '已退出' });
        }
      }
    });
  }
});

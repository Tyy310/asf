App({
  onLaunch() {
    // 检查是否有token
    const token = wx.getStorageSync('token');
    if (!token) {
        // 无token逻辑
    }
  },
  globalData: {
    userInfo: null
  }
})

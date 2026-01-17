const { request } = require('../../utils/request.js');

Page({
  data: {
    isRegister: false,
    phone: '',
    password: ''
  },

  handleInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({
      [field]: e.detail.value
    });
  },

  toggleMode() {
    this.setData({
      isRegister: !this.data.isRegister
    });
  },

  handleSubmit() {
    const { isRegister, phone, password } = this.data;
    if (!phone) {
      wx.showToast({ title: '请输入手机号', icon: 'none' });
      return;
    }

    const url = isRegister ? '/register' : '/login';
    const data = { phone, password };

    request(url, 'POST', data).then(res => {
      if (res.code === 0) {
        if (isRegister) {
            wx.showToast({ title: '注册成功，请登录' });
            this.setData({ isRegister: false });
        } else {
            wx.setStorageSync('token', res.token);
            wx.setStorageSync('userInfo', res.user);
            wx.showToast({ title: '登录成功' });
            setTimeout(() => {
                wx.switchTab({ url: '/pages/center/index' });
            }, 1000);
        }
      }
    }).catch(err => {
      console.error(err);
    });
  },

  handleWxLogin() {
    // Simulate WeChat Login
    wx.showLoading({ title: '登录中...' });
    
    // In real world: wx.login() -> code -> backend -> token
    // Here: directly call mock login
    request('/login', 'POST', { type: 'wechat' }).then(res => {
        wx.hideLoading();
        if (res.code === 0) {
            wx.setStorageSync('token', res.token);
            wx.setStorageSync('userInfo', res.user);
            wx.showToast({ title: '微信登录成功' });
            setTimeout(() => {
                wx.switchTab({ url: '/pages/center/index' });
            }, 1000);
        }
    });
  }
});

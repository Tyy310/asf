const { request } = require('../../utils/request.js');

Page({
  data: {
    content: '',
    contact: '',
    images: []
  },

  handleInput(e) {
    this.setData({ content: e.detail.value });
  },

  handleContact(e) {
    this.setData({ contact: e.detail.value });
  },

  chooseImage() {
    wx.chooseImage({
      count: 3,
      success: (res) => {
        this.setData({
          images: this.data.images.concat(res.tempFilePaths)
        });
      }
    });
  },

  submit() {
    if (!this.data.content) {
      wx.showToast({ title: '请输入反馈内容', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '提交中' });
    request('/feedback/submit', 'POST', {
      content: this.data.content,
      contact: this.data.contact,
      images: this.data.images
    }).then(res => {
      wx.hideLoading();
      if (res.code === 0) {
        wx.showToast({ title: '感谢您的反馈' });
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }
    });
  }
});

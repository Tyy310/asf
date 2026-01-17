const { request } = require('../../utils/request.js');

Page({
  data: {
    hotelId: 0,
    score: 5,
    content: '',
    images: [],
    isAnonymous: false,
    scoreText: ['非常差', '差', '一般', '满意', '超棒']
  },

  onLoad(options) {
    this.setData({ hotelId: options.hotelId });
  },

  setScore(e) {
    this.setData({ score: e.currentTarget.dataset.score });
  },

  handleInput(e) {
    this.setData({ content: e.detail.value });
  },

  chooseImage() {
    wx.chooseImage({
      count: 9 - this.data.images.length,
      success: (res) => {
        // Mock upload or real upload
        this.setData({
          images: this.data.images.concat(res.tempFilePaths)
        });
      }
    });
  },

  delImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = this.data.images;
    images.splice(index, 1);
    this.setData({ images });
  },

  toggleAnonymous(e) {
    this.setData({ isAnonymous: e.detail.value.length > 0 });
  },

  submit() {
    if (!this.data.content) {
      wx.showToast({ title: '写点什么吧~', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '发布中...' });
    
    request('/comment/submit', 'POST', {
      hotelId: this.data.hotelId,
      score: this.data.score,
      content: this.data.content,
      images: this.data.images,
      isAnonymous: this.data.isAnonymous
    }).then(res => {
      wx.hideLoading();
      if (res.code === 0) {
        wx.showToast({ title: '评价成功' });
        wx.setStorageSync('refreshComments', true);
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }
    });
  }
});

const { request } = require('../../utils/request.js');

Page({
  data: {
    room: {},
    current: 0,
    checkInDate: '01-16',
    checkOutDate: '01-17'
  },

  onLoad: function(options) {
    const id = options.id;
    this.getRoomDetail(id);
    
    // Get dates from storage or default
    const searchParams = wx.getStorageSync('searchParams');
    if(searchParams && searchParams.checkIn && searchParams.checkOut) {
         this.setData({
             checkInDate: this.formatDate(new Date(searchParams.checkIn)),
             checkOutDate: this.formatDate(new Date(searchParams.checkOut))
         });
    } else {
         const today = new Date();
         const tomorrow = new Date(today);
         tomorrow.setDate(today.getDate() + 1);
         this.setData({
             checkInDate: this.formatDate(today),
             checkOutDate: this.formatDate(tomorrow)
         });
    }
  },

  formatDate(date) {
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${month}-${day}`;
  },

  getRoomDetail(id) {
    // In real app, call /kefangxinxi/detail
    // Here we use list mock and find by id
    request('/kefangxinxi/list', 'GET').then(res => {
      if (res.code === 0) {
        const room = res.data.list.find(r => r.id == id);
        if (room) {
          this.setData({ room });
          // Ensure images array exists
          if (!room.images || room.images.length === 0) {
              this.setData({
                  'room.images': [room.kefangtupian]
              });
          }
        }
      }
    });
  },

  onSwiperChange(e) {
    this.setData({ current: e.detail.current });
  },

  previewImage(e) {
      const current = e.currentTarget.dataset.current;
      wx.previewImage({
          urls: this.data.room.images,
          current: current
      });
  },

  goBack() {
    wx.navigateBack();
  },

  toBook() {
    const room = this.data.room;
    wx.setStorageSync('currentRoom', room);
    wx.navigateTo({
      url: `/pages/booking/index?id=${room.id}`
    });
  }
});

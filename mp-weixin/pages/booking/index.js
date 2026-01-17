const { request } = require('../../utils/request.js');

Page({
  data: {
    room: {},
    name: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    today: '',
    totalPrice: 0
  },

  onLoad(options) {
    const room = wx.getStorageSync('currentRoom');
    if (room) {
      this.setData({ room, totalPrice: room.kefangjiage });
    }
    
    // Set today
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    this.setData({ today, checkIn: today });
    
    // Auto fill user info
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({ 
        name: userInfo.username || '', 
        phone: userInfo.phone || '' 
      });
    }
  },

  bindDateChange(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail.value });
    this.calculatePrice();
  },

  handleInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail.value });
  },

  calculatePrice() {
    const { checkIn, checkOut, room } = this.data;
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diff = end - start;
      const days = diff / (1000 * 60 * 60 * 24);
      if (days > 0) {
        this.setData({ totalPrice: days * room.kefangjiage });
      } else {
         this.setData({ totalPrice: room.kefangjiage }); // Min 1 day or invalid
      }
    }
  },

  submitOrder() {
    const { room, name, phone, checkIn, checkOut, totalPrice } = this.data;
    if (!name || !phone || !checkIn || !checkOut) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }
    
    if (new Date(checkOut) <= new Date(checkIn)) {
       wx.showToast({ title: '离店日期需晚于入住', icon: 'none' });
       return;
    }

    // Simulate WeChat Payment
    wx.showLoading({ title: '正在发起支付...' });
    
    setTimeout(() => {
        wx.hideLoading();
        // Payment Success Simulation
        wx.showToast({ title: '支付成功', icon: 'success' });
        
        // Then Submit Order
        wx.showLoading({ title: '生成订单中...' });
        request('/order/submit', 'POST', {
          roomId: room.id,
          roomName: room.kefangmingcheng || room.name,
          hotelId: room.hotelId || 1,
          name,
          phone,
          checkIn,
          checkOut,
          totalPrice
        }).then(res => {
          wx.hideLoading();
          if (res.code === 0) {
            // wx.showToast({ title: '预订成功' }); // Already showed payment success
            setTimeout(() => {
              wx.switchTab({ url: '/pages/order/list' });
            }, 1000);
          }
        });
    }, 1500);
  }
});

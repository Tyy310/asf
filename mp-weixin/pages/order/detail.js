Page({
  data: {
    order: {},
    days: 1
  },

  onLoad(options) {
    const order = wx.getStorageSync('currentOrder');
    if (order) {
      this.setData({ order });
      this.calculateDays(order.checkIn, order.checkOut);
    }
  },

  calculateDays(startStr, endStr) {
    if (startStr && endStr) {
      const start = new Date(startStr);
      const end = new Date(endStr);
      const diff = end - start;
      const days = diff / (1000 * 60 * 60 * 24);
      this.setData({ days: days > 0 ? days : 1 });
    }
  },

  cancelOrder() {
    wx.showModal({
      title: '提示',
      content: '确定要取消订单吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '订单已取消' });
          // In real app, call API to cancel
          setTimeout(() => {
            wx.navigateBack();
          }, 1000);
        }
      }
    });
  },

  toComment() {
    wx.navigateTo({
        url: `/pages/comment/add?orderId=${this.data.order.id}`
    });
  }
});

const { request } = require('../../utils/request.js');

Page({
  data: {
    activeTab: 0,
    list: [],
    allList: []
  },

  onShow() {
    this.getOrderList();
  },

  switchTab(e) {
    const index = parseInt(e.currentTarget.dataset.index);
    this.setData({ activeTab: index });
    this.filterList();
  },

  getOrderList() {
    request('/order/list', 'GET').then(res => {
      if (res.code === 0) {
        this.setData({ allList: res.data.list });
        this.filterList();
      }
    });
  },

  filterList() {
    const { activeTab, allList } = this.data;
    let list = [];
    if (activeTab === 0) {
      list = allList;
    } else if (activeTab === 1) {
      // 待入住 (assuming mock status logic)
      list = allList.filter(item => item.status === '已支付' || item.status === '待入住');
    } else if (activeTab === 2) {
      list = allList.filter(item => item.status === '已完成');
    }
    this.setData({ list });
  },

  toDetail(e) {
    const id = e.currentTarget.dataset.id;
    // Store current order to avoid another fetch for detail
    const order = this.data.allList.find(o => o.id == id);
    wx.setStorageSync('currentOrder', order);
    wx.navigateTo({
      url: `/pages/order/detail?id=${id}`
    });
  },

  toComment(e) {
     const id = e.currentTarget.dataset.id;
     wx.navigateTo({
         url: `/pages/comment/add?orderId=${id}`
     });
  }
});

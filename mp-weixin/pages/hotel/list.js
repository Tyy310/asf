const { request } = require('../../utils/request.js');

Page({
  data: {
    keyword: '',
    list: [],
    searchParams: null,
    
    // Sorting
    currentSort: 'smart', // smart, distance, price_asc, price_desc
    priceSortOrder: null, // asc or desc, for toggling
  },

  onLoad(options) {
    if (options.keyword) {
      this.setData({ keyword: options.keyword });
      this.search();
    } else {
      this.search();
    }
  },

  onShow() {
      // Check for params from home search
      const searchParams = wx.getStorageSync('searchParams');
      if (searchParams) {
          this.setData({ searchParams });
          wx.removeStorageSync('searchParams');
          this.searchWithParams(searchParams);
      }
  },

  goBack() {
      wx.navigateBack({
          fail: () => {
              wx.switchTab({ url: '/pages/index/index' });
          }
      });
  },

  onInput(e) {
    this.setData({ keyword: e.detail.value });
  },

  onSearch() {
    this.search();
  },

  handleSort(e) {
      const type = e.currentTarget.dataset.type;
      this.setData({ currentSort: type });
      // Reset price toggle if switching to other tabs
      if (type !== 'price_asc' && type !== 'price_desc') {
          this.setData({ priceSortOrder: null });
      }
      this.search();
  },

  togglePriceSort() {
      let nextOrder = 'asc';
      if (this.data.priceSortOrder === 'asc') {
          nextOrder = 'desc';
      }
      this.setData({
          currentSort: `price_${nextOrder}`,
          priceSortOrder: nextOrder
      });
      this.search();
  },

  openFilterModal() {
      wx.showToast({ title: '筛选功能开发中', icon: 'none' });
  },

  search() {
    const params = {
        keyword: this.data.keyword,
        sort: this.data.currentSort
    };

    wx.showLoading({ title: '加载中...' });

    request('/hotel/list', 'GET', params).then(res => {
      wx.hideLoading();
      if (res.code === 0) {
        this.setData({ list: res.data.list });
      }
    });
  },

  searchWithParams(params) {
      // For now, integrate params into keyword search or separate logic
      // This demo just logs it and triggers standard search
      console.log('Searching with params:', params);
      
      // If LBS type
      if (params.type === 'nearby') {
          this.setData({ currentSort: 'distance' });
      }

      this.search();
  },

  toDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/hotel/detail?id=${id}`
    });
  }
});

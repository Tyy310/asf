const { request } = require('../../utils/request.js');

Page({
  data: {
    hotelId: 0,
    list: [],
    currentFilter: 'all',
    page: 1,
    loading: false,
    hasMore: true
  },

  onLoad(options) {
    this.setData({ hotelId: options.hotelId || 1 });
    this.loadComments(true);
  },
  
  onShow() {
      // Refresh list if returning from add page
      const refresh = wx.getStorageSync('refreshComments');
      if (refresh) {
          wx.removeStorageSync('refreshComments');
          this.loadComments(true);
      }
  },

  setFilter(e) {
    const type = e.currentTarget.dataset.type;
    if (this.data.currentFilter === type) return;
    this.setData({ currentFilter: type });
    this.loadComments(true);
  },

  loadComments(reset = false) {
    if (this.data.loading) return;
    if (!reset && !this.data.hasMore) return;

    this.setData({ loading: true });
    if (reset) {
        this.setData({ list: [], page: 1, hasMore: true });
    }

    const params = {
        hotelId: this.data.hotelId,
        filter: this.data.currentFilter,
        page: this.data.page
    };

    request('/comment/list', 'GET', params).then(res => {
        if (res.code === 0) {
            const newList = res.data.list;
            this.setData({
                list: reset ? newList : this.data.list.concat(newList),
                page: this.data.page + 1,
                hasMore: newList.length >= 10, // Assume 10 per page
                loading: false
            });
        } else {
            this.setData({ loading: false });
        }
    }).catch(() => {
        this.setData({ loading: false });
    });
  },

  loadMore() {
      this.loadComments();
  },

  previewImage(e) {
      const { urls, current } = e.currentTarget.dataset;
      wx.previewImage({
          urls,
          current
      });
  },

  toAdd() {
      wx.navigateTo({
          url: `/pages/comment/add?hotelId=${this.data.hotelId}`
      });
  }
});

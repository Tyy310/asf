const { request } = require('../../utils/request.js');

Page({
  data: {
    hotel: {},
    rooms: [],
    commentCount: 128
  },

  onLoad: function(options) {
    const hotelId = options.id || 1;
    this.getHotelDetail(hotelId);
    this.getRoomList(hotelId);
  },

  getHotelDetail(id) {
    request('/hotel/list', 'GET').then(res => {
      if (res.code === 0) {
        // Mock finding hotel by id from list
        const hotel = res.data.list.find(h => h.id == id) || res.data.list[0];
        this.setData({ hotel });
        wx.setNavigationBarTitle({ title: hotel.name });
      }
    });
  },

  getRoomList(hotelId) {
    request('/kefangxinxi/list', 'GET', { hotelId }).then(res => {
      if (res.code === 0) {
        // Filter mock rooms by hotelId if we had that logic in mock, 
        // but for now just show all or filter if mock data has hotelId
        let rooms = res.data.list;
        if(hotelId) {
             rooms = rooms.filter(r => r.hotelId == hotelId);
        }
        if(rooms.length === 0) rooms = res.data.list; // Fallback
        this.setData({ rooms });
      }
    });
  },

  openLocation() {
    const { latitude, longitude, name, address } = this.data.hotel;
    wx.openLocation({
      latitude,
      longitude,
      name,
      address
    });
  },

  toRoomDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/kefang/detail?id=${id}`
    });
  },

  toBook(e) {
    const id = e.currentTarget.dataset.id;
    const room = this.data.rooms.find(r => r.id == id);
    // Pass room data to booking page
    wx.setStorageSync('currentRoom', room);
    wx.navigateTo({
      url: `/pages/booking/index?id=${id}`
    });
  },

  toComments() {
    wx.navigateTo({
      url: `/pages/comment/list?hotelId=${this.data.hotel.id || 1}`
    });
  }
});

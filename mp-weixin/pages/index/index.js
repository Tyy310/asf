const { request } = require('../../utils/request.js');

Page({
  data: {
    // Top Banner
    bannerList: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    ],
    
    // Search Fields
    checkInDate: '', // Display string
    checkOutDate: '', // Display string
    checkInValue: '', // 'YYYY-MM-DD' for picker
    checkOutValue: '', // 'YYYY-MM-DD' for picker
    
    peopleCount: 1,
    peopleRange: [1, 2, 3, 4, '5+'],

    destination: '北京',
    region: ['北京市', '北京市', '东城区'], // Default picker value

    // Nav Grid
    navItems: [
      { id: 1, name: '全景看房', icon: '/images/panorama.png', color: '#FFB74D' },
      { id: 2, name: '特价房源', icon: '/images/sale.png', color: '#FF7043' },
      { id: 3, name: '周边好店', icon: '/images/location.png', color: '#4DB6AC' },
      { id: 4, name: '积分商城', icon: '/images/mall.png', color: '#9575CD' }
    ],

    hotelList: []
  },

  onLoad: function() {
    this.initDates();
    this.getHotelList();
  },

  initDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    this.setData({
      checkInDate: this.formatDateDisplay(today),
      checkOutDate: this.formatDateDisplay(tomorrow),
      checkInValue: this.formatDateValue(today),
      checkOutValue: this.formatDateValue(tomorrow)
    });
  },

  formatDateDisplay(date) {
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  },
  
  formatDateValue(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  openCalendar() {
    wx.navigateTo({
      url: `/pages/common/calendar/index?startDate=${this.data.checkInValue}&endDate=${this.data.checkOutValue}`
    });
  },

  bindRegionChange(e) {
    const region = e.detail.value;
    let displayDest = region[1]; 
    if (region[0] === region[1]) { 
        displayDest = region[2]; 
    }
    
    this.setData({
      region: region,
      destination: displayDest
    });
  },

  bindPeopleChange(e) {
    this.setData({
      peopleCount: this.data.peopleRange[e.detail.value]
    });
  },

  getHotelList() {
    request('/hotel/list', 'GET').then(res => {
      if (res.code === 0) {
        const list = res.data.list.map(item => ({
           ...item,
           remainingRooms: Math.floor(Math.random() * 5) + 1 
        }));
        this.setData({
          hotelList: list
        });
      }
    });
  },

  handleNearbySearch() {
    wx.getSetting({
      success: (res) => {
        if (!res.authSetting['scope.userLocation']) {
          wx.authorize({
            scope: 'scope.userLocation',
            success: () => {
              this.getLocation();
            },
            fail: () => {
              wx.showModal({
                title: '权限提示',
                content: '需要获取您的地理位置以推荐附近酒店',
                success: (res) => {
                  if (res.confirm) {
                    wx.openSetting();
                  }
                }
              });
            }
          });
        } else {
          this.getLocation();
        }
      }
    });
  },

  getLocation() {
    wx.showLoading({ title: '定位中...' });
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        const { latitude, longitude } = res;
        
        // Mock reverse geocoding or just set destination text
        // In real app, call map API to get address
        this.setData({ 
            destination: '当前位置',
            region: ['当前位置'] 
        });

        const params = {
          type: 'nearby',
          latitude,
          longitude,
          checkIn: this.data.checkInValue,
          checkOut: this.data.checkOutValue,
          people: this.data.peopleCount
        };

        wx.setStorageSync('searchParams', params);
        wx.hideLoading();
        wx.switchTab({
          url: '/pages/hotel/list'
        });
      },
      fail: (err) => {
        wx.hideLoading();
        wx.showToast({ title: '定位失败，请手动选择', icon: 'none' });
      }
    });
  },

  toSearch() {
    const params = {
      destination: this.data.destination,
      checkIn: this.data.checkInValue,
      checkOut: this.data.checkOutValue,
      people: this.data.peopleCount
    };
    
    // Save params to storage for TabBar page
    wx.setStorageSync('searchParams', params);
    
    // Switch to TabBar page
    wx.switchTab({
      url: '/pages/hotel/list'
    });
  },

  toHotelDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/hotel/detail?id=${id}`
    });
  }
});

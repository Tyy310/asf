const baseUrl = "http://localhost:8080/ssmr56vv";

// Mock Data
const mockHotels = [
  {
    id: 1,
    name: '北京王府井希尔顿酒店',
    address: '北京市东城区王府井东街8号',
    price: 899,
    score: 4.8,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    tags: ['五星级', '地铁周边', '购物便捷'],
    distance: '2.5km',
    latitude: 39.9168,
    longitude: 116.4116
  },
  {
    id: 2,
    name: '北京国贸大酒店',
    address: '北京市朝阳区建国门外大街1号',
    price: 1288,
    score: 4.9,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    tags: ['豪华', '地标建筑', '云端视野'],
    distance: '5.1km',
    latitude: 39.9103,
    longitude: 116.4578
  },
  {
    id: 3,
    name: '北京三里屯CHAO酒店',
    address: '北京市朝阳区工人体育场东路4号',
    price: 1050,
    score: 4.7,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    tags: ['设计感', '潮流', '艺术'],
    distance: '4.8km',
    latitude: 39.9332,
    longitude: 116.4530
  },
  {
    id: 4,
    name: '北京瑰丽酒店',
    address: '北京市朝阳区呼家楼京广中心',
    price: 1600,
    score: 4.9,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    tags: ['奢华', 'SPA', '商务'],
    distance: '3.9km',
    latitude: 39.9231,
    longitude: 116.4632
  },
  {
    id: 5,
    name: '全季酒店(天安门广场店)',
    address: '北京市西城区前门西大街',
    price: 450,
    score: 4.6,
    image: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    tags: ['经济', '舒适', '景点周边'],
    distance: '1.2km',
    latitude: 39.9008,
    longitude: 116.3956
  }
];

// Mock Orders (Memory Storage)
let mockOrders = [
  {
    id: 1001,
    roomName: '豪华大床房',
    hotelName: '北京王府井希尔顿酒店',
    checkIn: '2023-10-01',
    checkOut: '2023-10-03',
    totalPrice: 1798,
    status: '已完成',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    createTime: '2023-09-28 10:00:00'
  }
];

// Mock Room List (Detailed)
let mockRooms = [
    {
        id: 101,
        hotelId: 1,
        kefangmingcheng: '优享·单间-2份早餐',
        mianji: '20m²',
        louceng: '2-6层',
        wifi: '免费',
        chuanghu: '有窗',
        keyan: '允许吸烟',
        ruzhurenshu: 2,
        chuangxing: '1张1.35米双人床',
        zaocan: '2份早餐',
        kefangtupian: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        kefangjiage: 172,
        yuanjia: 238,
        youhui: 66,
        tags: ['含早', '免费取消']
    },
    {
        id: 102,
        hotelId: 1,
        kefangmingcheng: '豪华大床房',
        mianji: '35m²',
        louceng: '8-12层',
        wifi: '免费',
        chuanghu: '落地窗',
        keyan: '无烟',
        ruzhurenshu: 2,
        chuangxing: '1张2米大床',
        zaocan: '双早',
        kefangtupian: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        kefangjiage: 268,
        yuanjia: 328,
        youhui: 60,
        tags: ['含早', '免费取消']
    }
];

// Mock Comments
let mockComments = [
    {
        id: 1,
        nickname: 'Alice',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
        score: 5,
        content: '非常棒的入住体验，房间很大，服务也很贴心！',
        time: '2023-10-05',
        images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'],
        reply: '感谢您的好评，期待下次光临！'
    },
    {
        id: 2,
        nickname: 'Bob',
        avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
        score: 4,
        content: '位置很好，就是隔音稍微有点一般。',
        time: '2023-10-02',
        images: []
    }
];

/**
 * 封装微信请求
 */
const request = (url, method, data, header = {}) => {
  let token = wx.getStorageSync('token');
  if (token) {
    header['Token'] = token;
  }
  
  return new Promise((resolve, reject) => {
    // --- Mock Logic Start ---
    console.log(`[Mock Request] ${method} ${url}`, data);
    
    // Room List Mock (kefangxinxi)
    if (url.includes('/kefangxinxi/list')) {
        setTimeout(() => {
            let list = [...mockRooms];
            if (data && data.hotelId) {
                list = list.filter(r => r.hotelId == data.hotelId);
            }
            // If empty (e.g. hotelId not 1), just return all for demo
            if (list.length === 0) list = mockRooms;

            resolve({
                code: 0,
                msg: 'success',
                data: {
                    list: list,
                    total: list.length
                }
            });
        }, 500);
        return;
    }

    // Comment List Mock
    if (url.includes('/comment/list')) {
        setTimeout(() => {
            let list = [...mockComments];
            // Mock filter
            if (data.filter === 'pic') {
                list = list.filter(c => c.images && c.images.length > 0);
            } else if (data.filter === 'good') {
                list = list.filter(c => c.score >= 4);
            } else if (data.filter === 'bad') {
                list = list.filter(c => c.score <= 3);
            }
            
            resolve({
                code: 0,
                msg: 'success',
                data: {
                    list: list,
                    total: list.length
                }
            });
        }, 500);
        return;
    }

    // Comment Submit Mock
    if (url.includes('/comment/submit')) {
        setTimeout(() => {
            const userInfo = wx.getStorageSync('userInfo') || { nickname: '微信用户', avatar: '' };
            const newComment = {
                id: Date.now(),
                nickname: data.isAnonymous ? '匿名用户' : userInfo.nickname,
                avatar: data.isAnonymous ? '/images/default-avatar.png' : (userInfo.avatar || 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132'),
                score: data.score,
                content: data.content,
                time: new Date().toLocaleDateString(),
                images: data.images || []
            };
            mockComments.unshift(newComment);
            
            resolve({
                code: 0,
                msg: '评价成功'
            });
        }, 800);
        return;
    }

    // Login Mock
    if (url.includes('/login') || url.includes('/register')) {
        setTimeout(() => {
            resolve({
              code: 0,
              msg: '登录成功',
              token: 'mock-token-1234567890',
              user: {
                id: 1,
                nickname: '微信用户',
                avatar: 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
                phone: data.phone || '13800138000'
              }
            });
        }, 500);
        return;
    }

    // Order Submit Mock
    if (url.includes('/order/submit')) {
        setTimeout(() => {
            const newOrder = {
                id: Date.now(),
                ...data,
                hotelName: '北京王府井希尔顿酒店', // Mock hotel name if not provided
                status: '待入住',
                image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', // Mock image
                createTime: new Date().toLocaleString()
            };
            mockOrders.unshift(newOrder); // Add to beginning
            
            resolve({
                code: 0,
                msg: '下单成功',
                data: { orderId: newOrder.id }
            });
        }, 1500); // Simulate payment delay
        return;
    }

    // Order List Mock
    if (url.includes('/order/list')) {
        setTimeout(() => {
            resolve({
                code: 0,
                msg: 'success',
                data: {
                    list: mockOrders,
                    total: mockOrders.length
                }
            });
        }, 500);
        return;
    }

    // Hotel List Mock
    if (url.includes('/hotel/list')) {
        setTimeout(() => {
            let list = [...mockHotels];
            
            // Filter by keyword
            if (data && data.keyword) {
               list = list.filter(h => h.name.includes(data.keyword));
            }

            // LBS Logic (Mock distance sorting) or Sort Parameter
            if ((data && data.type === 'nearby') || (data && data.sort === 'distance')) {
               list = list.map(h => ({
                   ...h,
                   distance: h.distance || (Math.random() * 10).toFixed(1) + 'km'
               })).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
            } else if (data && data.sort === 'price_asc') {
                list = list.sort((a, b) => a.price - b.price);
            } else if (data && data.sort === 'price_desc') {
                list = list.sort((a, b) => b.price - a.price);
            }

            resolve({
              code: 0,
              msg: 'success',
              data: {
                 list: list,
                 total: list.length
              }
            });
        }, 500); // Simulate network delay
        return;
    }
    // --- Mock Logic End ---

    // Real Request (Fallback)
    wx.request({
      url: baseUrl + url,
      method: method,
      data: data,
      header: {
        'content-type': 'application/json',
        ...header
      },
      success: (res) => {
        if (res.data.code === 0) {
          resolve(res.data);
        } else if (res.data.code === 401) {
          wx.showToast({ title: '登录已过期', icon: 'none' });
          wx.removeStorageSync('token');
          reject(res.data);
        } else {
          // If real request fails (e.g. 404), try to resolve with mock if available? 
          // No, better to stick to mock block above.
          wx.showToast({ title: res.data.msg || '请求失败', icon: 'none' });
          reject(res.data);
        }
      },
      fail: (err) => {
        // If network error (e.g. server down), we can also fallback to mock for demo purposes
        // But for now, let's trust the explicit mock block above.
        wx.showToast({ title: '网络错误', icon: 'none' });
        reject(err);
      }
    });
  });
}

/**
 * 处理图片路径，加上域名
 */
const formatImg = (imgUrl) => {
    if (!imgUrl) return '';
    if (imgUrl.startsWith('http')) return imgUrl;
    return baseUrl + '/' + imgUrl;
}

module.exports = {
  request,
  baseUrl,
  formatImg
}

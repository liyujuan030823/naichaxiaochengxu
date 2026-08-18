Page({
  data: {
    orderId: '',
    orderInfo: {
      orderNo: '',
      createTime: '',
      status: 0, // 0-待支付 1-待接单 2-配送中 3-已送达 4-已完成 5-已取消
      statusText: '',
      totalAmount: 0,
      deliveryFee: 5,
      cutMoney: 0,
      products: [],
      address: {},
      rider: null, // 骑手信息
      estimatedTime: '', // 预计送达时间
      note: '' // 订单备注
    },
    statusList: ['待支付', '待接单', '配送中', '已送达', '已完成', '已取消'],
    statusDescList: [
      '等待支付',
      '商家正在备货中',
      '骑手正在火速配送中',
      '订单已送达，请确认收货',
      '订单已完成',
      '订单已取消'
    ]
  },

  onLoad(options) {
    // 从缓存中获取订单信息
    this.getOrderFromStorage();
  },

  // 从缓存中获取订单信息
  getOrderFromStorage() {
    try {
      const cartList = wx.getStorageSync('takeout_cart') || [];
      const totalAmount = wx.getStorageSync('takeout_total') || 0;
      const address = wx.getStorageSync('takeout_address') || {};
      const note = wx.getStorageSync('takeout_note') || '';
      
      // 计算优惠金额
      const cutMoney = totalAmount >= 20 ? 3 : 0;
      
      // 生成订单号
      const orderNo = this.generateOrderNo();
      
      // 计算预计送达时间（当前时间 + 30分钟）
      const estimatedTime = this.calculateEstimatedTime();

      // 构建订单信息
      const orderInfo = {
        orderNo: orderNo,
        createTime: new Date().toLocaleString(),
        status: 0, // 初始状态：待支付
        statusText: this.data.statusList[0],
        totalAmount: totalAmount + this.data.orderInfo.deliveryFee - cutMoney,
        deliveryFee: this.data.orderInfo.deliveryFee,
        cutMoney: cutMoney,
        products: cartList.map(item => ({
          name: item.name,
          spec: item.detail, // 规格信息（如：大杯/少糖/热饮）
          price: item.sum / item.number, // 单价
          quantity: item.number
        })),
        address: address,
        note: note,
        estimatedTime: estimatedTime
      };

      this.setData({
        orderInfo: orderInfo
      });

      // 将完整的订单信息存入缓存
      wx.setStorageSync('current_takeout_order', orderInfo);

    } catch (e) {
      console.error('获取订单信息失败:', e);
      wx.showToast({
        title: '获取订单信息失败',
        icon: 'none'
      });
    }
  },

  // 生成订单号
  generateOrderNo() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `WM${year}${month}${day}${random}`;
  },

  // 计算预计送达时间
  calculateEstimatedTime() {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 30); // 当前时间加30分钟
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  // 支付订单
  payOrder() {
    wx.showLoading({
      title: '正在支付',
    });

    // 模拟支付过程
    setTimeout(() => {
      wx.hideLoading();
      
      // 更新订单状态
      const orderInfo = this.data.orderInfo;
      orderInfo.status = 1; // 更新为待接单状态
      orderInfo.statusText = this.data.statusList[1];
      
      this.setData({ orderInfo });
      
      // 更新缓存中的订单信息
      wx.setStorageSync('current_takeout_order', orderInfo);

      // 清除购物车数据
      wx.removeStorageSync('takeout_cart');
      wx.removeStorageSync('takeout_total');
      
      wx.showToast({
        title: '支付成功',
        icon: 'success',
        duration: 2000,
        success: () => {
          // 支付成功后，模拟订单状态变化
          this.simulateOrderProgress();
        }
      });
    }, 1500);
  },

  // 模拟订单进度
  simulateOrderProgress() {
    // 模拟商家接单
    setTimeout(() => {
      const orderInfo = this.data.orderInfo;
      orderInfo.status = 2; // 配送中
      orderInfo.statusText = this.data.statusList[2];
      orderInfo.rider = {
        name: '李师傅',
        phone: '155****9999'
      };
      this.setData({ orderInfo });
      wx.setStorageSync('current_takeout_order', orderInfo);
    }, 5000);

    // 模拟送达
    setTimeout(() => {
      const orderInfo = this.data.orderInfo;
      orderInfo.status = 3; // 已送达
      orderInfo.statusText = this.data.statusList[3];
      this.setData({ orderInfo });
      wx.setStorageSync('current_takeout_order', orderInfo);
    }, 10000);
  },

  // 确认收货
  confirmReceive() {
    wx.showModal({
      title: '确认收货',
      content: '确认已收到商品？',
      success: (res) => {
        if (res.confirm) {
          const orderInfo = this.data.orderInfo;
          orderInfo.status = 4; // 已完成
          orderInfo.statusText = this.data.statusList[4];
          
          this.setData({ orderInfo });
          wx.setStorageSync('current_takeout_order', orderInfo);
          
          wx.showToast({
            title: '确认收货成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 取消订单
  cancelOrder() {
    wx.showModal({
      title: '取消订单',
      content: '确认要取消订单吗？',
      success: (res) => {
        if (res.confirm) {
          const orderInfo = this.data.orderInfo;
          orderInfo.status = 5; // 已取消
          orderInfo.statusText = this.data.statusList[5];
          
          this.setData({ orderInfo });
          wx.setStorageSync('current_takeout_order', orderInfo);
          
          // 清除购物车数据
          wx.removeStorageSync('takeout_cart');
          wx.removeStorageSync('takeout_total');
          
          wx.showToast({
            title: '订单已取消',
            icon: 'success'
          });
        }
      }
    });
  },

  // 拨打骑手电话
  callRider() {
    if (this.data.orderInfo.rider && this.data.orderInfo.rider.phone) {
      wx.makePhoneCall({
        phoneNumber: this.data.orderInfo.rider.phone.replace(/\*/g, '')
      });
    }
  }
}); 
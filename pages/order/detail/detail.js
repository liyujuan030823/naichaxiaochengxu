// pages/order/detail/detail.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    orderId: '',
    orderNo: 'C097',  // 设置默认值
    status: '制作中',
    statusDesc: '饮品制作中,尽快为你服务',
    orderInfo: {
      orderNo: '',
      createTime: '',
      status: 0, // 0-待付款 1-待发货 2-待收货 3-已完成 4-已取消
      statusText: '',
      totalAmount: 0,
      products: [],
      address: {}
    },
    statusList: ['待付款', '待发货', '待收货', '已完成', '已取消']
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 确保页面加载时立即初始化数据
    this.generateOrderInfo();
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  // 生成取餐号（类似 C001、C002 这样的格式）
  generatePickupNo() {
    const num = Math.floor(Math.random() * 999) + 1;
    return `C${num.toString().padStart(3, '0')}`;
  },

  // 生成订单号（年月日时分秒+4位随机数）
  generateOrderNo() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    
    return `WD${year}${month}${day}${hour}${minute}${second}${random}`;
  },

  // 格式化时间
  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    const second = String(date.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
  },

  // 生成订单信息
  generateOrderInfo() {
    const now = new Date();
    const orderNo = this.generateOrderNo();
    const pickupNo = this.generatePickupNo();
    
    this.setData({
      orderNo: pickupNo,
      orderInfo: {
        orderNo: orderNo,
        createTime: this.formatDate(now)
      }
    });
  },

  // 获取订单详情
  getOrderDetail() {
    // 这里应该调用实际的API接口
    // 目前使用模拟数据
    const mockData = {
      orderNo: 'ON' + Date.now(),
      createTime: new Date().toLocaleString(),
      status: 0,
      totalAmount: 99.00,
      products: [{
        id: 1,
        name: '示例商品',
        price: 99.00,
        quantity: 1,
        image: '/images/default.png'
      }],
      address: {
        name: '张三',
        phone: '13800138000',
        detail: '北京市朝阳区xx街道xx号'
      }
    }

    this.setData({
      'orderInfo': mockData,
      'orderInfo.statusText': this.data.statusList[mockData.status]
    })
  },

  // 支付订单
  handlePayOrder() {
    wx.showModal({
      title: '提示',
      content: '确认支付该订单？',
      success: (res) => {
        if (res.confirm) {
          // 这里调用支付接口
          wx.showToast({
            title: '支付成功',
            icon: 'success'
          })
        }
      }
    })
  },

  // 取消订单
  handleCancelOrder() {
    wx.showModal({
      title: '提示',
      content: '确认取消该订单？',
      success: (res) => {
        if (res.confirm) {
          // 这里调用取消订单接口
          wx.showToast({
            title: '订单已取消',
            icon: 'success'
          })
        }
      }
    })
  },

  // 确认收货
  handleConfirmReceive() {
    wx.showModal({
      title: '提示',
      content: '确认已收到商品？',
      success: (res) => {
        if (res.confirm) {
          // 这里调用确认收货接口
          wx.showToast({
            title: '确认收货成功',
            icon: 'success'
          })
        }
      }
    })
  }
})
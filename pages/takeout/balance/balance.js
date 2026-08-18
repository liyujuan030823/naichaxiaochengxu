Page({
  data: {
    cartList: [],
    sumMonney: 0,
    cutMonney: 0,
    cupNumber: 0,
    address: null,
    deliveryFee: 5,
    totalAmount: 0
  },

  onLoad() {
    const cartList = wx.getStorageSync('takeout_cart');
    const sumMonney = wx.getStorageSync('takeout_total');
    const address = wx.getStorageSync('takeout_address');
    const cutMonney = sumMonney > 19 ? 3 : 0;
    const totalAmount = sumMonney - cutMonney + this.data.deliveryFee;

    this.setData({
      cartList,
      sumMonney,
      cutMonney,
      address,
      totalAmount,
      cupNumber: cartList.length
    });
  },

  // 提交订单
  submitOrder() {
    wx.showLoading({
      title: '正在下单',
    });

    // 这里应该调用后端API
    setTimeout(() => {
      wx.hideLoading();
      wx.navigateTo({
        url: '../detail/detail'
      });
    }, 1500);
  }
}); 
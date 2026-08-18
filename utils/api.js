// 添加地址相关的API接口
const API_BASE_URL = 'http://your-server-url/api'; // 替换成你的服务器地址

const addressApi = {
  // 添加收货地址
  addAddress: (data) => {
    return wx.request({
      url: `${API_BASE_URL}/address/add`,
      method: 'POST',
      data: data
    });
  },

  // 获取用户的收货地址列表
  getAddressList: (userId) => {
    return wx.request({
      url: `${API_BASE_URL}/address/list`,
      method: 'GET',
      data: { userId }
    });
  },

  // 更新收货地址
  updateAddress: (data) => {
    return wx.request({
      url: `${API_BASE_URL}/address/update`,
      method: 'POST',
      data: data
    });
  },

  // 删除收货地址
  deleteAddress: (addressId) => {
    return wx.request({
      url: `${API_BASE_URL}/address/delete`,
      method: 'POST',
      data: { addressId }
    });
  }
};

module.exports = {
  addressApi
}; 
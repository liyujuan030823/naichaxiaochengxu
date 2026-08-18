const { addressApi } = require('../../../utils/api.js');

Page({
  data: {
    address: {
      name: '',
      phone: '',
      location: '', // 完整地址
      detail: '',   // 详细地址（门牌号等）
      latitude: '', 
      longitude: ''
    },
    tags: ['家', '公司', '学校', '其他'],
    selectedTag: '家'
  },

  onLoad(options) {
    const editAddress = wx.getStorageSync('edit_address');
    if (editAddress) {
      this.setData({
        address: editAddress,
        selectedTag: editAddress.tag
      });
      return;
    }
    // 不再自动定位，等待用户主动选择
  },

  // 选择位置（仅用微信原生API）
  chooseLocation() {
    wx.chooseLocation({
      success: (res) => {
        this.setData({
          'address.location': res.address,
          'address.latitude': res.latitude,
          'address.longitude': res.longitude,
          'address.detail': res.name
        });
      },
      fail: (err) => {
        wx.showToast({
          title: '选择位置失败',
          icon: 'none'
        });
      }
    });
  },

  // 输入框内容变化
  onInput(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({
      [`address.${field}`]: e.detail.value
    });
  },

  selectTag(e) {
    const tag = e.currentTarget.dataset.tag;
    this.setData({
      selectedTag: tag,
      'address.tag': tag
    });
  },

  // 保存地址
  saveAddress() {
    const { address } = this.data;
    // 表单验证
    if (!address.name.trim()) {
      wx.showToast({
        title: '请输入联系人姓名',
        icon: 'none'
      });
      return;
    }
    if (!address.phone.trim()) {
      wx.showToast({
        title: '请输入联系电话',
        icon: 'none'
      });
      return;
    }
    if (!address.location) {
      wx.showToast({
        title: '请选择收货地址',
        icon: 'none'
      });
      return;
    }
    if (!address.detail.trim()) {
      wx.showToast({
        title: '请输入详细地址',
        icon: 'none'
      });
      return;
    }
    // 保存地址到本地存储
    const addresses = wx.getStorageSync('delivery_addresses') || [];
    const newAddress = {
      ...address,
      id: Date.now().toString(), // 生成一个临时ID
      createTime: new Date().toLocaleString()
    };
    addresses.push(newAddress);
    wx.setStorageSync('delivery_addresses', addresses);
    wx.setStorageSync('current_address', newAddress);
    // 保存到服务器
    wx.request({
      url: 'YOUR_API_URL/address/add', // 替换成你的服务器地址
      method: 'POST',
      data: newAddress,
      success: (res) => {
        if (res.data.code === 0) {
          wx.showToast({
            title: '保存成功',
            icon: 'success',
            success: () => {
              setTimeout(() => {
                wx.navigateBack();
              }, 1500);
            }
          });
        } else {
          wx.showToast({
            title: res.data.msg || '保存失败',
            icon: 'none'
          });
        }
      },
      fail: () => {
        wx.showToast({
          title: '网络错误，请重试',
          icon: 'none'
        });
      }
    });
  },

  // 跳转到全部订单
  goToAllOrders() {
    if (!this.data.userInfo) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      return;
    }
    wx.navigateTo({
      url: '/pages/order/list/list'
    });
  },

  // 跳转到收货地址
  goToAddress() {
    if (!this.data.userInfo) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      return;
    }
    wx.navigateTo({
      url: '/pages/takeout/address/address'
    });
  },

  // 联系客服弹窗
  callService() {
    wx.showModal({
      title: '联系客服',
      content: '请拨打客服电话：123-456-7890',
      showCancel: true,
      confirmText: '拨打',
      success: (res) => {
        if (res.confirm) {
          this.makePhoneCall();
        }
      }
    });
  },

  // 拨打客服电话
  makePhoneCall() {
    wx.makePhoneCall({
      phoneNumber: '123-456-7890'
    });
  }
}); 
// pages/mine/mine.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
      userInfo: null,
      hasUserInfo: false,
      currentTab: 'mine' // 当前选中的标签
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
      // 检查是否有缓存的用户信息
      const userInfo = wx.getStorageSync('userInfo');
      if (userInfo) {
        this.setData({
          userInfo: userInfo,
          hasUserInfo: true
        });
      }
    },

    // 获取用户信息
    getinfo() {
      wx.getUserProfile({
        desc: '用于完善会员资料',
        success: (res) => {
          console.log('获取用户信息成功：', res);
          // 保存用户信息到本地缓存
          wx.setStorageSync('userInfo', res.userInfo);
          this.setData({
            userInfo: res.userInfo,
            hasUserInfo: true
          });
          wx.showToast({
            title: '登录成功',
            icon: 'success'
          });
        },
        fail: (err) => {
          console.log('获取用户信息失败：', err);
          wx.showToast({
            title: '授权失败',
            icon: 'none'
          });
        }
      });
    },

    // 退出登录
    handleLogout() {
      wx.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            // 清除本地缓存的用户信息
            wx.removeStorageSync('userInfo');
            this.setData({
              userInfo: null,
              hasUserInfo: false
            });
            wx.showToast({
              title: '已退出登录',
              icon: 'success'
            });
          }
        }
      });
    },

    // 订单状态概览点击跳转
    goToOrders(e) {
      if (!this.data.userInfo) {
        wx.showToast({
          title: '请先登录',
          icon: 'none'
        });
        return;
      }
      const type = e.currentTarget.dataset.type || '';
      wx.navigateTo({
        url: `/pages/order/list/list?type=${type}`
      });
    },

    // 全部订单跳转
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

    // 收货地址跳转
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

    // 拨打客服电话
    makePhoneCall() {
      wx.makePhoneCall({
        phoneNumber: '123-456-7890'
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
    }
  })
  
  
  
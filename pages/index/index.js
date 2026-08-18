//index.js
//获取应用实例
const app = getApp()

Page({
  data: {
    //轮播图
    imgUrls: [
      '/pages/images/1.jpg',
      '/pages/images/2.jpg',
      '/pages/images/3.jpg'
    ],
    indicatorDots: true,
    autoplay: true,
    interval: 5000,
    duration: 1000
  },
  onLoad: function () {
    
  },
  golist: function () {
    wx.navigateTo({
      url: '../list/list'
    })
  },
  navigateToSelfPickUp() {
    wx.navigateTo({
      url: '/pages/list/list' 
    });
  },
  navigateToTakeOut() {
    wx.navigateTo({
      url: '/pages/takeout/list/list'
    });
  }
})



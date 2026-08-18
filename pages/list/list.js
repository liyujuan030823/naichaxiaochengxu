// pages/list/list.js
Page({
    data: {
      leftitem: [
        {id:1,name:"原叶鲜奶茶"},
        {id:2,name:"轻因专区"},
        {id:3,name:"活力轻果茶"},
        {id:4,name:"青云雪顶集"},
        {id:5,name:"远山鲜沏篇"},
        {id:6,name:"低负担专区"},
        {id:7,name:"小料登台"}
      ],
      rightitem: [
        {id:1,name:"桂馥兰香",price:16,url:"/pages/images/guifulanxiang.png",tag:0},
        {id:1,name:"伯牙绝弦",price:16,url:"/pages/images/boyajuexian.png",tag:0},
        {id:1,name:"万里木兰",price:16,url:"/pages/images/wanlimulan.png",tag:0},
        {id:1,name:"山野栀子",price:16,url:"/pages/images/shanyezhizi.png",tag:0},
        {id:2,name:"七里香",price:18,url:"/pages/images/qilixiang.png",tag:1},
        {id:2,name:"木兰辞",price:16,url:"/pages/images/mulanci.png",tag:4},
        {id:5,name:"琥珀光",price:18,url:"/pages/images/hupoguang.png",tag:1},
        {id:2,name:"白雾红尘",price:18,url:"/pages/images/baiwuhongchen.png",tag:1},
        {id:2,name:"青青糯山",price:15,url:"/pages/images/qingqingnuoshan.png",tag:1},
        {id:3,name:"七里香",price:18,url:"/pages/images/qilixiang.png",tag:2},
        {id:3,name:"琥珀光",price:18,url:"/pages/images/hupoguang.png",tag:2},
        {id:3,name:"千峰翠",price:18,url:"/pages/images/qianfengcui.png",tag:2},
        {id:3,name:"栀香水光柠檬茶",price:18,url:"/pages/images/zhixiangshuiguangningmengcha.png",tag:2},
        {id:4,name:"关山木兰",price:22,url:"/pages/images/guanshanmulan.png",tag:3},
        {id:5,name:"野栀子",price:16,url:"/pages/images/yezhizi.png",tag:4},
        {id:5,name:"醒春山",price:16,url:"/pages/images/xingchunshan.png",tag:4},
        {id:5,name:"万象春",price:16,url:"/pages/images/wanxiangchun.png",tag:4},
        {id:5,name:"云中绿",price:16,url:"/pages/images/yunzhonglv.png",tag:4},
        {id:6,name:"伯牙绝弦",price:16,url:"/pages/images/boyajuexian.png",tag:5},
        {id:6,name:"万里木兰",price:16,url:"/pages/images/wanlimulan.png",tag:5},
        {id:6,name:"山野栀子",price:16,url:"/pages/images/shanyezhizi.png",tag:5},
        {id:6,name:"醒时春山",price:18,url:"/pages/images/xingshichunshan.png",tag:5},
        {id:6,name:"青青糯山",price:15,url:"/pages/images/qingqingnuoshan.png",tag:5},
        {id:7,name:"香草奶油雪顶",price:5,url:"/pages/images/xiangcaonaiyouxueding.png",tag:6},
        {id:7,name:"碧根果碎",price:3,url:"/pages/images/bigenguosui.png",tag:6},
      ],
      count: 0,
      loading: false,
      listData: [],
      cartList: [],
      sumMonney: 0,
      cupNumber: 0,
      size: ["中杯", "大杯"],
      sugar: ["无糖", "少糖", "半糖", "多糖", "全糖"],
      tem: ["冰饮", "常温", "热饮"],
      sizeIndex: 0,
      sugarIndex: 0,
      temIndex: 0,
      currentType: 0,
      currentIndex: 0,
      showModalStatus: false,
      showCart: false,
    },
  
    onLoad: function (options) {
      var that = this;
      wx.showLoading({
        title: '加载中...'
      });
      
      // 使用本地服务器地址
      wx.request({
        url: 'http://localhost/miniprogram-3/api/products.php',  // 本地服务器地址
        method: 'GET',
        header: {
          'content-type': 'application/json'
        },
        success: function (res) {
          wx.hideLoading();
          if (res.data) {
            that.setData({
              leftitem: res.data.categories || that.data.leftitem,
              rightitem: res.data.products || that.data.rightitem,
              loading: true
            });
          }
        },
        fail: function (err) {
          wx.hideLoading();
          wx.showToast({
            title: '网络请求失败',
            icon: 'none'
          });
        }
      });
    },
    
    switchRightTab(event) {
      const index = event.target.dataset.index;
      this.setData({
        count: index
      });
    },
    
    click_nav_right(event) {
      const index = event.currentTarget.dataset.index_two;
      const product = this.data.rightitem[index];
      this.setData({
        showModalStatus: true,
        currentType: product.typeIndex,
        currentIndex: index, // 直接使用rightitem的索引
        sizeIndex: 0,
        sugarIndex: 0,
        temIndex: 0
      });
    },
    
    chooseSE: function (e) {
      const index = e.currentTarget.dataset.index;
      const type = e.currentTarget.dataset.type;
      if (type == 0) this.setData({ sizeIndex: index });
      if (type == 1) this.setData({ sugarIndex: index });
      if (type == 2) this.setData({ temIndex: index });
    },
    
    addToCart: function () {
      var a = this.data;
      var currentProduct = a.rightitem[a.currentIndex];
      
      var addItem = {
        "name": currentProduct.name,
        "price": currentProduct.price,
        "detail": a.size[a.sizeIndex] + "+" + a.sugar[a.sugarIndex] + "+" + a.tem[a.temIndex],
        "number": 1,
        "sum": currentProduct.price,
      };
      
      var sumMonney = a.sumMonney + currentProduct.price;
      var cartList = a.cartList;
      cartList.push(addItem);
      
      this.setData({
        cartList: cartList,
        showModalStatus: false,
        sumMonney: sumMonney,
        cupNumber: a.cupNumber + 1
      });
    },
    
    showCartList: function () {
      if (this.data.cartList.length != 0) {
        this.setData({
          showCart: !this.data.showCart,
        });
      }
    },
    
    clearCartList: function () {
      this.setData({
        cartList: [],
        showCart: false,
        sumMonney: 0,
        cupNumber: 0
      });
    },
    
    addNumber: function (e) {
      var index = e.currentTarget.dataset.index;
      var cartList = this.data.cartList;
      cartList[index].number++;
      var sum = this.data.sumMonney + cartList[index].price;
      cartList[index].sum += cartList[index].price;
  
      this.setData({
        cartList: cartList,
        sumMonney: sum,
        cupNumber: this.data.cupNumber + 1
      });
    },
    
    decNumber: function (e) {
      var index = e.currentTarget.dataset.index;
      var cartList = this.data.cartList;
  
      var sum = this.data.sumMonney - cartList[index].price;
      cartList[index].sum -= cartList[index].price;
      cartList[index].number == 1 ? cartList.splice(index, 1) : cartList[index].number--;
      this.setData({
        cartList: cartList,
        sumMonney: sum,
        showCart: cartList.length == 0 ? false : true,
        cupNumber: this.data.cupNumber - 1
      });
    },
    
    goBalance: function () {
      if (this.data.sumMonney != 0) {
        wx.setStorageSync('cartList', this.data.cartList);
        wx.setStorageSync('sumMonney', this.data.sumMonney);
        wx.setStorageSync('cupNumber', this.data.cupNumber);
        wx.navigateTo({
          url: '../order/balance/balance'
        })
      }
    },
  });
// pages/list/list.js
Page({

    changeImage:function(){
      wx.navigateTo({
        url: '/pages/qin/qin',
      })
      
        },
         
        data: {
          //leftitem是定义左边侧边栏的选项，rightitem是定义右边商品的展示，tag主要是把商品进行一个类别的划分
          leftitem:[
            {id:1,name:"原叶鲜奶茶"},
            {id:2,name:"轻因专区"},
            {id:3,name:"活力轻果茶"},
            {id:4,name:"青云雪顶集"},
            {id:5,name:"远山鲜沏篇"},
            {id:6,name:"低负担专区"},
            {id:7,name:"小料登台"}
          ],
          rightitem:[
            {id:1,name:"桂馥兰香",price:16,url:"../../images/guifulanxiang.png",tag:0},
            {id:1,name:"伯牙绝弦",price:16,url:"../../images/boyajuexian.png",tag:0},
            {id:1,name:"万里木兰",price:16,url:"../../images/wanlimulan.png",tag:0},
            {id:1,name:"山野栀子",price:16,url:"../../images/shanyezhizi.png",tag:0},
            {id:2,name:"七里香",price:18,url:"../../images/qilixiang.png",tag:1},
            {id:2,name:"琥珀光",price:18,url:"../../images/hupoguang.png",tag:1},
            {id:2,name:"白雾红尘",price:18,url:"../../images/baiwuhongchen.png",tag:1},
            {id:2,name:"青青糯山",price:15,url:"../../images/qingqingnuoshan.png",tag:1},
            {id:3,name:"七里香",price:18,url:"../../images/qilixiang.png",tag:2},
            {id:3,name:"琥珀光",price:18,url:"../../images/hupoguang.png",tag:2},
            {id:3,name:"千峰翠",price:18,url:"../../images/qianfengcui.png",tag:2},
            {id:3,name:"栀香水光柠檬茶",price:18,url:"../../images/zhixiangshuiguangningmengcha.png",tag:2},
            {id:4,name:"关山木兰",price:22,url:"../../images/guanshanmulan.png",tag:3},
            {id:5,name:"木兰辞",price:16,url:"../../images/mulanci.png",tag:4},
            {id:5,name:"野栀子",price:16,url:"../../images/yezhizi.png",tag:4},
            {id:5,name:"醒春山",price:16,url:"../../images/xingchunshan.png",tag:4},
            {id:5,name:"万象春",price:16,url:"../../images/wanxiangchun.png",tag:4},
            {id:5,name:"云中绿",price:16,url:"../../images/yunzhonglv.png",tag:4},
            {id:6,name:"伯牙绝弦",price:16,url:"../../images/boyajuexian.png",tag:5},
            {id:6,name:"万里木兰",price:16,url:"../../images/wanlimulan.png",tag:5},
            {id:6,name:"山野栀子",price:16,url:"../../images/shanyezhizi.png",tag:5},
            {id:6,name:"醒时春山",price:18,url:"../../images/xingshichunshan.png",tag:5},
            {id:6,name:"青青糯山",price:15,url:"../../images/qingqingnuoshan.png",tag:5},
            {id:7,name:"香草奶油雪顶",price:5,url:"../../images/xiangcaonaiyouxueding.png",tag:6},
            {id:7,name:"碧根果碎",price:3,url:"../../images/bigenguosui.png",tag:6},
          ],
          count:0,//我们把前端的index值传到js中，并把它赋值给count，储存在js中，方便右边商品通过count完成与侧边栏的相同的那一类的商品展示，同时完成侧边栏的样式，保证选中的选项有与其他未选择的选项的区别
          loading: false,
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
          currentProduct: null,
          showCartDetail: false, // 是否显示购物车详情
        },
        click_nav_right(event){//这个主要是完成商品分类页的数据传递到商品详情页
          const index = event.currentTarget.dataset.index_two//前端的右边商品定义了一个index_two这个变量，我们在js中把这个值赋值给data变量，并传递到商品详情页
          const product = this.data.rightitem[index];
          
          this.setData({
            showModalStatus: true,
            currentProduct: product,
            sizeIndex: 0,
            sugarIndex: 0,
            temIndex: 0
          });
        },
        switchRightTab(event){
          this.setData({
            count:event.target.dataset.index
          });//改变count原本的值，完成右侧商品的根据侧边栏的不同展示商品
        },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
      // 移除网络请求，直接使用本地数据
      this.setData({
        loading: true
      });
    },

    // 加载商品数据
    loadProducts: function() {
      var that = this;
      wx.showLoading({
        title: '加载中...',
      });

      // 替换为您的API地址
      wx.request({
        url: 'http://https://apis.juhe.cn/api/products/read.php',
        method: 'GET',
        success: function(res) {
          wx.hideLoading();
          if(res.data.status === 'success') {
            that.setData({
              rightitem: res.data.data,
              loading: true
            });
          } else {
            wx.showToast({
              title: '加载失败',
              icon: 'none'
            });
          }
        },
        fail: function(err) {
          wx.hideLoading();
          wx.showToast({
            title: '网络错误',
            icon: 'none'
          });
        }
      });
    },
    selectMenu: function (e) {
      var index = e.currentTarget.dataset.index
      console.log(index)
      this.setData({
        activeIndex: index,
        toView: 'a' + index,
        // scrollTop: 1186
      })
      console.log(this.data.toView);
    },
    scroll: function (e) {
      console.log(e)
      var dis = e.detail.scrollTop
      if (dis > 0 && dis < 1189) {
        this.setData({
          activeIndex: 0,
        })
      }
      if (dis > 1189 && dis < 1867) {
        this.setData({
          activeIndex: 1,
        })
      }
      if (dis > 1867 && dis < 2180) {
        this.setData({
          activeIndex: 2,
        })
      }
      if (dis > 2180 && dis < 2785) {
        this.setData({
          activeIndex: 3,
        })
      }
      if (dis > 2785 && dis < 2879) {
        this.setData({
          activeIndex: 4,
        })
      }
      if (dis > 2879 && dis < 4287) {
        this.setData({
          activeIndex: 5,
        })
      }
      if (dis > 4287 && dis < 4454) {
        this.setData({
          activeIndex: 6,
        })
      }
      if (dis > 4454 && dis < 4986) {
        this.setData({
          activeIndex: 7,
        })
      }
      if (dis > 4986) {
        this.setData({
          activeIndex: 8,
        })
      }
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    selectInfo: function (e) {
      var type = e.currentTarget.dataset.type;
      var index = e.currentTarget.dataset.index;
      this.setData({
        showModalStatus: !this.data.showModalStatus,
        currentType: type,
        currentIndex: index,
        sizeIndex: 0,
        sugarIndex: 0,
        temIndex: 0
      });
    },
  
    chooseSE: function (e) {
      const type = e.currentTarget.dataset.type;
      const index = e.currentTarget.dataset.index;
      
      if (type == '0') {
        this.setData({ sizeIndex: index });
      } else if (type == '1') {
        this.setData({ sugarIndex: index });
      } else if (type == '2') {
        this.setData({ temIndex: index });
      }
    },
  
    addToCart: function () {
      const { currentProduct, size, sugar, tem, sizeIndex, sugarIndex, temIndex } = this.data;
      
      const cartItem = {
        ...currentProduct,
        spec: `${size[sizeIndex]}/${sugar[sugarIndex]}/${tem[temIndex]}`
      };

      const cartList = this.data.cartList;
      cartList.push(cartItem);

      this.setData({
        cartList: cartList,
        showModalStatus: false
      });
    },
    showCartList: function () {
      console.log(this.data.showCart)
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
      console.log(index)
      var cartList = this.data.cartList;
      cartList[index].number++;
      var sum = this.data.sumMonney + cartList[index].price;
      cartList[index].sum += cartList[index].price;
  
      this.setData({
        cartList: cartList,
        sumMonney: sum,
        cupNumber: this.data.cupNumber+1
      });
    },
    decNumber: function (e) {
      var index = e.currentTarget.dataset.index;
      console.log(index)
      var cartList = this.data.cartList;
  
      var sum = this.data.sumMonney - cartList[index].price;
      cartList[index].sum -= cartList[index].price;
      cartList[index].number == 1 ? cartList.splice(index, 1) : cartList[index].number--;
      this.setData({
        cartList: cartList,
        sumMonney: sum,
        showCart: cartList.length == 0 ? false : true,
        cupNumber: this.data.cupNumber-1
      });
    },
    goBalance: function () {
      if (this.data.sumMonney != 0) {
        wx.setStorageSync('cartList', this.data.cartList);
        wx.setStorageSync('sumMonney', this.data.sumMonney);
        wx.setStorageSync('cupNumber', this.data.cupNumber);
        wx.navigateTo({
          url: '../balance/balance'
        })
      }
    },
  
    onReady: function () {
  
    },
  
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
  
    },
  
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {
  
    },
  
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {
  
    },
  
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
  
    },
  
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
  
    },
  
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {
  
    },

    // 关闭规格选择弹窗
    hideModal() {
      this.setData({
        showModalStatus: false
      });
    },

    // 切换购物车详情显示状态
    toggleCartDetail() {
      if (this.data.cartList.length > 0) {
        this.setData({
          showCartDetail: !this.data.showCartDetail
        });
      }
    },

    // 清空购物车
    clearCart() {
      wx.showModal({
        title: '提示',
        content: '确定要清空购物车吗？',
        success: (res) => {
          if (res.confirm) {
            this.setData({
              cartList: [],
              showCartDetail: false
            });
          }
        }
      });
    },

    // 删除购物车中的单个商品
    deleteCartItem(e) {
      const index = e.currentTarget.dataset.index;
      let cartList = this.data.cartList;
      
      wx.showModal({
        title: '提示',
        content: '确定要删除这件商品吗？',
        success: (res) => {
          if (res.confirm) {
            cartList.splice(index, 1);
            this.setData({
              cartList: cartList,
              showCartDetail: cartList.length > 0
            });
          }
        }
      });
    },

    // 去结算
    goToCheckout() {
      if (this.data.cartList.length > 0) {
        wx.navigateTo({
          url: '/pages/order/detail/detail'
        });
      }
    }
  })
  
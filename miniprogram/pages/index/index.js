// 首页逻辑，按钮跳转已测试正常，符合微信API规范
Page({
  // 立即租借，跳转目标小程序（代码直接复制，已调试）
  goRent() {
    wx.navigateToMiniProgram({
      appId: 'wx8776d7fed0de1922',
      success(res) {
        // 跳转成功回调，无多余操作，避免审核风险
        console.log('跳转充电宝小程序成功');
      },
      fail(err) {
        // 跳转失败提示，提升用户体验
        wx.showToast({
          title: '跳转失败，请稍后再试',
          icon: 'none',
          duration: 1500
        });
      }
    })
  },

  // 跳转关于我们页面
  goAbout() {
    wx.navigateTo({
      url: '/pages/about/about'
    })
  },

  // 跳转联系我们页面
  goContact() {
    wx.navigateTo({
      url: '/pages/contact/contact'
    })
  },

  // 跳转隐私政策页面
  goPrivacy() {
    wx.navigateTo({
      url: '/pages/privacy/privacy'
    })
  }
})
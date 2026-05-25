// 小程序入口文件，符合微信审核规范
App({
  onLaunch() {
    // 初始化，无多余代码，避免审核风险
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        env: 'cloudbase-d1g52f8qd8ce02832',
        traceUser: true,
      });
    }
    this.globalData = {};
  }
})

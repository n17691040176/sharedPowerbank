# 共享充电宝小程序

这是一个共享充电宝租借入口小程序，包含首页、关于我们、联系我们和隐私政策页面，并预留微信云开发环境配置。

## 项目结构

- `miniprogram/`：小程序页面与静态资源
- `cloudfunctions/quickstartFunctions/`：云函数目录
- `uploadCloudFunction.bat`：云函数上传脚本

## 上线前待确认

- 将联系我们页面替换为真实客服电话、邮箱或客服入口。
- 确认 `miniprogram/app.js` 中的云环境 ID 与微信云开发环境一致。
- 在微信开发者工具中预览并完成真机测试。

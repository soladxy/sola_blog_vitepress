# 极简个人主页

纯静态网页，无需数据库、后端或构建工具，可直接放到 Nginx、Caddy、对象存储或 Coolify 静态站点中。

## 修改个人信息

编辑 `config.js`：

- `name`：显示名称
- `tagline`：个人简介
- `github` / `bilibili`：两个社交账号地址
- `images`：页面图片
- `footer`：页脚备案与版权
- `links`：常用网站入口，可自行增删

每个链接包含 `title`、`desc`、`url`、`icon`。图标可用 `write`、`image`、`box`、`link`，不认识的值会显示默认链条图标。

## 图片配置

`config.js` 中的 `images` 支持本地相对路径，也支持完整网址：

```js
images: {
  avatar: "assets/avatar.jpg",        // 头像
  favicon: "assets/avatar.jpg",       // 浏览器标签页图标，留空则使用头像
  background: "assets/20261220-171940.jpg", // 页面背景图，留空则只使用默认渐变背景
  overlay: "rgba(240,245,253,0.62)"   // 背景蒙版，保证换图后文字清晰
}
```

更换图片时，把文件放到 `assets` 目录，再把对应路径填进 `images` 即可。

`images.overlay` 是压在背景图上方、文字下方的半透明蒙版。换了深色或细节多的背景图后如果文字看不清，可以把不透明度调高（例如 `0.72`），或者直接填 CSS 渐变；填 `"none"` 可以关闭蒙版。

## 页脚配置

页脚包含 ICP 备案、公安备案和版权三部分，两个备案都支持点击跳转：

```js
footer: {
  icp: {
    text: "京ICP备00000000号-1",
    url: "https://beian.miit.gov.cn/"
  },
  police: {
    icon: "assets/beian.png", // 公安备案图标，留空则不显示
    text: "京公网安备 11000000000000号",
    url: "https://beian.mps.gov.cn/#/query/webSearch?code=11000000000000"
  },
  copyright: {
    owner: "你的名字",
    since: 2024
  }
}
```

- 备案号请填写真实信息；公安备案链接中的 `code` 换成自己的备案编号。
- `footer.police.icon` 是公安备案文字前的图标，把图标文件放到 `assets` 目录后填写路径（或完整网址）即可；留空时只显示文字。
- `copyright.owner` 留空时使用 `name`，`since` 留空时只显示当前年份。
- 也可以把 `copyright` 直接写成字符串，例如 `"© 2026 你的名字. All Rights Reserved."`。

## 部署

把整个目录上传到静态网站根目录即可。入口文件是 `index.html`，不需要 npm install 或编译。

// 只需要修改这个文件，就可以更换主页资料、图片、页脚和常用链接。
window.SITE_CONFIG = {
  name: "淺い空(Sola)",
  tagline: "记录生活 · 分享热爱 · 探索更多可能",
  github: "https://github.com/soladxy",
  bilibili: "https://space.bilibili.com/14194765",

  // 图片配置：可以写本地相对路径（如 assets/avatar.svg），也可以写完整网址。
  images: {
    avatar: "assets/avatar.jpg", // 头像
    favicon: "assets/favicon.png", // 浏览器标签页图标；留空则使用头像
    background: "assets/20261220-171940.jpg", // 页面背景图；留空则只使用默认渐变背景
    // 背景蒙版：压在背景图上、文字下方，用来保证换图后文字依然清晰。
    // 可填颜色（如 "rgba(240,245,253,0.6)"）或 CSS 渐变；填 "none" 可关闭蒙版。
    overlay: "rgba(240,245,253,0.62)",
  },

  // 页脚：ICP备案、公安备案、版权三部分，备案均支持点击跳转。
  footer: {
    icp: {
      text: "陇ICP备2021001255号-1",
      url: "https://beian.miit.gov.cn/",
    },
    police: {
      // 公安备案图标：把图标文件放到 assets 下（如 assets/beian.png），这里填路径或完整网址；留空则不显示图标。
      icon: "assets/beian.png",
      text: "京公网安备 11010802044795号",
      url: "https://beian.mps.gov.cn/#/query/webSearch?code=11010802044795",
    },
    // 版权：owner 留空则使用 name；since 是起始年份，留空则只显示当前年份。
    // 也可以直接写成字符串，例如 copyright: "© 2026 淺い空(Sola). All Rights Reserved."
    copyright: {
      owner: "Sola",
      since: 2022,
    },
  },

  links: [
    {
      title: "famlin",
      desc: "家庭",
      url: "https://famlin.dxytoll.top",
      icon: "write",
    },
    {
      title: "portainer",
      desc: "Docker监控",
      url: "https://portainer.dxytoll.top",
      icon: "image",
    },
    {
      title: "宝塔",
      desc: "主站服务器配置",
      url: "https://bt.dxytoll.top/3c74c113",
      icon: "box",
    },
    {
      title: "uptime kuma",
      desc: "监控",
      url: "https://uptime-kuma.dxytoll.top/status/dxytoll",
      icon: "link",
    },
    {
      title: "searxng",
      desc: "搜索",
      url: "https://searxng.dxytoll.top",
      icon: "search",
    },
    {
      title: "newsnow",
      desc: "新闻",
      url: "https://newsnow.busiyi.world",
      icon: "news",
    },
    {
      title: "windmill",
      desc: "工作流自动化",
      url: "https://windmill.dxytoll.top",
      icon: "box",
    },
  ],
};

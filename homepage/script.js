(() => {
  const c = window.SITE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => { const el = $(id); if (el && value) el.textContent = value; };
  const setHref = (id, value) => { const el = $(id); if (el && value) el.href = value; };

  setText("name", c.name);
  setText("tagline", c.tagline);
  setHref("github-link", c.github);
  setHref("bilibili-link", c.bilibili);

  // 图片：头像、浏览器图标、页面背景，均可通过 config.js 更换。
  const images = c.images || {};
  const avatar = images.avatar || "assets/avatar.jpg";
  const favicon = images.favicon || avatar;

  const avatarEl = $("avatar");
  if (avatarEl) avatarEl.src = avatar;

  const faviconEl = $("favicon");
  if (faviconEl) {
    faviconEl.href = favicon;
    const types = {
      svg: "image/svg+xml", png: "image/png", ico: "image/x-icon",
      jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif"
    };
    const ext = favicon.split("?")[0].split(".").pop().toLowerCase();
    if (types[ext]) faviconEl.type = types[ext];
  }

  const appleTouchIconEl = $("apple-touch-icon");
  if (appleTouchIconEl) appleTouchIconEl.href = images.appleTouchIcon || images.favicon || avatar;

  if (images.background) {
    document.documentElement.style.setProperty("--bg-image", `url("${images.background}")`);
  }

  // 背景蒙版：颜色会自动转成渐变层，也支持直接写渐变或 "none"。
  if (images.overlay !== undefined && images.overlay !== null && images.overlay !== "") {
    const overlay = images.overlay === "none" || images.overlay === false
      ? "linear-gradient(transparent, transparent)"
      : /gradient\(|url\(/.test(images.overlay)
        ? images.overlay
        : `linear-gradient(${images.overlay}, ${images.overlay})`;
    document.documentElement.style.setProperty("--bg-overlay", overlay);
  }

  // 页脚：ICP备案、公安备案、版权。
  const footer = c.footer || {};

  const policeIconEl = $("police-icon");
  if (policeIconEl) {
    const police = footer.police;
    const icon = police && typeof police === "object" ? police.icon : "";
    if (icon) {
      policeIconEl.src = icon;
      policeIconEl.hidden = false;
    } else {
      policeIconEl.hidden = true;
      policeIconEl.removeAttribute("src");
    }
  }
  const renderBeian = (textId, linkId, item, fallbackText) => {
    const data = typeof item === "string" ? { text: item } : (item || {});
    const textEl = $(textId);
    if (textEl) textEl.textContent = data.text || fallbackText;

    const linkEl = $(linkId);
    if (!linkEl) return;
    if (data.url) {
      linkEl.href = data.url;
      linkEl.target = "_blank";
      linkEl.rel = "noopener noreferrer";
    } else if (data.text) {
      // 有备案号但没有配置链接时，退化为纯文本。
      linkEl.removeAttribute("href");
      linkEl.removeAttribute("target");
      linkEl.removeAttribute("rel");
    }
  };

  renderBeian("icp", "icp-link", footer.icp, "ICP备案号：请填写备案号");
  renderBeian("police", "police-link", footer.police, "公安备案号：请填写备案号");

  const year = new Date().getFullYear();
  const copyright = footer.copyright;
  let copyrightText;
  if (typeof copyright === "string" && copyright) {
    copyrightText = copyright;
  } else if (copyright && typeof copyright === "object") {
    const owner = copyright.owner || c.name || "";
    const since = Number(copyright.since) || year;
    const years = since < year ? `${since}–${year}` : `${year}`;
    copyrightText = `© ${years}${owner ? ` ${owner}` : ""} · All Rights Reserved.`;
  } else {
    copyrightText = `© ${year}${c.name ? ` ${c.name}` : ""} · All Rights Reserved.`;
  }
  setText("copyright", copyrightText);

  const icons = {
    write: '<path d="m4 16.5 10.8-10.8 3.5 3.5L7.5 20H4z"/><path d="m13.5 7 3.5 3.5M4 22h16"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    box: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="M3 7v10l9 5 9-5V7M12 12v10"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>'
  };
  const container = $("quick-links");
  if (!container) return;
  (c.links || []).forEach(item => {
    const a = document.createElement("a");
    a.className = "quick-link";
    a.href = item.url || "#";
    if (/^https?:\/\//.test(a.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    const icon = icons[item.icon] || icons.link;
    a.innerHTML = `<span class="link-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></span>
      <span class="link-copy"><span class="link-title"></span><span class="link-desc"></span></span>
      <span class="link-arrow" aria-hidden="true">→</span>`;
    a.querySelector(".link-title").textContent = item.title || "未命名链接";
    a.querySelector(".link-desc").textContent = item.desc || "";
    container.appendChild(a);
  });

  // 常用链接默认隐藏，长按头像约 1 秒后显示（避免移动端连点触发缩放）。
  container.classList.add("is-hidden");
  container.style.display = "none";
  const avatarTrigger = avatarEl && (avatarEl.closest(".avatar-wrap") || avatarEl);
  if (avatarTrigger) {
    avatarTrigger.style.cursor = "pointer";
    avatarTrigger.style.touchAction = "manipulation";
    let pressTimer = null;
    let startX = 0;
    let startY = 0;

    const cancelPress = () => {
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
    };
    const revealLinks = () => {
      cancelPress();
      container.style.display = "";
      container.classList.remove("is-hidden");
      container.classList.add("is-revealed");
    };

    avatarTrigger.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      cancelPress();
      startX = event.clientX;
      startY = event.clientY;
      pressTimer = setTimeout(revealLinks, 900);
    });
    avatarTrigger.addEventListener("pointermove", (event) => {
      if (!pressTimer) return;
      if (Math.hypot(event.clientX - startX, event.clientY - startY) > 10) cancelPress();
    });
    avatarTrigger.addEventListener("pointerup", cancelPress);
    avatarTrigger.addEventListener("pointercancel", cancelPress);
    avatarTrigger.addEventListener("pointerleave", cancelPress);
    avatarTrigger.addEventListener("contextmenu", (event) => event.preventDefault());
  }
})();

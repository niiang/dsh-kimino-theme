// Kimi no Na wa theme — browser half of the dsh-kimino-theme bundle.
// Registered with the web module loader via the package's ./client export;
// the cordis loader adopts `exports` (apply/inject) as the plugin object.
// Delivers: comet-blue token layer, wallpaper + glassmorphism component
// styles, logo swap, composer re-skin, placeholder copy, unified
// scrollbars, and the message-scroll patch-ups. Every side effect is
// registered through ctx.effect so disable/remove fully reverts the page.
window.__ModuleLoader__.load({
  id: 'dsh-kimino-theme',
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

    const React = require('react');
    const inject = ['theme', 'slots'];

    const apply = (ctx) => {
      // DSH 0.3: placeholder copy is themed in CSS from the editor's stable
      // data-placeholder attribute (see the [data-composer-placeholder] rules
      // in the stylesheet below). Never rewrite the React-owned placeholder
      // text/attribute from JS: an external mutation makes React drop the
      // composer subtree on the next send.
      //
      // Brand marks register through the official single slots. Slot
      // components must return React elements (a raw DOM node is not a valid
      // React child), and single slots shadow by `priority` (ascending), not
      // `order`.
      const KiminoSidebarMark = ({ size }) => React.createElement('img', {
        src: '/kimino-bg/logo-letter.svg',
        alt: '',
        width: size,
        height: size,
        draggable: false,
        'data-kimino-sidebar-mark': '',
        style: { display: 'block', objectFit: 'contain', filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3))' },
      });
      ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({
        name: 'sidebar.brand.mark',
        priority: -10,
      }, KiminoSidebarMark));
      const KiminoSidebarName = () => React.createElement('img', {
        src: '/kimino-bg/logo-blue.svg',
        alt: '',
        draggable: false,
        'data-kimino-sidebar-logo': '',
        style: { display: 'block', height: '26px', width: 'auto', maxWidth: '100%', objectFit: 'contain', filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3))' },
      });
      ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
        name: 'sidebar.brand.name',
        priority: -10,
      }, KiminoSidebarName));
      const KiminoHeroMark = () => React.createElement('img', {
        src: '/kimino-bg/logo-blue.svg',
        alt: '君の名は。',
        draggable: false,
        'data-kimino-hero-logo': '',
        style: { display: 'block', width: 'min(480px, 82vw)', height: 'auto', aspectRatio: '2500 / 630', objectFit: 'contain', filter: 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.35))' },
      });
      ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
        name: 'conversation.hero.brand.mark',
        priority: -10,
      }, KiminoHeroMark));
      const pair = (v) => ({ light: v, dark: v });
      const dispose = ctx.theme.overrideTokens('kimino-bg', {
        '--dsw-alias-bg-base': pair('rgba(5,8,20,0)'),
        '--dsw-alias-bg-layer-1': pair('rgba(15,23,42,0.88)'),
        '--dsw-alias-bg-layer-2': pair('rgba(15,23,42,0.9)'),
        '--dsw-alias-bg-layer-3': pair('rgba(15,23,42,0.92)'),
        '--dsw-alias-bg-overlay': pair('rgba(10,14,26,0.9)'),
        '--dsw-alias-bg-module-platform': pair('rgba(255,255,255,0.08)'),
        '--dsw-alias-bg-multi-select': pair('rgba(147,197,253,0.15)'),
        '--dsw-alias-border-l1': pair('rgba(147,197,253,0.14)'),
        '--dsw-alias-border-l2': pair('rgba(147,197,253,0.22)'),
        '--dsw-alias-border-l3': pair('rgba(147,197,253,0.28)'),
        '--dsw-alias-border-l2-darkmode-thin': pair('rgba(147,197,253,0.16)'),
        '--dsw-alias-brand-primary': pair('#93C5FD'),
        '--dsw-alias-brand-primary-invert': pair('#0f172a'),
        '--dsw-alias-brand-text': pair('#e2e8f0'),
        '--dsw-alias-button-contrast-fill': pair('#0f172a'),
        '--dsw-alias-button-elevated-fill': pair('rgba(255,255,255,0.08)'),
        '--dsw-alias-button-floating-fill': pair('rgba(255,255,255,0.1)'),
        '--dsw-alias-button-floating-hover': pair('rgba(255,255,255,0.15)'),
        '--dsw-alias-button-primary-dimmed': pair('rgba(147,197,253,0.18)'),
        '--dsw-alias-button-ghost-active-fill': pair('rgba(147,197,253,0.16)'),
        '--dsw-alias-button-ghost-active-hover': pair('rgba(147,197,253,0.22)'),
        '--dsw-alias-button-ghost-active-border': pair('rgba(147,197,253,0.5)'),
        '--dsw-alias-button-tool-bar-fill': pair('rgba(255,255,255,0.1)'),
        '--dsw-alias-button-tool-bar-hover': pair('rgba(255,255,255,0.15)'),
        '--dsw-alias-button-tool-bar-fill-invisible': pair('rgba(255,255,255,0.1)'),
        '--dsw-alias-button-info-fill': pair('#93C5FD'),
        '--dsw-alias-button-info-hover': pair('#7CAEFD'),
        '--dsw-alias-button-primary-fill': pair('#93C5FD'),
        '--dsw-alias-button-primary-hover': pair('#7CAEFD'),
        '--dsw-alias-interactive-bg-hover': pair('rgba(255,255,255,0.08)'),
        '--dsw-alias-interactive-bg-hover-solid': pair('rgba(255,255,255,0.1)'),
        '--dsw-alias-interactive-bg-active': pair('rgba(147,197,253,0.16)'),
        '--dsw-alias-interactive-bg-hover-accent': pair('rgba(147,197,253,0.2)'),
        '--dsw-alias-interactive-bg-hover-danger': pair('rgba(248,113,113,0.12)'),
        '--dsw-alias-label-primary': pair('#F8FAFC'),
        '--dsw-alias-label-secondary': pair('#CBD5E1'),
        '--dsw-alias-label-tertiary': pair('#93C5FD'),
        '--dsw-alias-label-caption': pair('#94A3B8'),
        '--dsw-alias-label-dimmed': pair('#64748B'),
        '--dsw-alias-label-primary-dimmed': pair('#A5B4FC'),
        '--dsw-alias-label-primary-foreground': pair('#0f172a'),
        '--dsw-alias-label-primary-inverted': pair('#0f172a'),
        '--dsw-alias-markdown-inline-code': pair('rgba(147,197,253,0.12)'),
        '--dsw-alias-markdown-code-block': pair('rgba(13,17,23,0.55)'),
        '--dsw-alias-markdown-code-block-banner': pair('rgba(147,197,253,0.08)'),
        '--dsw-alias-markdown-tag': pair('rgba(147,197,253,0.1)'),
        '--dsw-alias-markdown-citation': pair('rgba(147,197,253,0.1)'),
        '--dsw-alias-markdown-code-segment-unselected': pair('rgba(255,255,255,0.06)'),
        '--dsw-alias-markdown-code-segment-selected': pair('rgba(147,197,253,0.2)'),
        '--dsw-alias-markdown-placeholder': pair('rgba(255,255,255,0.5)'),
        '--dsw-alias-state-error-primary': pair('#F87171'),
        '--dsw-alias-state-error-secondary': pair('#FCA5A5'),
        '--dsw-alias-state-error-tertiary': pair('rgba(248,113,113,0.14)'),
        '--dsw-alias-state-success-primary': pair('#7FE0C8'),
        '--dsw-alias-state-success-tertiary': pair('rgba(127,224,200,0.14)'),
        '--dsw-alias-state-warn-primary': pair('#FBBF24'),
        '--dsw-alias-state-warn-secondary': pair('#FCD34D'),
        '--dsw-alias-state-warn-tertiary': pair('rgba(251,191,36,0.14)'),
        '--dsw-alias-state-business-primary': pair('#93C5FD'),
        '--dsw-alias-state-business-tertiary': pair('rgba(147,197,253,0.14)'),
        '--dsw-specific-sidebar-fill': pair('rgba(15,23,42,0.42)'),
        '--dsw-specific-sidebar-nav-item-hover': pair('rgba(255,255,255,0.08)'),
        '--dsw-specific-sidebar-nav-item-active': pair('rgba(147,197,253,0.16)'),
        '--dsw-specific-sidebar-nav-item-active-accent': pair('rgba(147,197,253,0.85)'),
        '--dsw-specific-input-major': pair('rgba(15,23,42,0.85)'),
        '--dsw-specific-bubble': pair('rgba(15,23,42,0.75)'),
        '--dsw-specific-tip': pair('rgba(13,17,23,0.75)'),
        '--dsw-specific-menu': pair('rgba(15,23,42,0.94)'),
        // MenuSurface primitive (background-jobs menu, model picker, trigger
        // menus …) paints from these two body tokens; the official light value
        // is a near-white #f8f9fa94 and only flips under data-ds-dark-theme,
        // which this theme never sets. Override both modes to the kimino
        // surface so every popup mounts on deep-space glass.
        '--dsw-menu-surface-fill': pair('rgba(15,23,42,0.94)'),
        '--dsw-menu-backdrop-filter': pair('blur(40px) saturate(150%)'),
        '--dsw-specific-selector': pair('rgba(255,255,255,0.1)'),
        '--dsw-alias-scrollbar-bg-l1': pair('rgba(15,23,42,0.35)'),
        '--dsw-alias-scrollbar-bg-l2': pair('rgba(147,197,253,0.32)'),
        '--dsw-alias-scrollbar-hover-l1': pair('rgba(147,197,253,0.42)'),
        '--dsw-alias-scrollbar-hover-l2': pair('rgba(147,197,253,0.55)'),
        '--dsw-alias-tooltip-bg': pair('rgba(15,23,42,0.94)'),
        '--dsw-shadow-lv2': pair('0 8px 24px rgba(0,0,0,0.28)'),
      });
      ctx.effect(() => dispose);
      document.documentElement.setAttribute('data-kimino-theme', 'on');
      ctx.effect(() => () => document.documentElement.removeAttribute('data-kimino-theme'));
      // Wheel isolation: while the composer textarea has focus, only the input
      // card's own scroll container may consume the wheel. Defaults (InputBar
      // onWheel) forward the delta to the conversation scrollport when the
      // inner scroller is at top/bottom or cannot scroll, which makes the page
      // backdrop scroll through the composer. Capture first and swallow the
      // event whenever there is no inner scroll to perform.
      const composerWheel = (event) => {
        // Hover semantics: decide by where the mouse pointer is (event.target),
        // not by keyboard focus, so moving the pointer back onto the chat area
        // restores backdrop scrolling even while the composer keeps focus.
        const target = event.target;
        if (!(target instanceof Element)) return;
        const card = target.closest('[data-composer-card]');
        const scroller = target.closest('[data-input-scroll]');
        if (!card || !(scroller instanceof HTMLElement)) return;
        const canScroll = scroller.scrollHeight > scroller.clientHeight + 1;
        if (canScroll) return;
        event.preventDefault();
        event.stopImmediatePropagation();
      };
      document.addEventListener('wheel', composerWheel, { capture: true, passive: false });
      ctx.effect(() => () => document.removeEventListener('wheel', composerWheel, { capture: true }));
      // DSH 0.3 scrollport: [data-conversation-scroll] (the conversation
      // scroll body) is the real vertical scroller; ChatView's inner .scroll
      // is overflow-y: visible inside it. The 0.1.7 bridges (marking
      // .Md3f7G_scroll / relaying scroll events) are obsolete and removed.
      // 2) 输入卡非文本区（附件行 / 按钮等）滚轮：转发给真实滚动器。文本区
      //    （[data-input-scroll]）仍由上面的 composerWheel 守卫全权处理。
      //    例外：输入卡内的弹出面板（模型选择 / effort 菜单等）自带滚动区——
      //    目标与卡根之间若存在中间滚动容器，滚轮归它所有：面板滚得动就滚
      //    面板，滚到边界就吞掉，绝不转发给外层会话（否则会出现
      //    「在模型菜单上滚动 → 背后聊天区跟着滚」）。
      const cardChromeWheel = (event) => {
        if (event.deltaY === 0) return;
        const target = event.target;
        if (!(target instanceof Element)) return;
        if (target.closest('[data-input-scroll]')) return;
        const card = target.closest('[data-composer-card]');
        if (!card) return;
        let node = target;
        while (node instanceof HTMLElement && node !== card) {
          const oy = getComputedStyle(node).overflowY;
          if (oy === 'auto' || oy === 'scroll') {
            const canConsume = node.scrollHeight > node.clientHeight + 1
              && !((event.deltaY < 0 && node.scrollTop <= 0)
                || (event.deltaY > 0 && node.scrollTop + node.clientHeight >= node.scrollHeight - 1));
            if (canConsume) node.scrollTop += event.deltaY;
            event.preventDefault();
            event.stopImmediatePropagation();
            return;
          }
          node = node.parentElement;
        }
        const real = card.closest('[data-conversation-scroll]');
        if (!(real instanceof HTMLElement)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        real.scrollTop += event.deltaY;
      };
      document.addEventListener('wheel', cardChromeWheel, { capture: true, passive: false });
      ctx.effect(() => () => document.removeEventListener('wheel', cardChromeWheel, { capture: true }));
      // ── 控制中心 + 动态壁纸引擎 ─────────────────────────────────────
      // 技术移植自 @linxin666/dsh-client-ui-skin-center（Apache-2.0）：
      // body 级 fixed 图层（z-index:-2，垫在 body::before 模糊层之下）承载
      // 无缝循环视频；开启时 body 自身背景退化为纯渐变蒙版（html[data-kimino-live]）。
      // 胶片按钮打开「控制中心」面板：动态壁纸开关 + 背景模糊 / 背景加深 /
      // 输入卡模糊三个滑杆，全部经 CSS 变量即时生效，偏好存 localStorage
      // （kimino-controls，兼容旧 kimino-live 键）；减弱动效用户与后台标签页
      // 不解码视频帧（回落静态 / 暂停）。
      const CONTROLS_KEY = 'kimino-controls';
      const LIVE_KEY = 'kimino-live';
      const CONTROL_DEFAULTS = { live: true, bgBlur: 1, veil: 0, cardBlur: 0 };
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
      const clampNum = (v, min, max, dflt) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : dflt);
      const loadControls = () => {
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem(CONTROLS_KEY) || '{}'); } catch { saved = {}; }
        return {
          live: typeof saved.live === 'boolean' ? saved.live : (localStorage.getItem(LIVE_KEY) === null ? CONTROL_DEFAULTS.live : localStorage.getItem(LIVE_KEY) === '1'),
          bgBlur: clampNum(saved.bgBlur, 0, 20, CONTROL_DEFAULTS.bgBlur),
          veil: clampNum(saved.veil, 0, 100, CONTROL_DEFAULTS.veil),
          cardBlur: clampNum(saved.cardBlur, 0, 20, CONTROL_DEFAULTS.cardBlur),
        };
      };
      let ctrl = loadControls();
      const saveControls = () => localStorage.setItem(CONTROLS_KEY, JSON.stringify(ctrl));
      const wantsLive = () => ctrl.live && !reducedMotion.matches;
      const applyControls = () => {
        const root = document.documentElement;
        root.style.setProperty('--kimino-bg-blur', `${ctrl.bgBlur}px`);
        root.style.setProperty('--kimino-veil', (ctrl.veil / 100).toFixed(2));
        root.style.setProperty('--kimino-card-blur', `${ctrl.cardBlur}px`);
        applyLive(wantsLive());
      };
      const bgLayer = document.createElement('div');
      bgLayer.setAttribute('data-kimino-backdrop', '');
      bgLayer.setAttribute('aria-hidden', 'true');
      bgLayer.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:-2;pointer-events:none;overflow:hidden;';
      const liveVideo = document.createElement('video');
      liveVideo.src = '/kimino-bg/live.mp4';
      liveVideo.muted = true;
      liveVideo.loop = true;
      liveVideo.autoplay = true;
      liveVideo.playsInline = true;
      liveVideo.setAttribute('aria-hidden', 'true');
      liveVideo.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;';
      bgLayer.append(liveVideo);
      const setLiveAttr = (on) => {
        if (on) document.documentElement.setAttribute('data-kimino-live', '');
        else document.documentElement.removeAttribute('data-kimino-live');
      };
      const applyLive = (on) => {
        if (on) {
          document.body.append(bgLayer);
          liveVideo.play().catch(() => {});
          // 只在视频真的解出第一帧后才把 body 背景切到纯渐变；
          // 路由缺失 / 解码失败时保持静态图，绝不白屏。
          if (liveVideo.readyState >= 2) setLiveAttr(true);
          else {
            liveVideo.addEventListener('loadeddata', () => { if (bgLayer.isConnected) setLiveAttr(true); }, { once: true });
            liveVideo.addEventListener('error', () => { if (bgLayer.isConnected) applyLive(false); }, { once: true });
          }
        } else {
          setLiveAttr(false);
          bgLayer.remove();
          liveVideo.pause();
        }
      };
      const onVisibility = () => {
        if (document.hidden) liveVideo.pause();
        else if (bgLayer.isConnected) liveVideo.play().catch(() => {});
      };
      document.addEventListener('visibilitychange', onVisibility);
      const toggleIcon = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-width="1.3"><rect x="1.5" y="2.5" width="13" height="11" rx="2" stroke="currentColor"/><path d="M5.5 2.5v11M10.5 2.5v11" stroke="currentColor"/></svg>';
      let ccPanel = null;
      const buildPanel = () => {
        const panel = document.createElement('div');
        panel.setAttribute('data-kimino-panel', '');
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'kimino 控制中心');
        const head = document.createElement('div');
        head.className = 'kimino-cc-head';
        head.textContent = '君の名は · 控制中心';
        panel.append(head);
        const switchRow = document.createElement('div');
        switchRow.className = 'kimino-cc-row';
        const switchLabel = document.createElement('span');
        switchLabel.textContent = '动态壁纸';
        const switchBtn = document.createElement('button');
        switchBtn.type = 'button';
        switchBtn.className = 'kimino-cc-toggle';
        switchBtn.setAttribute('aria-label', '切换动态壁纸');
        switchRow.append(switchLabel, switchBtn);
        panel.append(switchRow);
        const sep = document.createElement('div');
        sep.className = 'kimino-cc-sep';
        panel.append(sep);
        const inputs = [];
        for (const s of [
          { key: 'bgBlur', label: '背景模糊', min: 0, max: 20, step: 1, unit: 'px' },
          { key: 'veil', label: '背景加深', min: 0, max: 100, step: 5, unit: '%' },
          { key: 'cardBlur', label: '输入卡模糊', min: 0, max: 20, step: 1, unit: 'px' },
        ]) {
          const row = document.createElement('div');
          row.className = 'kimino-cc-row';
          const lab = document.createElement('span');
          lab.textContent = s.label;
          const input = document.createElement('input');
          input.type = 'range';
          input.min = String(s.min);
          input.max = String(s.max);
          input.step = String(s.step);
          input.setAttribute('aria-label', s.label);
          const val = document.createElement('span');
          val.className = 'kimino-cc-val';
          row.append(lab, input, val);
          panel.append(row);
          inputs.push({ ...s, input, val });
        }
        const foot = document.createElement('div');
        foot.className = 'kimino-cc-foot';
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'kimino-cc-reset';
        resetBtn.textContent = '重置';
        foot.append(resetBtn);
        panel.append(foot);
        const syncUi = () => {
          switchBtn.setAttribute('aria-pressed', String(ctrl.live));
          for (const it of inputs) {
            it.input.value = String(ctrl[it.key]);
            it.val.textContent = `${ctrl[it.key]}${it.unit}`;
          }
        };
        switchBtn.addEventListener('click', () => {
          ctrl.live = !ctrl.live;
          saveControls();
          applyControls();
          syncUi();
        });
        for (const it of inputs) {
          it.input.addEventListener('input', () => {
            ctrl[it.key] = Number(it.input.value);
            saveControls();
            applyControls();
            it.val.textContent = `${ctrl[it.key]}${it.unit}`;
          });
        }
        // 重置只回视觉参数，不打扰动态壁纸的开关状态。
        resetBtn.addEventListener('click', () => {
          ctrl = { ...CONTROL_DEFAULTS, live: ctrl.live };
          saveControls();
          applyControls();
          syncUi();
        });
        syncUi();
        return panel;
      };
      const closePanel = () => {
        if (ccPanel !== null) ccPanel.removeAttribute('data-open');
        const b = document.querySelector('[data-kimino-toggle]');
        if (b !== null) b.setAttribute('aria-expanded', 'false');
      };
      const openPanel = (btn) => {
        if (ccPanel === null) return;
        ccPanel.setAttribute('data-open', '');
        const rect = btn.getBoundingClientRect();
        ccPanel.style.top = '0px';
        ccPanel.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - 284))}px`;
        ccPanel.style.top = `${Math.max(8, rect.top - ccPanel.offsetHeight - 8)}px`;
        btn.setAttribute('aria-expanded', 'true');
      };
      const mountControlCenter = () => {
        const slot = document.querySelector('[data-slot="conversation.input.left"]');
        if (slot === null) return;
        if (document.querySelector('[data-kimino-toggle]') === null) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.setAttribute('data-kimino-toggle', '');
          btn.title = 'kimino 控制中心';
          btn.setAttribute('aria-label', '打开 kimino 控制中心');
          btn.setAttribute('aria-haspopup', 'dialog');
          btn.setAttribute('aria-expanded', 'false');
          btn.innerHTML = toggleIcon;
          btn.addEventListener('click', () => {
            const open = ccPanel !== null && ccPanel.hasAttribute('data-open');
            if (open) closePanel();
            else openPanel(btn);
          });
          slot.append(btn);
        }
        if (ccPanel === null || !ccPanel.isConnected) {
          ccPanel = buildPanel();
          document.body.append(ccPanel);
        }
      };
      mountControlCenter();
      applyControls();
      // 面板外点击 / Esc 关闭。
      const onCcPointer = (event) => {
        if (ccPanel === null || !ccPanel.hasAttribute('data-open')) return;
        const t = event.target;
        if (t instanceof Node && ccPanel.contains(t)) return;
        if (t instanceof Element && t.closest('[data-kimino-toggle]') !== null) return;
        closePanel();
      };
      const onCcKey = (event) => { if (event.key === 'Escape') closePanel(); };
      document.addEventListener('mousedown', onCcPointer, true);
      document.addEventListener('keydown', onCcKey, true);
      // React 重挂输入卡（切换会话）后补挂按钮与面板、对齐引擎状态。
      const liveToggleObserver = new MutationObserver(() => {
        mountControlCenter();
        if (wantsLive() !== bgLayer.isConnected) applyLive(wantsLive());
      });
      liveToggleObserver.observe(document.body, { subtree: true, childList: true });
      reducedMotion.addEventListener?.('change', () => applyLive(wantsLive()));
      ctx.effect(() => () => {
        liveToggleObserver.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
        document.removeEventListener('mousedown', onCcPointer, true);
        document.removeEventListener('keydown', onCcKey, true);
        document.querySelectorAll('[data-kimino-toggle], [data-kimino-panel]').forEach((el) => el.remove());
        ccPanel = null;
        const root = document.documentElement;
        for (const p of ['--kimino-bg-blur', '--kimino-veil', '--kimino-card-blur']) root.style.removeProperty(p);
        applyLive(false);
      });
      // DSH 0.3 restores scroll position and drives its own back-to-bottom
      // button natively (styled in the stylesheet below). The old custom
      // button + 900ms auto-pin existed only because the 0.1.7 viewport-sink
      // hack broke native follow state; they are removed with that hack.
      const styleEl = document.createElement('style');
      styleEl.id = 'kimino-theme';
      styleEl.setAttribute('data-plugin', 'dsh-kimino-theme');
      styleEl.textContent = `html { background-color: transparent !important; }
body {
  background-image:
    linear-gradient(180deg, rgba(4,7,18,0.12) 0%, rgba(8,11,28,0.06) 45%, rgba(14,8,26,0.10) 100%),
    url('/kimino-bg/current.jpg') !important;
  background-size: cover, cover !important;
  background-position: center, center !important;
  background-attachment: fixed, fixed !important;
  background-repeat: no-repeat, no-repeat !important;
  -webkit-font-smoothing: antialiased !important;
  text-rendering: optimizeLegibility !important;
  font-weight: 500 !important;
}
body[data-ds-dark-theme] {
  background-image:
    linear-gradient(180deg, rgba(4,7,18,0.12) 0%, rgba(8,11,28,0.06) 45%, rgba(14,8,26,0.10) 100%),
    url('/kimino-bg/current.jpg') !important;
}
body::before {
  content: '';
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  backdrop-filter: blur(var(--kimino-bg-blur, 1px)) saturate(140%);
  -webkit-backdrop-filter: blur(var(--kimino-bg-blur, 1px)) saturate(140%);
}
/* 控制中心「背景加深」遮罩：0 = 全透明（零视觉/零 GPU 差异）。 */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: rgba(4, 7, 18, var(--kimino-veil, 0));
}
[data-chat-flow] {
  background: rgba(13,17,23,0.45);
  backdrop-filter: blur(8px) saturate(140%);
  -webkit-backdrop-filter: blur(8px) saturate(140%);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 20px;
  padding: 12px 14px 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}
body[data-ds-dark-theme] [data-chat-flow] {
  background: rgba(13,17,23,0.45);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

/* ── Message / composer boundary (DSH 0.3) ───────────────────────────
 * In 0.3 [data-conversation-scroll] (scrollBody) is the real scrollport and
 * [data-composer-seat] is its sticky child; ChatView's inner .scroll is
 * overflow-y: visible. The theme makes --dsw-alias-bg-base transparent so
 * the wallpaper shows through, which also turns off the native seat fade
 * gradient. Instead of painting a color band (any fill exposes a seam on
 * the fixed seat), blur a 32px strip extending above the seat in the active
 * phase only: no fill, no hard edge, and transcript text loses legibility
 * before it reaches the composer. Never override the seat's position
 * (composer-overlay views switch it to absolute) or hero centering. */
[data-conversation-content][data-content-phase="active"] [data-conversation-scroll] > [data-composer-seat]::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -32px;
  height: 32px;
  pointer-events: none;
  backdrop-filter: blur(7px) saturate(120%);
  -webkit-backdrop-filter: blur(7px) saturate(120%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, black 100%);
}

/* ── Composer placeholder copy (DSH 0.3 contenteditable composer) ────
 * The visible prompt is React-owned text in [data-composer-placeholder];
 * rewriting it from JS makes React unmount the composer on send. 0.3 also
 * mirrors the resolved prompt on the editor's [data-placeholder] attribute,
 * so CSS can hide the React text and paint the themed copy only for the
 * known default/hero prompts (zh + en, current + legacy keys). Plan mode,
 * workspace picker, unavailable, steer-queue and other locales keep their
 * own prompts untouched. */
/* Chinese wait line: default prompt (current + legacy) */
[data-composer-card]:has([data-placeholder='发消息或创建任务, / 调用指令, @ 文件或对话']) [data-composer-placeholder],
[data-composer-card]:has([data-placeholder='给智能体发消息']) [data-composer-placeholder] {
  font-size: 0 !important;
}
[data-composer-card]:has([data-placeholder='发消息或创建任务, / 调用指令, @ 文件或对话']) [data-composer-placeholder]::after,
[data-composer-card]:has([data-placeholder='给智能体发消息']) [data-composer-placeholder]::after {
  content: '黄昏之时，我在这里等你。';
  color: rgba(152, 182, 252, 0.62) !important;
  font-size: var(--dsh-content-font-size, 14px) !important;
}
/* Japanese wait line: English default prompt (current + legacy) */
[data-composer-card]:has([data-placeholder='Message or run a task, / commands, @ files or sessions']) [data-composer-placeholder],
[data-composer-card]:has([data-placeholder='Message the agent']) [data-composer-placeholder] {
  font-size: 0 !important;
}
[data-composer-card]:has([data-placeholder='Message or run a task, / commands, @ files or sessions']) [data-composer-placeholder]::after,
[data-composer-card]:has([data-placeholder='Message the agent']) [data-composer-placeholder]::after {
  content: '黄昏の時、私はここにいるよ。';
  color: rgba(152, 182, 252, 0.62) !important;
  font-size: var(--dsh-content-font-size, 14px) !important;
}
/* Hero prompt (zh + legacy, including legacy en) */
[data-composer-card]:has([data-placeholder='描述你想要构建的内容, / 调用指令, @ 文件或对话']) [data-composer-placeholder],
[data-composer-card]:has([data-placeholder='描述你想要构建的内容']) [data-composer-placeholder],
[data-composer-card]:has([data-placeholder='Describe what you want to build']) [data-composer-placeholder] {
  font-size: 0 !important;
}
[data-composer-card]:has([data-placeholder='描述你想要构建的内容, / 调用指令, @ 文件或对话']) [data-composer-placeholder]::after,
[data-composer-card]:has([data-placeholder='描述你想要构建的内容']) [data-composer-placeholder]::after,
[data-composer-card]:has([data-placeholder='Describe what you want to build']) [data-composer-placeholder]::after {
  content: '君の名は。想构建怎样的世界？';
  color: rgba(152, 182, 252, 0.62) !important;
  font-size: var(--dsh-content-font-size, 14px) !important;
}
/* Japanese hero line: English hero prompt */
[data-composer-card]:has([data-placeholder='Describe what you want to build, / commands, @ files or sessions']) [data-composer-placeholder] {
  font-size: 0 !important;
}
[data-composer-card]:has([data-placeholder='Describe what you want to build, / commands, @ files or sessions']) [data-composer-placeholder]::after {
  content: '君の名は。どんな世界を構築する？';
  color: rgba(152, 182, 252, 0.62) !important;
  font-size: var(--dsh-content-font-size, 14px) !important;
}

/* ── Session stats pills: centered slim glass capsules ───────────────
 * 0.3 renders each composer-dock reading as [data-composer-stat] > pill. */
[data-composer-dock] [data-composer-stat] > [class*="pill"],
[data-composer-dock] [data-composer-stat] button[class*="pill"] {
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  padding: 2px 12px !important;
  font-size: 11px !important;
  line-height: 18px !important;
  color: rgba(165, 180, 252, 0.92) !important;
  background: rgba(10, 14, 26, 0.55) !important;
  border: 1px solid rgba(147, 197, 253, 0.18) !important;
  border-radius: 999px !important;
  backdrop-filter: blur(10px) saturate(130%) !important;
  -webkit-backdrop-filter: blur(10px) saturate(130%) !important;
}
[data-composer-dock] [data-composer-stat] > [class*="pill"]:hover,
[data-composer-dock] [data-composer-stat] button[class*="pill"]:hover {
  color: #DBEAFE !important;
  background: rgba(15, 23, 42, 0.7) !important;
}
[data-composer-dock] [data-composer-stat] [class*="sep"] {
  color: rgba(147, 197, 253, 0.42) !important;
  margin: 0 6px !important;
}


[data-composer-card] {
  background: rgba(37, 58, 125, 0.85) !important;
  backdrop-filter: blur(var(--kimino-card-blur, 0px)) saturate(130%) !important;
  -webkit-backdrop-filter: blur(var(--kimino-card-blur, 0px)) saturate(130%) !important;
  border: 1px solid rgba(147, 197, 253, 0.45) !important;
  border-radius: 20px !important;
  box-shadow: none !important;
}
[data-composer-card] button {
  background: rgba(255, 255, 255, 0.12) !important;
  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  color: #98b6fc !important;
}
[data-composer-card] button:hover {
  background: rgba(255, 255, 255, 0.2) !important;
}
/* DSH 0.3 DraftEditor types directly in a contenteditable div
 * ([data-composer-input]); keep the text visible and the draft scrollport
 * scrollbar-free. The old transparent-textarea + mirror rule targeted a
 * DOM that no longer exists and would hide typed text if a textarea returns. */
[data-composer-card] [data-composer-input] {
  color: #F8FAFC !important;
  caret-color: #f1f5f9 !important;
  text-shadow: none !important;
  -webkit-text-stroke: 0 !important;
  font-weight: 500 !important;
  letter-spacing: 0 !important;
  font-variant-ligatures: none !important;
}
[data-composer-card] [data-composer-input] p:last-child::after {
  color: rgba(255, 255, 255, 0.45) !important;
}
[data-composer-card] [data-input-scroll] {
  scrollbar-width: none !important;
}
[data-composer-card] [data-input-scroll]::-webkit-scrollbar {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}
[data-radix-popper-content-wrapper] > div,
div[role="menu"],
div[role="dialog"][class*="popover"],
div[class*="popover"],
div[class*="dropdown-menu"] {
  background: rgba(15, 23, 42, 0.94) !important;
  background-color: rgba(15, 23, 42, 0.94) !important;
  backdrop-filter: blur(16px) saturate(130%) !important;
  -webkit-backdrop-filter: blur(16px) saturate(130%) !important;
  border: 1px solid rgba(147, 197, 253, 0.35) !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4) !important;
  border-radius: 12px !important;
}
div[role="menu"] > div {
  background: transparent !important;
}
[role="menuitem"] {
  border: none !important;
  background: transparent !important;
  color: #e2e8f0 !important;
  border-radius: 8px !important;
  margin-bottom: 2px !important;
  transition: background 0.2s ease !important;
}
[role="menuitem"]:hover,
[role="menuitem"][data-highlighted] {
  background: rgba(255, 255, 255, 0.1) !important;
  color: #ffffff !important;
}

/* ── Slash trigger menu (composer "/" palette, data-trigger-menu) ──
 * Neither a radix popover nor role="menu" (it is role="listbox"), so the
 * popover rules above never matched it and the official translucent
 * MenuSurface fill clashed with the glass theme. The surface material
 * layer reads --dsw-menu-surface-fill / --dsw-menu-backdrop-filter, so
 * override those two tokens on the menu root (hash-class-free) and dress
 * the rows with the same comet-blue slate as every other popup. */
[data-trigger-menu] {
  --dsw-menu-surface-fill: var(--kg-pop-bg) !important;
  --dsw-menu-backdrop-filter: blur(16px) saturate(130%) !important;
  border: 1px solid var(--kg-pop-border) !important;
  border-radius: 12px !important;
  box-shadow: inset 0 1px 0 var(--kg-hi), 0 10px 30px rgba(0, 0, 0, 0.3) !important;
}
[data-trigger-menu] [role="option"] {
  color: var(--kg-menuitem-fg) !important;
  border-radius: 8px !important;
}
[data-trigger-menu] [role="option"]:hover {
  background: rgba(147, 197, 253, 0.12) !important;
}
[data-trigger-menu] [role="option"][aria-selected="true"] {
  background: rgba(147, 197, 253, 0.2) !important;
  color: #ffffff !important;
}
[data-trigger-menu] [class*="sectionTitle"] {
  color: #94A3B8 !important;
}
[data-trigger-menu] [role="option"] [class*="itemIcon"] {
  color: #BFDBFE !important;
}
[data-trigger-menu] [role="option"] [class*="itemAlias"] {
  color: rgba(147, 197, 253, 0.75) !important;
}
[data-trigger-menu] [role="option"] [class*="itemDescription"] {
  color: #94A3B8 !important;
}
/* Hero: the official conversation.hero.brand.mark slot (registered in
 * apply) renders the movie logo. Hide the default headline/tagline beside it
 * and center the logo at the old width via structure keyed on the slot
 * anchor — no build-time hashes. */
[data-conversation-content][data-content-phase="hero"] div:has(> span > [data-slot="conversation.hero.brand.mark"]) {
  display: block !important;
  width: 100% !important;
  text-align: center !important;
}
[data-conversation-content][data-content-phase="hero"] div:has(> span > [data-slot="conversation.hero.brand.mark"]) > span:not(:has([data-slot="conversation.hero.brand.mark"])) {
  display: none !important;
}
[data-slot="conversation.hero.brand.mark"] img {
  margin: 0 auto !important;
}
/* Sidebar: expanded shows the horizontal movie logo through
 * sidebar.brand.name; the collapsed rail keeps the square letter mark from
 * sidebar.brand.mark. Replacement occupants are registered in apply. */
body:has([data-slot="sidebar.brand.name"] img) [data-slot="sidebar.brand.mark"] img {
  display: none !important;
}
[data-slot="sidebar.brand.name"] img {
  height: 26px !important;
  width: auto !important;
  max-width: 100% !important;
}
[data-cordis-panel] {
  position: fixed !important;
  background: rgba(15, 23, 42, 0.92) !important;
  backdrop-filter: blur(20px) !important;
  -webkit-backdrop-filter: blur(20px) !important;
  border: 1px solid rgba(255, 255, 255, 0.15) !important;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6) !important;
  z-index: 9999 !important;
  color-scheme: dark !important;
}
[data-cordis-panel] select {
  background: rgba(15, 23, 42, 0.9) !important;
  color: #F8FAFC !important;
  border: 1px solid rgba(147, 197, 253, 0.2) !important;
  border-radius: 6px !important;
  padding: 2px 8px !important;
}
[data-cordis-panel] option {
  background-color: #0f172a !important;
  color: #F8FAFC !important;
}
[data-cordis-row] {
  margin: 6px 2px !important;
  padding: 4px !important;
}
/* 全局滚动条：kimino 蓝紫玻璃统一风格（webkit/Electron 核心 + Firefox 标准属性兜底） */
* {
  scrollbar-width: thin;
  scrollbar-color: rgba(147, 197, 253, 0.42) rgba(15, 23, 42, 0.35);
}
*::-webkit-scrollbar {
  width: 10px !important;
  height: 10px !important;
}
*::-webkit-scrollbar-track {
  background: rgba(15, 23, 42, 0.35) !important;
  border-radius: 5px !important;
}
*::-webkit-scrollbar-thumb {
  background: rgba(147, 197, 253, 0.42) !important;
  border: 2px solid rgba(15, 23, 42, 0.55) !important;
  border-radius: 5px !important;
  background-clip: padding-box !important;
}
*::-webkit-scrollbar-thumb:hover {
  background: rgba(147, 197, 253, 0.62) !important;
  border: 2px solid rgba(15, 23, 42, 0.55) !important;
  border-radius: 5px !important;
  background-clip: padding-box !important;
}
*::-webkit-scrollbar-corner {
  background: transparent !important;
}

/* ═══ v68 · dual-mode glass + 0.1.7 polish — synced from skin/shared/patches.css ═══ */

/* ── mode variables: one comet palette for both modes ─────────────── */
:root {
  --kg-accent: #93C5FD;
  --kg-accent-border: rgba(147, 197, 253, 0.5);
  --kg-composer-bg: rgba(37, 58, 125, 0.85);
  --kg-composer-border: rgba(147, 197, 253, 0.45);
  --kg-pop-bg: rgba(15, 23, 42, 0.94);
  --kg-pop-border: rgba(147, 197, 253, 0.35);
  --kg-tb-bg: rgba(37, 58, 125, 0.9);
  --kg-think-bg: rgba(8, 13, 26, 0.78);
  --kg-think-border: rgba(147, 197, 253, 0.2);
  --kg-user-bubble-bg: rgba(37, 58, 125, 0.62);
  --kg-user-bubble-border: rgba(147, 197, 253, 0.35);
  --kg-menuitem-fg: #e2e8f0;
  --kg-hi: rgba(255, 255, 255, 0.14);
  --kg-focus: rgba(147, 197, 253, 0.35);
  --kg-sel-bg: rgba(147, 197, 253, 0.4);
  --kg-sel-color: #0B1220;
}

/* ── 2 · think / reasoning row (stable data-variant anchor) ─────────── */
[data-variant="think"] {
  background: var(--kg-think-bg) !important;
  border: 1px solid var(--kg-think-border) !important;
  border-radius: 12px !important;
  transition: background 0.2s ease !important;
}
[data-variant="think"]:hover {
  background: var(--kg-think-bg) !important;
  filter: brightness(1.06) !important;
}
[data-variant="think"] [class*="title"] {
  color: #93C5FD !important;
  font-weight: 700 !important;
}
[data-variant="think"] [class*="summary"] {
  color: #BFDBFE !important;
  opacity: 1 !important;
}
[data-variant="think"] [class*="thinkBody"] {
  color: #DBEAFE !important;
  opacity: 1 !important;
}
[data-variant="think"] [class*="chevron"],
[data-variant="think"] [class*="leading"] {
  color: var(--kg-accent) !important;
}

/* ── 3 · native scroll-to-bottom button (ChatView) ─────────────────── */
button[class*="toBottom"] {
  background: var(--kg-tb-bg) !important;
  border: 1px solid var(--kg-accent-border) !important;
  border-radius: 999px !important;
  backdrop-filter: blur(12px) saturate(130%) !important;
  -webkit-backdrop-filter: blur(12px) saturate(130%) !important;
  box-shadow: inset 0 1px 0 var(--kg-hi), 0 6px 18px rgba(0, 0, 0, 0.3) !important;
}

/* ── 4 · dual-mode glass + edge highlight for composer / seat / popovers */
[data-composer-card] {
  background: var(--kg-composer-bg) !important;
  border-color: var(--kg-composer-border) !important;
  box-shadow: inset 0 1px 0 var(--kg-hi) !important;
}
[data-composer-card]:focus-within {
  border-color: var(--kg-accent) !important;
}
[data-radix-popper-content-wrapper] > div,
div[role="menu"],
div[role="dialog"][class*="popover"],
div[class*="popover"],
div[class*="dropdown-menu"] {
  background: var(--kg-pop-bg) !important;
  background-color: var(--kg-pop-bg) !important;
  border-color: var(--kg-pop-border) !important;
  box-shadow: inset 0 1px 0 var(--kg-hi), 0 10px 30px rgba(0, 0, 0, 0.3) !important;
}
[role="menuitem"] {
  color: var(--kg-menuitem-fg) !important;
}
[role="menuitem"]:hover,
[role="menuitem"][data-highlighted] {
  background: rgba(147, 197, 253, 0.12) !important;
}
/* ── 5 · composer focus ring ───────────────────────────────────────── */
[data-composer-card]:focus-within {
  box-shadow: inset 0 1px 0 var(--kg-hi), 0 0 0 2px var(--kg-focus) !important;
}

/* ── 6 · user vs assistant bubbles ─────────────────────────────────── */
[data-message-bubble] {
  background: var(--kg-user-bubble-bg) !important;
  border: 1px solid var(--kg-user-bubble-border) !important;
}

/* ── 7 · selection color ───────────────────────────────────────────── */
::selection {
  background: var(--kg-sel-bg) !important;
  color: var(--kg-sel-color) !important;
}

/* ── 8 · unified hover transitions ─────────────────────────────────── */
button, [role="menuitem"] {
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease !important;
}

/* ── 9 · comet streak on the hero screen ───────────────────────────────
 * The hero body is the div right after the headline that owns the
 * conversation.hero.brand.mark slot: no build hashes. */
[data-conversation-content][data-content-phase="hero"] div:has(> span > [data-slot="conversation.hero.brand.mark"]) + div {
  position: relative;
  overflow: hidden;
}
[data-conversation-content][data-content-phase="hero"] div:has(> span > [data-slot="conversation.hero.brand.mark"]) + div::after {
  content: '';
  position: absolute;
  top: 8%;
  right: -6%;
  width: 320px;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(270deg, rgba(197, 171, 252, 0.95), rgba(147, 197, 253, 0.5) 40%, transparent);
  filter: drop-shadow(0 0 6px rgba(165, 180, 252, 0.8));
  transform: rotate(-16deg);
  opacity: 0;
  animation: kimino-comet 11s ease-in 2.5s infinite;
  pointer-events: none;
}
[data-conversation-content][data-content-phase="hero"] div:has(> span > [data-slot="conversation.hero.brand.mark"]) + div::before {
  content: '';
  position: absolute;
  top: 26%;
  right: -4%;
  width: 200px;
  height: 1px;
  background: linear-gradient(270deg, rgba(147, 197, 253, 0.8), transparent);
  filter: drop-shadow(0 0 4px rgba(147, 197, 253, 0.6));
  transform: rotate(-13deg);
  opacity: 0;
  animation: kimino-comet 11s ease-in 8s infinite;
  pointer-events: none;
}
@keyframes kimino-comet {
  0% { transform: translate(0, 0) rotate(-16deg); opacity: 0; }
  3% { opacity: 1; }
  13% { transform: translate(-46vw, 22vh) rotate(-16deg); opacity: 0; }
  100% { transform: translate(-46vw, 22vh) rotate(-16deg); opacity: 0; }
}

/* ── 11 · weak-GPU degrade: less translucency ──────────────────────── */
@media (prefers-reduced-transparency: reduce) {
  [data-composer-card],
  [data-radix-popper-content-wrapper] > div, div[role="menu"],
  [data-variant="think"], button[class*="toBottom"] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
}
/* File viewer (CodeMirror 6): dark glass base so code/text stays readable. */

/* ── Menu item icons: brighten (dark glyphs vanish on dark glass) ── */
[role="menuitem"] svg,
[role="menuitem"] svg * {
  color: #BFDBFE !important;
  fill: #BFDBFE !important;
}
.cm-editor {
  background: rgba(15, 23, 42, 0.88) !important;
  border-radius: 12px !important;
}
.cm-scroller {
  background: transparent !important;
}

/* Right sidebar / workspace panels: dark glass readability. The panel root
 * carries [data-sidebar-right-open] while expanded (and stays mounted hidden
 * otherwise), so the glass only paints while the sidebar is open — avoids
 * the old permanent dark slab "cover" bug. */
[data-sidebar-right-open] {
  background: rgba(15, 23, 42, 0.94) !important;
  border: 1px solid rgba(147, 197, 253, 0.18) !important;
  border-radius: 14px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 10px 30px rgba(0, 0, 0, 0.25) !important;
}
/* The workspace files tree deliberately carries NO custom rule here — it
 * rides the token layer (--dsw-alias-bg-layer-*: near-opaque slate), which
 * is the readable look the skin form ships. Do not re-add it. */

/* ── Deliverables change-summary card ("已编辑 N 个文件") ──
 * The official header/tile recipe leaks light-mode near-white fills because
 * the theme keeps one dark visual without flipping data-ds-dark-theme.
 * Anchor on [data-changed-files] (card root) and the semantic class suffix
 * of the header button / icon tile. */
[data-changed-files] button[class*="header"] {
  background: rgba(15, 23, 42, 0.55) !important;
}
[data-changed-files] button[class*="header"]:hover:not(:disabled),
[data-changed-files] button[class*="header"]:focus-visible {
  background: rgba(15, 23, 42, 0.72) !important;
}
[data-changed-files] [class*="tile"] {
  background: rgba(147, 197, 253, 0.14) !important;
  border: 1px solid rgba(147, 197, 253, 0.28) !important;
}
/* ── Deliverables presented-file card (the file rows under a message) ──
 * Same light-mode leak as above; normalize both modes to dark slate. */
[data-presented-file] {
  background: rgba(15, 23, 42, 0.55) !important;
}
[data-presented-file]:hover {
  background: rgba(15, 23, 42, 0.72) !important;
}
[data-presented-file] [class*="fileIcon"] {
  background: rgba(147, 197, 253, 0.14) !important;
  border-color: rgba(147, 197, 253, 0.28) !important;
}
/* ── Session-panel activity rows (background jobs in DSH 0.3) ──
 * Active rows carry data-activity-status; give running/waiting rows the
 * navy glass wash (the official live-row token --dsw-alias-fill-l2 is not
 * defined, so they would sit bare). */
[data-session-panel-activities] [data-activity-row]:is([data-activity-status="running"], [data-activity-status="attention"], [data-activity-status="waiting"]) {
  background: rgba(37, 58, 125, 0.32) !important;
}
[data-session-panel-activities] [data-activity-row] [data-activity-item-icon] {
  background: rgba(37, 58, 125, 0.42) !important;
  border-radius: 6px;
}
/* File search input (stable attribute, element itself is the input). */
[data-files-search] {
  color: #F8FAFC !important;
}
/* Document preview panel body: same glass treatment. */
[data-textpreview-content] {
  background: rgba(15, 23, 42, 0.88) !important;
  border-radius: 14px !important;
}
.cm-gutters {
  background: rgba(15, 23, 42, 0.6) !important;
  border-right: 1px solid rgba(147, 197, 253, 0.18) !important;
  color: rgba(148, 163, 184, 0.85) !important;
}


/* ── Main-area pages (plugins / schedule / settings …): dark glass base.
 * [data-global-panel] marks the main panel while a non-conversation panel
 * is active; the center-column fallback covers any shell without the
 * conversation content mounted. The chat screen keeps its bright wallpaper. */
.pI_x6G_centerCol:not(:has([data-conversation-content])),
[data-global-panel] {
  background: rgba(10, 16, 30, 0.86) !important;
}
/* Schedule picker popover panel: same glass, belt-and-braces. */
.ovHEHG_panel {
  background: rgba(15, 23, 42, 0.9) !important;
  border-radius: 14px !important;
}

/* ── Live wallpaper engine (html[data-kimino-live]) ──────────────────
 * The video rides a fixed layer at z-index:-2 under the body::before
 * blur; body's own background collapses to the scrim gradient so the
 * film shows through exactly like the static jpg does. */
html[data-kimino-live] body,
html[data-kimino-live] body[data-ds-dark-theme] {
  background-image: linear-gradient(180deg, rgba(4,7,18,0.12) 0%, rgba(8,11,28,0.06) 45%, rgba(14,8,26,0.10) 100%) !important;
  background-size: cover !important;
}

/* ── Live wallpaper toggle ────────────────────────────────────────────
 * Sized/styled to match the official uV2eYG_add tool button (28x28
 * pill, token-tinted); pressed state = comet blue. */
button[data-kimino-toggle] {
  width: 28px !important;
  height: 28px !important;
  padding: 0 !important;
  border: none !important;
  border-radius: 999px !important;
  flex: none !important;
  display: inline-grid !important;
  place-items: center !important;
  background: rgba(255, 255, 255, 0.1) !important;
  color: #98b6fc !important;
  cursor: pointer !important;
}
button[data-kimino-toggle]:hover {
  background: rgba(255, 255, 255, 0.2) !important;
}
button[data-kimino-toggle][aria-pressed="true"] {
  background: rgba(147, 197, 253, 0.22) !important;
  color: #93C5FD !important;
  box-shadow: inset 0 0 0 1px rgba(147, 197, 253, 0.45) !important;
}

/* ── kimino 控制中心面板 ─────────────────────────────────────────────
 * 弹层语言与主题其他浮层一致（slate 0.94 + 彗星蓝描边 + 边缘高光）；
 * position:fixed 由 JS 按按钮位置定位（body 级，规避卡内 containing block）。 */
[data-kimino-panel] {
  position: fixed;
  z-index: 1200;
  width: 268px;
  display: none;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px;
  background: rgba(15, 23, 42, 0.94);
  border: 1px solid rgba(147, 197, 253, 0.35);
  border-radius: 12px;
  backdrop-filter: blur(16px) saturate(130%);
  -webkit-backdrop-filter: blur(16px) saturate(130%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 10px 30px rgba(0, 0, 0, 0.4);
  color: #e2e8f0;
  font-size: 12px;
}
[data-kimino-panel][data-open] { display: flex; }
.kimino-cc-head {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #93C5FD;
  padding-bottom: 2px;
}
.kimino-cc-row { display: flex; align-items: center; gap: 10px; }
.kimino-cc-row > span:first-child { flex: none; color: #cbd5e1; }
.kimino-cc-val {
  flex: none;
  min-width: 38px;
  text-align: right;
  color: #94A3B8;
  font-variant-numeric: tabular-nums;
}
.kimino-cc-sep {
  height: 1px;
  background: rgba(147, 197, 253, 0.18);
  margin: 2px 0;
}
.kimino-cc-toggle {
  position: relative;
  margin-left: auto;
  width: 34px;
  height: 18px;
  border: none;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  cursor: pointer;
  transition: background 0.15s ease;
  padding: 0;
}
.kimino-cc-toggle::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: #cbd5e1;
  transition: left 0.15s ease, background 0.15s ease;
}
.kimino-cc-toggle[aria-pressed="true"] { background: rgba(147, 197, 253, 0.5); }
.kimino-cc-toggle[aria-pressed="true"]::after { left: 18px; background: #ffffff; }
[data-kimino-panel] input[type="range"] {
  flex: 1;
  appearance: none;
  -webkit-appearance: none;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  accent-color: #93C5FD;
  cursor: pointer;
}
[data-kimino-panel] input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: #93C5FD;
  box-shadow: 0 0 0 3px rgba(147, 197, 253, 0.22);
}
[data-kimino-panel] input[type="range"]::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border: none;
  border-radius: 999px;
  background: #93C5FD;
}
.kimino-cc-foot { display: flex; justify-content: flex-end; }
.kimino-cc-reset {
  border: 1px solid rgba(147, 197, 253, 0.35);
  background: rgba(147, 197, 253, 0.12);
  color: #BFDBFE;
  border-radius: 999px;
  padding: 3px 12px;
  font-size: 11px;
  cursor: pointer;
}
.kimino-cc-reset:hover { background: rgba(147, 197, 253, 0.22); }
`;
      document.head.append(styleEl);
      ctx.effect(() => () => styleEl.remove());
    };

    exports.apply = apply;
    exports.inject = inject;
    return module.exports;
  },
});

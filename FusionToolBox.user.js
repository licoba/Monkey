// ==UserScript==
// @name         FusionToolBox
// @name:zh-CN   FusionToolBox 聚合工具箱
// @namespace    https://github.com/licoba/Monkey
// @version      0.1.69
// @description  Personal FusionToolBox userscript with per-site modules.
// @description:zh-CN  带有按站点模块的个人 FusionToolBox 用户脚本。
// @author       Codex
// @match        https://tempmail.plus/*
// @match        https://2925.com/*
// @match        https://www.linshiyouxiang.net/*
// @match        https://www.meiguodizhi.com/*
// @match        https://greasyfork.org/*
// @match        https://www.toolhelper.cn/*
// @match        https://www.json.cn/*
// @match        https://ip.sb/*
// @match        https://www.ip.sb/*
// @match        https://linux.do/*
// @match        https://finance.sina.com.cn/*
// @match        https://v2ex.com/*
// @match        https://www.v2ex.com/*
// @match        https://guozaoke.com/*
// @match        https://www.guozaoke.com/*
// @match        https://www.nodeseek.com/*
// @match        https://www.tampermonkey.net/scripts.php*
// @match        https://mail.chatgpt.org.uk/*
// @match        https://wx.mail.qq.com/*
// @match        https://ai.eaglelab.tcl.com/*
// @match        https://chatgpt.com/*
// @match        https://eternity4719.github.io/HowToLiveBetter/*
// @match        https://bbs.3dmgame.com/*
// @run-at       document-start
// @grant        none
// @license      MIT
// ==/UserScript==

// Built from FusionToolBox.runtime.js via build.py.
(function () {
  'use strict';

  const FUSION_TOOLBOX_VERSION = '0.1.69';

  const Utils = {
    addStyle(id, cssText) {
      if (document.getElementById(id)) {
        return;
      }

      const style = document.createElement('style');
      style.id = id;
      style.textContent = cssText;
      (document.head || document.documentElement).appendChild(style);
    },

    hideSelectors(selectors, root = document) {
      for (const selector of selectors) {
        for (const node of root.querySelectorAll(selector)) {
          node.style.setProperty('visibility', 'hidden', 'important');
          node.style.setProperty('opacity', '0', 'important');
          node.style.setProperty('pointer-events', 'none', 'important');
        }
      }
    },

    removeSelectors(selectors, root = document) {
      for (const selector of selectors) {
        for (const node of root.querySelectorAll(selector)) {
          node.style.setProperty('display', 'none', 'important');
        }
      }
    },

    observeAddedNodes(callback) {
      const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            if (node instanceof Element) {
              callback(node);
            }
          }
        }
      });

      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
      });

      return observer;
    },

    onReady(callback) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', callback, { once: true });
      } else {
        callback();
      }
    },
  };

  const modules = [
{
  name: '2925.com-hide-ads',
  match() {
    return location.hostname === '2925.com';
  },
  run() {
    const styleId = 'fusion-toolbox-2925-hide-ads';
    const removeSelectors = [
      '.adv-container',
      '.left-adv',
      '.index-adv',
    ];

    Utils.addStyle(
      styleId,
      `${removeSelectors.join(',\n')} {
        display: none !important;
      }`
    );

    const hide = (root = document) => {
      Utils.removeSelectors(removeSelectors, root);
    };

    Utils.onReady(() => {
      hide();

      Utils.observeAddedNodes((node) => {
        if (node.matches?.(removeSelectors.join(','))) {
          hide(node.parentElement || document);
          return;
        }

        hide(node);
      });
    });
  },
},
{
  name: 'ai.eaglelab.tcl.com-dark-theme',
  match() {
    return location.hostname === 'ai.eaglelab.tcl.com';
  },
  run() {
    Utils.addStyle(
      'fusion-toolbox-eaglelab-dark-theme',
      `:root, html.light, html.dark {
        color-scheme: dark;
        --fusion-eagle-bg: #292a2d;
        --fusion-eagle-sidebar: #212327;
        --fusion-eagle-surface: #303136;
        --fusion-eagle-hover: #3a3c42;
        --fusion-eagle-border: #484a51;
        --fusion-eagle-text: #e4e4e7;
        --fusion-eagle-muted: #a6a8b0;
        --fusion-eagle-accent: #6e9bff;
        --theme-bg: var(--fusion-eagle-bg) !important;
        --theme-gray-bg: var(--fusion-eagle-sidebar) !important;
        --sidebar-bg: var(--fusion-eagle-sidebar) !important;
        --sidebar-shadow: none !important;
        --chat-bg: var(--fusion-eagle-bg) !important;
        --font-color: var(--fusion-eagle-text) !important;
        --theme-color: var(--fusion-eagle-accent) !important;
        --theme-color-2: #6e9bffcc !important;
        --theme-colo-3: #6e9bff99 !important;
        --hh-main-bg-1: var(--fusion-eagle-bg) !important;
        --hh-block-bg-1: var(--fusion-eagle-surface) !important;
        --hh-block-bg-2: var(--fusion-eagle-sidebar) !important;
        --hh-btn-bg-1: var(--fusion-eagle-surface) !important;
        --hh-btn-bg-2: var(--fusion-eagle-hover) !important;
        --hh-main-text-color: var(--fusion-eagle-text) !important;
        --hh-placeholder-text-color: var(--fusion-eagle-muted) !important;
        --hh-border-color: var(--fusion-eagle-border) !important;
        --svg-normal-color: var(--fusion-eagle-hover) !important;
        --send-normal-color: #46516a !important;
        --feedback-normal-color: var(--fusion-eagle-muted) !important;
        --svg-upload-color: var(--fusion-eagle-text) !important;
        --msg-border: var(--fusion-eagle-border) !important;
        --msg-bg: var(--fusion-eagle-surface) !important;
        --el-bg-color: var(--fusion-eagle-bg) !important;
        --el-bg-color-page: var(--fusion-eagle-sidebar) !important;
        --el-bg-color-overlay: var(--fusion-eagle-surface) !important;
        --el-fill-color-blank: var(--fusion-eagle-surface) !important;
        --el-fill-color: var(--fusion-eagle-hover) !important;
        --el-fill-color-light: #35373d !important;
        --el-fill-color-lighter: #313338 !important;
        --el-fill-color-extra-light: #2d2f34 !important;
        --el-fill-color-dark: #44464e !important;
        --el-fill-color-darker: #51535d !important;
        --el-text-color-primary: var(--fusion-eagle-text) !important;
        --el-text-color-regular: #d2d3d8 !important;
        --el-text-color-secondary: var(--fusion-eagle-muted) !important;
        --el-text-color-placeholder: #92959f !important;
        --el-text-color-disabled: #797d88 !important;
        --el-border-color: var(--fusion-eagle-border) !important;
        --el-border-color-light: #41434a !important;
        --el-border-color-lighter: #393b42 !important;
        --el-border-color-extra-light: #34363d !important;
        --el-border-color-dark: #575a63 !important;
        --el-border-color-darker: #656974 !important;
        --el-color-primary: var(--fusion-eagle-accent) !important;
        --el-color-primary-1: #6e9bff99 !important;
        --el-color-primary-2: #6e9bff66 !important;
        --el-color-primary-light-1: #2c3547 !important;
        --el-color-primary-light-3: #527fdc !important;
        --el-color-primary-light-5: #4266ad !important;
        --el-color-primary-light-7: #35496f !important;
        --el-color-primary-light-8: #303f5b !important;
        --el-color-primary-light-9: #2c3547 !important;
        --el-color-primary-dark-2: #4d80ee !important;
        --el-color-info: var(--fusion-eagle-muted) !important;
        --el-color-info-light-3: #777c88 !important;
        --el-color-info-light-5: #626671 !important;
        --el-color-info-light-7: #444750 !important;
        --el-color-info-light-8: #3a3d44 !important;
        --el-color-info-light-9: #33363d !important;
        --el-color-success: #78cb9d !important;
        --el-color-success-light-8: #34483e !important;
        --el-color-success-light-9: #2c3a33 !important;
        --el-color-warning: #e5b86d !important;
        --el-color-warning-light-8: #504433 !important;
        --el-color-warning-light-9: #3e372f !important;
        --el-color-danger: #f18b91 !important;
        --el-color-danger-light-8: #57383e !important;
        --el-color-danger-light-9: #423136 !important;
        --el-color-error: #f18b91 !important;
        --el-color-error-light-8: #57383e !important;
        --el-color-error-light-9: #423136 !important;
        --el-disabled-bg-color: #34363b !important;
        --el-disabled-text-color: #858995 !important;
        --el-disabled-border-color: #41434a !important;
        --el-mask-color: rgb(0 0 0 / 65%) !important;
        --el-mask-color-extra-light: rgb(33 35 39 / 80%) !important;
        --el-box-shadow-light: 0 8px 28px rgb(0 0 0 / 35%) !important;
      }

      html, body, #__nuxt, .main-layout, .main-content, .page-content,
      .chat-content, .top-header, .white {
        background-color: var(--fusion-eagle-bg) !important;
        color: var(--fusion-eagle-text) !important;
      }
      /* Match the site's tiled watermark layers, including ones recreated on navigation. */
      div[style*='pointer-events: none'][style*='background-image:'][style*='background-repeat: repeat'][style*='print-color-adjust: exact'] {
        opacity: 0 !important;
      }
      .sidebar, .sidebar-scrollbar, .sidebar .logo-section {
        background: var(--fusion-eagle-sidebar) !important;
      }
      .drag-drop-container, .notification-card, .assistant-dropdown,
      .legacy-submenu, .language-submenu, .submenu-panel,
      .el-dialog, .el-message-box, .el-drawer, .el-popover,
      .el-popper.is-light, .tooltip-border.el-popper.is-dark,
      .el-dropdown-menu, .el-select-dropdown, .el-cascader-panel,
      .el-card, .el-upload-dragger, .el-input__wrapper,
      .el-select__wrapper, .el-textarea__inner,
      .welcome-model-dialog .el-dialog__headerbtn,
      [class~='bg-white'], [class~='bg-gray-50'], [class~='bg-gray-100'],
      [class~='bg-neutral-50'], [class~='bg-neutral-100'] {
        background-color: var(--fusion-eagle-surface) !important;
        color: var(--fusion-eagle-text) !important;
        border-color: var(--fusion-eagle-border) !important;
      }
      .el-popper.is-light > .el-popper__arrow::before {
        background: var(--fusion-eagle-surface) !important;
        border-color: var(--fusion-eagle-border) !important;
      }
      .notification-card .header, .el-table, .el-table th.el-table__cell,
      .el-table tr, .el-table td.el-table__cell {
        background-color: var(--fusion-eagle-bg) !important;
        color: var(--fusion-eagle-text) !important;
      }
      .el-table .el-table__row:hover > td.el-table__cell,
      .sidebar .nav-item.active, .sidebar .nav-item:hover,
      .chat-list-item-simple:hover, .menu-item:hover, .menu-item.active, .submenu-item:hover,
      .el-select-dropdown__item.is-hovering,
      .el-dropdown-menu__item:not(.is-disabled):hover {
        background-color: var(--fusion-eagle-hover) !important;
      }
      .page-title, .page-description, .privacy-label, .el-form-item__label,
      .menu-item-title, .check-icon,
      .el-dialog__title, .el-message-box__title, .el-radio__label,
      .el-checkbox__label, .el-input__inner, .el-select__placeholder,
      [contenteditable='true'], [class~='text-black'],
      [class~='text-gray-900'], [class~='text-gray-800'], [class~='text-gray-700'],
      [class~='text-neutral-900'], [class~='text-neutral-800'], [class~='text-neutral-700'] {
        color: var(--fusion-eagle-text) !important;
      }
      .privacy-desc, .menu-item-desc, .menu-group-header,
      [class~='text-gray-600'], [class~='text-gray-500'], [class~='text-gray-400'],
      [class~='text-neutral-600'], [class~='text-neutral-500'], [class~='text-neutral-400'],
      [class~='text-black/40'], [class~='text-black/50'], [class~='text-black/60'] {
        color: var(--fusion-eagle-muted) !important;
      }
      input::placeholder, textarea::placeholder { color: #92959f !important; }
      [class~='text-[#333]'], [class~='text-[#333333]'], [class~='text-[#000]'] {
        color: var(--fusion-eagle-text) !important;
      }
      .el-check-tag.is-checked, .el-check-tag-custom .el-button--info.active {
        background-color: #2c3547 !important;
        color: #9bb9ff !important;
      }
      .drag-drop-container .nuxt-icon { color: var(--fusion-eagle-muted) !important; }
      .drag-drop-container svg [fill='#000000'],
      .drag-drop-container svg [fill='#333'],
      .drag-drop-container svg [fill='#333333'],
      .drag-drop-container svg [fill='#495057'] {
        fill: var(--fusion-eagle-muted) !important;
      }
      .page-wrapper.left-0 {
        background-image: linear-gradient(to right, var(--fusion-eagle-bg), transparent) !important;
      }
      .page-wrapper.right-0 {
        background-image: linear-gradient(to left, var(--fusion-eagle-bg), transparent) !important;
      }
      .el-tabs__nav-wrap::after { background-color: var(--fusion-eagle-border) !important; }
      article [class~='bg-white/[0.4]'], .think-status {
        background: var(--fusion-eagle-surface) !important;
        color: var(--fusion-eagle-muted) !important;
      }
      .think-content {
        color: var(--fusion-eagle-muted) !important;
        border-color: var(--fusion-eagle-border) !important;
      }
      article [class~='bg-white/[0.4]'] svg [fill]:not([fill='none']) {
        fill: var(--fusion-eagle-muted) !important;
      }
      article .nuxt-icon.svg-icon.cursor-pointer {
        color: var(--fusion-eagle-muted) !important;
        border-radius: 4px;
        transition: color 120ms ease, background-color 120ms ease;
      }
      article .nuxt-icon.svg-icon.cursor-pointer:hover {
        color: var(--fusion-eagle-text) !important;
        background-color: var(--fusion-eagle-hover) !important;
      }
      article .nuxt-icon.svg-icon.cursor-pointer svg [fill]:not([fill='none']) {
        fill: currentColor !important;
      }
      article .nuxt-icon.svg-icon.cursor-pointer svg [stroke]:not([stroke='none']) {
        stroke: currentColor !important;
      }
      .el-tabs .el-tabs__item.is-active, .el-tabs .el-tabs__item:hover,
      .el-select-dropdown__item.is-selected { color: var(--fusion-eagle-accent) !important; }
      .el-button--primary:not(.is-plain), .el-button--primary:not(.is-plain):hover {
        --el-button-text-color: #fff;
        --el-button-hover-text-color: #fff;
        --el-button-bg-color: #4d6bfe;
        --el-button-hover-bg-color: #5f7aff;
        --el-button-border-color: #4d6bfe;
        --el-button-hover-border-color: #5f7aff;
      }
      [class~='border-gray-200'], [class~='border-gray-100'],
      [class~='border-neutral-200'], [class~='border-neutral-100'],
      [class~='border-[#f0f0f0]'], .file-item, .drag-drop-container {
        border-color: var(--fusion-eagle-border) !important;
      }
      [class~='bg-gray-200'] { background-color: var(--fusion-eagle-border) !important; }
      [class~='bg-black/[0.06]'] { background-color: var(--fusion-eagle-hover) !important; }
      .markdown-body, .markdown-body table tr {
        background-color: transparent !important;
        color: var(--fusion-eagle-text) !important;
        --color-fg-default: var(--fusion-eagle-text);
        --color-fg-muted: var(--fusion-eagle-muted);
        --color-canvas-default: var(--fusion-eagle-bg);
        --color-canvas-subtle: var(--fusion-eagle-sidebar);
        --color-border-default: var(--fusion-eagle-border);
        --color-accent-fg: var(--fusion-eagle-accent);
      }
      .markdown-body pre, .markdown-body code, pre.hljs {
        background-color: var(--fusion-eagle-sidebar) !important;
        color: var(--fusion-eagle-text);
      }
      .markdown-body a { color: var(--fusion-eagle-accent) !important; }
      :focus-visible { outline-color: var(--fusion-eagle-accent); }
      .drag-drop-container [contenteditable='true']:focus,
      .drag-drop-container [contenteditable='true']:focus-visible {
        outline: none !important;
        box-shadow: none !important;
      }
      ::selection { background: #4563a0; color: #fff; }
      :root { scrollbar-color: #5c606a var(--fusion-eagle-sidebar); }
      ::-webkit-scrollbar-track, ::-webkit-scrollbar-corner { background: var(--fusion-eagle-sidebar); }
      ::-webkit-scrollbar-thumb { background: #5c606a; border-radius: 6px; }`
    );
  },
},
{
  name: 'bbs.3dmgame.com-hide-ads',
  match() {
    return location.hostname === 'bbs.3dmgame.com';
  },
  run() {
    // Ad slots are rendered by fc.3dmgame.com scripts through document.write,
    // so dropping the write keeps the ad images and beacons from loading.
    const adMarkup = /fc\.3dmgame\.com\/(?:gimg|cimg)\/|_matter_\d+_|min_ad_con/i;

    for (const method of ['write', 'writeln']) {
      const original = document[method];
      document[method] = function (...chunks) {
        if (adMarkup.test(chunks.join(''))) {
          return;
        }

        return original.apply(this, chunks);
      };
    }

    Utils.addStyle(
      'fusion-toolbox-3dmgame-hide-ads',
      `.a_h,
      .a_f,
      .a_cn,
      .a_pt,
      #min_ad_con,
      [id^="_matter_"],
      table.ad,
      tr.ad {
        display: none !important;
      }`
    );

    const adSelector = [
      '#min_ad_con',
      '[id^="_matter_"]',
      'iframe[src*="yeyou.3dmgame.com/tools/gamead"]',
    ].join(',');

    const hiddenLinkRules = [
      { selector: 'h2 a', texts: ['3DM自运营'], container: '.bm' },
      { selector: '#h_nv a', texts: ['赏口饭', '游戏商城', '背景商城', '勋章'], container: 'li' },
    ];

    const hideByLinkText = (root) => {
      for (const { selector, texts, container } of hiddenLinkRules) {
        const links = root.matches?.(selector) ? [root] : root.querySelectorAll(selector);

        for (const link of links) {
          if (!texts.some((text) => link.textContent.includes(text))) {
            continue;
          }

          link.closest(container)?.style.setProperty('display', 'none', 'important');
        }
      }
    };

    Utils.observeAddedNodes((node) => {
      if (node.matches(adSelector)) {
        node.remove();
      }

      for (const ad of node.querySelectorAll(adSelector)) {
        ad.remove();
      }

      hideByLinkText(node);
    });

    // The script can run after the page is already parsed, so the parsed
    // navigation and the category list are handled once the document is ready.
    Utils.onReady(() => {
      hideByLinkText(document);

      const heading = [...document.querySelectorAll('.bm_h h2 a')]
        .find((link) => link.textContent.includes('热门游戏'));
      const block = heading?.closest('.bm');
      const parent = block?.parentElement;

      if (parent && parent.firstElementChild !== block) {
        parent.insertBefore(block, parent.firstElementChild);
      }
    });
  },
},
{
  name: 'chatgpt.com-hide-workspace-usage-limit-banner',
  match() {
    return location.hostname === 'chatgpt.com';
  },
  run() {
    const headingPattern = /工作区有成员达到使用上限|工作(?:空间|区)额度已耗尽/;
    const detailPattern = /开启自动充值|系统会自动补充额度/;
    const normalizeText = (value) => value.replace(/\s+/g, ' ').trim();

    const hideElement = (element) => {
      element.style.setProperty('display', 'none', 'important');
      element.style.setProperty('visibility', 'hidden', 'important');
      element.style.setProperty('opacity', '0', 'important');
      element.style.setProperty('pointer-events', 'none', 'important');
      element.style.setProperty('min-height', '0', 'important');
      element.style.setProperty('max-height', '0', 'important');
    };

    const isCompactTopBanner = (element) => {
      const rect = element.getBoundingClientRect();
      const nearTopLimit = Math.max(window.innerHeight * 0.25, 180);

      return rect.bottom > 0 && rect.top < nearTopLimit && rect.height <= 180;
    };

    const findBannerContainer = (element) => {
      let current = element;
      let banner = null;

      while (current && current !== document.body && current !== document.documentElement) {
        const text = normalizeText(current.textContent || '');

        if (text.length <= 240 && headingPattern.test(text) && detailPattern.test(text)) {
          if (isCompactTopBanner(current)) {
            banner = current;
          }
        }

        current = current.parentElement;
      }

      return banner;
    };

    const findMutationScanRoot = (element) => {
      let current = element;
      let scanRoot = element;

      while (current?.parentElement) {
        const parent = current.parentElement;
        const text = normalizeText(parent.textContent || '');

        if (
          parent === document.body ||
          parent === document.documentElement ||
          text.length > 240 ||
          !isCompactTopBanner(parent)
        ) {
          break;
        }

        scanRoot = parent;
        current = parent;
      }

      return scanRoot;
    };

    const hideWorkspaceUsageBanner = (root = document) => {
      const scanRoot = root instanceof Document ? document.body : root;
      const walker = document.createTreeWalker(scanRoot, NodeFilter.SHOW_TEXT);
      let textNode = walker.nextNode();

      while (textNode) {
        const text = normalizeText(textNode.nodeValue || '');
        const parent = textNode.parentElement;

        if (parent && !parent.closest('[data-message-author-role], [data-testid^="conversation-turn-"], article') && headingPattern.test(text) && isCompactTopBanner(parent)) {
          const banner = findBannerContainer(parent);

          if (banner) {
            hideElement(banner);
          }
        }

        textNode = walker.nextNode();
      }
    };

    Utils.onReady(() => {
      hideWorkspaceUsageBanner();

      const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          if (mutation.type === 'characterData') {
            const parent = mutation.target.parentElement;

            if (parent && isCompactTopBanner(parent)) {
              hideWorkspaceUsageBanner(findMutationScanRoot(parent));
            }

            continue;
          }

          for (const node of mutation.addedNodes) {
            if (node instanceof Element) {
              hideWorkspaceUsageBanner(node);
              continue;
            }

            const parent = node.parentElement;

            if (parent && isCompactTopBanner(parent)) {
              hideWorkspaceUsageBanner(findMutationScanRoot(parent));
            }
          }
        }
      });

      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    });
  },
},
{
  name: 'howtolivebetter-hide-sidebar-ad',
  match() {
    return (
      location.hostname === 'eternity4719.github.io' &&
      location.pathname.startsWith('/HowToLiveBetter/')
    );
  },
  run() {
    Utils.addStyle(
      'fusion-toolbox-howtolivebetter-hide-sidebar-ad',
      '#sidebar > .group.ad { display: none !important; }'
    );
  },
},
{
  name: 'finance.sina.com.cn-hide-ads',
  match() {
    return location.hostname === 'finance.sina.com.cn';
  },
  run() {
    const styleId = 'fusion-toolbox-finance-sina-hide-ads';
    const removeSelectors = [
      'ins.sinaads',
      '[data-ad-pdps]',
      '[data-ad-client]',
      '[data-ad-slot]',
      '#sinaads-script',
      '#left_hzh_ad',
      '#last_ad_wrap',
      '#last_side_ad',
      '#PublicRelation2',
      '#PublicRelation3',
      '#PublicRelation6',
      '#PublicRelation8',
      '#left_focus_ad',
      '#pl_sideAd',
      '#pradc1',
      '#pradc2',
      '#pradc3',
      '#pradc4',
      '#pradc5',
      '#pradc6',
      '#pradc7',
      '#pradc8',
      '#pradc9',
      '#pradc10',
      '#pradc11',
      '.tb-left.auto_switch',
      '.cj-r-qr',
      '.blk-zcapp',
      '.blk-wxfollow',
      '.tab_related_app_imglink',
      '.tab_related_app_imglink1',
      '.page-right-bar .zc-app-btn',
      '.tool-icon .fapp',
      '.side-btns-answer2022',
      '#heimaogif',
      '#tab_related',
      '.blk-related',
      '.page-right-bar .btn-home',
      '.page-right-bar .btn-audio',
      '.page-right-bar .btn-related',
      '[data-sudaclick="right_discovery_p"]',
      '[data-sudaclick="right_scientist_p"]',
      '[data-sudaclick="right_apple_p"]',
      '[data-sudaclick="right_zhongce_p"]',
      '[data-sudaclick="right_zt_p"]',
      '[data-sudaclick="right_weibo_p"]',
      '.top-ad',
      '.right-side-ad',
      '.ad.high-ad',
      'div.ad[id^="pradc"]',
      'script[src*="/sinaads/"]',
      'script[src*="/litong/zhitou/"]',
      'script[src*="/d1images/button/rotator.js"]',
      'script[src*="/finance/blackcat/pc/bcat.js"]',
      'script[src*="pluto.sina.cn/gk/match"]',
      'script[id="ttzz"]',
      'script[src*="bytegoofy.com/goofy/ttzz/push.js"]',
    ];

    const selectorText = removeSelectors.join(',\n');

    const disableSinaAdsQueue = () => {
      const sink = {
        push() {
          return 0;
        },
      };

      try {
        window.sinaads = sink;
      } catch (error) {
        // Ignore pages that make the property non-writable.
      }
    };

    const hideEmptyAdParent = (node) => {
      if (!(node instanceof Element)) {
        return;
      }

      const parent = node.parentElement;

      if (!parent || parent === document.body || parent === document.documentElement) {
        return;
      }

      if (
        parent.matches?.('.top-ad, .right-side-ad, .ad, [id*="ad"], [id*="Ad"]') &&
        !parent.textContent.trim()
      ) {
        parent.style.setProperty('display', 'none', 'important');
      }
    };

    const hideElement = (node) => {
      node.style.setProperty('display', 'none', 'important');
      node.style.setProperty('visibility', 'hidden', 'important');
      node.style.setProperty('opacity', '0', 'important');
      node.style.setProperty('pointer-events', 'none', 'important');
      node.style.setProperty('min-height', '0', 'important');
      node.style.setProperty('max-height', '0', 'important');
    };

    const getPromotionalContainer = (node) => {
      let current = node;
      let fallback = node;

      while (current && current !== document.body && current !== document.documentElement) {
        if (
          current.matches?.(
            [
              '.tb-left',
              '.auto_switch',
              '.cj-r-qr',
              '.blk-zcapp',
              '.blk-wxfollow',
              '.tab_related_app_imglink',
              '.page-right-bar .zc-app-btn',
              '.right-bar-btn',
              '.ad',
              '[id*="ad"]',
              '[id*="Ad"]',
            ].join(',')
          )
        ) {
          return current;
        }

        const rect = current.getBoundingClientRect();
        const isFloatingPromo =
          getComputedStyle(current).position === 'fixed' &&
          rect.width >= 80 &&
          rect.height >= 80;
        const isBannerLike = rect.width >= 500 && rect.height >= 60 && rect.top < 260;

        fallback = current;

        if (isFloatingPromo || isBannerLike) {
          return current;
        }

        current = current.parentElement;
      }

      return fallback;
    };

    const hide = (root = document) => {
      const targetRoot = root instanceof Document ? root : root.ownerDocument || document;

      for (const node of targetRoot.querySelectorAll(selectorText)) {
        hideEmptyAdParent(node);
        hideElement(node);
      }
    };

    disableSinaAdsQueue();
    Utils.addStyle(
      styleId,
      `${selectorText} {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        min-height: 0 !important;
        max-height: 0 !important;
      }`
    );

    Utils.onReady(() => {
      disableSinaAdsQueue();
      hide();

      Utils.observeAddedNodes((node) => {
        disableSinaAdsQueue();

        if (node.matches?.(selectorText)) {
          hideEmptyAdParent(node);
          hideElement(node);
          return;
        }

        hide(node);
      });
    });
  },
},
{
  name: 'greasyfork.org-hide-bottom-ads',
  match() {
    return location.hostname === 'greasyfork.org';
  },
  run() {
    const styleId = 'fusion-toolbox-greasyfork-hide-bottom-ads';
    const hideSelectors = [
      'ins.adsbygoogle',
      'iframe[id^="google_ads_iframe"]',
      'iframe[src*="googlesyndication"]',
      'iframe[src*="doubleclick"]',
      '[id^="google_ads_iframe"]',
      '[class*="adsbygoogle"]',
    ];
    const removeSelectors = [
      '[class*="ad-container"]',
      '[class*="ad-slot"]',
      '[class*="advert"]',
      '[data-ad-client]',
      '[data-ad-slot]',
    ];

    Utils.addStyle(
      styleId,
      `${hideSelectors.join(',\n')} {
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        min-height: 0 !important;
        max-height: 0 !important;
      }
      ${removeSelectors.join(',\n')} {
        display: none !important;
      }`
    );

    const hide = (root = document) => {
      Utils.hideSelectors(hideSelectors, root);
      Utils.removeSelectors(removeSelectors, root);
    };

    Utils.onReady(() => {
      hide();

      Utils.observeAddedNodes((node) => {
        if (node.matches?.([...hideSelectors, ...removeSelectors].join(','))) {
          hide(node.parentElement || document);
          return;
        }

        hide(node);
      });
    });
  },
},
{
  name: 'guozaoke-hide-ads',
  match() {
    return location.hostname === 'guozaoke.com' || location.hostname === 'www.guozaoke.com';
  },
  run() {
    Utils.addStyle(
      'fusion-toolbox-guozaoke-reading-theme',
      `html:root {
        color-scheme: dark;
        --ft-gzk-bg: #1b1c1e;
        --ft-gzk-panel: #242628;
        --ft-gzk-raised: #2d3034;
        --ft-gzk-line: rgba(220, 228, 240, .08);
        --ft-gzk-text: #d9dde3;
        --ft-gzk-muted: #a0a7b1;
        --ft-gzk-link: #a7c4e6;
        --ft-gzk-gap-sm: 8px;
        --ft-gzk-gap-md: 16px;
        --ft-gzk-gap-lg: 24px;
        background: var(--ft-gzk-bg) !important;
      }
      html body {
        background: var(--ft-gzk-bg) !important;
        color: var(--ft-gzk-text) !important;
      }
      html body > .container,
      html body .navbar > .container,
      html body .container-box .main {
        background: transparent !important;
      }
      html body .container-box {
        background: var(--ft-gzk-panel) !important;
        color: var(--ft-gzk-text) !important;
        border: 1px solid var(--ft-gzk-line) !important;
        border-radius: 10px !important;
        box-shadow: none !important;
      }
      html body .container-box .ui-header,
      html body .container-box .ui-content,
      html body .container-box .ui-footer,
      html body .hot-topics .box,
      html body .hot-topics .cell {
        background: transparent !important;
        border-color: var(--ft-gzk-line) !important;
      }
      html body .reply-item,
      html body .hot-topics .cell,
      html body .hot-topics .title,
      html body .nodes-cloud li,
      html body .nodes-cloud > .title,
      html body .container-box .ui-header > .title,
      html body .usercard .status,
      html body .topic-tags,
      html body .divider-vertical {
        border-color: var(--ft-gzk-line) !important;
      }
      html body .topic-detail > .ui-header {
        padding: var(--ft-gzk-gap-lg) var(--ft-gzk-gap-lg) var(--ft-gzk-gap-md) !important;
      }
      html body .topic-detail > .ui-header .title {
        font-size: 23px;
        font-weight: 600 !important;
        line-height: 1.45;
        color: #eef0f3 !important;
      }
      html body .topic-detail > .ui-content {
        padding: var(--ft-gzk-gap-md) var(--ft-gzk-gap-lg) var(--ft-gzk-gap-sm) !important;
        font-size: 15px !important;
        line-height: 1.8 !important;
        overflow-wrap: anywhere;
      }
      html body .topic-detail > .ui-footer {
        padding: 12px var(--ft-gzk-gap-lg) !important;
        line-height: 1.8 !important;
      }
      html body .topic-detail > .ui-content p { margin: 0 0 12px !important; }
      html body .topic-detail > .ui-content p:last-child { margin-bottom: 0 !important; }
      html body .topic-reply > .ui-header { padding: var(--ft-gzk-gap-md) var(--ft-gzk-gap-lg) !important; }
      html body .topic-reply > .ui-content { padding: 0 var(--ft-gzk-gap-lg) !important; }
      html body .topic-reply,
      html body .sidebar-right > .container-box + .container-box { margin-top: var(--ft-gzk-gap-md) !important; }
      html body .reply-item { padding: var(--ft-gzk-gap-md) 0 !important; }
      html body .reply-item:last-child { border-bottom: 0 !important; }
      html body .reply-item .content {
        color: var(--ft-gzk-text) !important;
        font-size: 14px !important;
        line-height: 1.75 !important;
        overflow-wrap: anywhere;
      }
      html body .reply-item .meta { margin-bottom: var(--ft-gzk-gap-sm) !important; }
      html body .reply-item .content p { margin: 0 0 var(--ft-gzk-gap-sm) !important; }
      html body .reply-item .content p:last-child { margin-bottom: 0 !important; }
      html body .container-box .meta { font-size: 12px !important; line-height: 1.6 !important; }
      html body .topic-detail .meta { margin-top: var(--ft-gzk-gap-sm) !important; }
      html body .reply-item .meta .reply-username {
        color: #c2cbd6 !important;
        font-weight: 500 !important;
      }
      html body .container-box .meta,
      html body .container-box .meta span,
      html body .container-box .meta a,
      html body .container-box .ui-footer,
      html body .container-box .ui-footer span {
        color: var(--ft-gzk-muted) !important;
      }
      html body .container-box a {
        color: var(--ft-gzk-link) !important;
        text-decoration: none;
      }
      html body .container-box .ui-content a {
        background: transparent !important;
        border-color: var(--ft-gzk-line) !important;
      }
      html body .container-box a:hover { color: #d0e3fa !important; }
      html body .container-box .title a,
      html body .hot_topic_title a {
        color: var(--ft-gzk-text) !important;
      }
      html body .topic-tags {
        display: flex;
        flex-wrap: wrap;
        gap: var(--ft-gzk-gap-sm);
        padding: var(--ft-gzk-gap-sm) var(--ft-gzk-gap-lg) var(--ft-gzk-gap-md) !important;
        border-top: 0 !important;
      }
      html body .topic-tags .tag-badge,
      html body .container-box .meta .node a {
        background: var(--ft-gzk-raised) !important;
        color: #b9cce2 !important;
        border: 0 !important;
        border-radius: 999px !important;
        padding: 3px 10px !important;
        font-size: 12px !important;
        line-height: 1.6 !important;
        margin: 0 !important;
      }
      html body .topic-tags .tag-badge:hover,
      html body .container-box .meta .node a:hover {
        background: #384350 !important;
        color: #e0ebf8 !important;
      }
      html body .hot-topics .box { padding: 0 var(--ft-gzk-gap-md); }
      html body .hot-topics .ui-header { padding: var(--ft-gzk-gap-md) 0 var(--ft-gzk-gap-sm) !important; }
      html body .hot-topics .title { border-bottom: 0 !important; }
      html body .hot-topics .cell { padding: 12px 0 !important; }
      html body .hot-topics .cell:last-child { border-bottom: 0 !important; }
      html body .hot_topic_title { font-size: 13px !important; line-height: 1.65 !important; }
      html body .hot-topics td:has(> a > img.avatar),
      html body .hot-topics td:has(> a > img.avatar) + td:empty { display: none; }
      html body .topic-item {
        background: transparent !important;
        border-color: var(--ft-gzk-line) !important;
        padding: 12px var(--ft-gzk-gap-md) !important;
        min-height: 0 !important;
      }
      html body .topic-item .title { margin: 0 0 4px !important; font-size: 15px !important; line-height: 1.5 !important; }
      html body .topic-item .meta { margin: 0 !important; }
      html body .topic-item > .main { padding-right: 40px !important; }
      html body .topic-item .count { right: var(--ft-gzk-gap-md) !important; }
      html body .hotlink { border-color: var(--ft-gzk-line) !important; }
      html body .topic-item:hover { background: #2a2d31 !important; }
      html body .topic-item .count a {
        background: var(--ft-gzk-raised) !important;
        color: var(--ft-gzk-muted) !important;
        border-radius: 6px;
      }
      html body .top-navbar {
        background: #212325 !important;
        border-color: var(--ft-gzk-line) !important;
      }
      html body .navbar-nav > li > a { color: var(--ft-gzk-muted) !important; }
      html body .navbar-nav > li.active > a,
      html body .navbar-nav > li > a:hover {
        background: var(--ft-gzk-raised) !important;
        color: var(--ft-gzk-link) !important;
      }
      html body .form-control,
      html body .navbar-form .form-control {
        background: var(--ft-gzk-raised) !important;
        border-color: var(--ft-gzk-line) !important;
        color: var(--ft-gzk-text) !important;
        border-radius: 7px;
        box-shadow: none !important;
      }
      html body a:focus-visible,
      html body button:focus-visible,
      html body .form-control:focus-visible {
        outline: 2px solid var(--ft-gzk-link) !important;
        outline-offset: 3px;
      }
      @media (max-width: 767px) {
        html body .topic-detail > .ui-header,
        html body .topic-detail > .ui-content,
        html body .topic-detail > .ui-footer,
        html body .topic-reply > .ui-header,
        html body .topic-reply > .ui-content,
        html body .topic-tags {
          padding-left: var(--ft-gzk-gap-md) !important;
          padding-right: var(--ft-gzk-gap-md) !important;
        }
        html body .topic-detail > .ui-header .title { font-size: 20px; }
      }`
    );

    Utils.addStyle(
      'fusion-toolbox-guozaoke-hide-avatars',
      `img.avatar,
      a.avatar[href^="/u/"],
      a[href^="/u/"]:has(> img.avatar:only-child) {
        display: none !important;
      }
      .topic-item > .main,
      .reply-item > .main,
      .ui-header:has(> a > img.avatar) > .main {
        padding-left: 0 !important;
      }`
    );

    const selector = [
      '.sidebox:has(> .ui-content.ad)',
      '.google-auto-placed',
      'ins.adsbygoogle',
      '.fc-dns-dialog:has(.fc-dns-link)',
      '.ipr-container:has(> .ipr-button)',
    ].join(',');

    Utils.addStyle(
      'fusion-toolbox-guozaoke-hide-ads',
      `${selector} { display: none !important; }
      html:has(ins.adsbygoogle[data-anchor-status]) body {
        padding-bottom: 0 !important;
      }`
    );

    const hide = (element) => {
      // Google side rails use inline !important styles and may restore them.
      if (element.style.getPropertyValue('display') !== 'none' ||
          element.style.getPropertyPriority('display') !== 'important') {
        element.style.setProperty('display', 'none', 'important');
      }
    };
    const scan = (root) => {
      if (root.matches?.(selector)) hide(root);
      for (const element of root.querySelectorAll?.(selector) || []) hide(element);
      for (const element of [root, ...(root.querySelectorAll?.('*') || [])]) {
        if (element.shadowRoot) watchShadowRoot(element.shadowRoot);
      }
    };
    const onMutations = (mutations) => {
      for (const mutation of mutations) {
        const container = mutation.target?.closest?.(selector);
        if (container) hide(container);
        if (mutation.type === 'attributes') {
          if (mutation.target.matches(selector)) hide(mutation.target);
          if (mutation.target.shadowRoot) watchShadowRoot(mutation.target.shadowRoot);
        } else {
          for (const node of mutation.addedNodes) scan(node);
        }
      }
    };
    const observerOptions = {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style'],
    };
    const watchedRoots = new WeakSet();
    const watchShadowRoot = (root) => {
      if (watchedRoots.has(root)) return;
      watchedRoots.add(root);
      new MutationObserver(onMutations).observe(root, observerOptions);
      scan(root);
    };

    scan(document);
    new MutationObserver(onMutations).observe(document.documentElement, observerOptions);

    // AdSense can attach a shadow root after mounting its anonymous footer host.
    // Shadow attachment itself does not produce a document mutation.
    setInterval(() => {
      for (const host of document.querySelectorAll('body > .container > div')) {
        if (host.shadowRoot) watchShadowRoot(host.shadowRoot);
      }
    }, 1000);
  },
},
{
  name: 'ip.sb-hide-ads',
  match() {
    return location.hostname === 'ip.sb' || location.hostname === 'www.ip.sb';
  },
  run() {
    const styleId = 'fusion-toolbox-ip-sb-hide-ads';
    const hideSelectors = [
      'ins.adsbygoogle',
      'iframe[id^="google_ads_iframe"]',
      'iframe[src*="googlesyndication"]',
      'iframe[src*="doubleclick"]',
      '[id^="google_ads_iframe"]',
      '[class*="adsbygoogle"]',
    ];
    const removeSelectors = [
      '[data-ad-client]',
      '[data-ad-slot]',
      'a[href*="sa.net"]',
      'a[href*="riven.cloud"]',
      'a[href*="crmeb"]',
      'a[href*="duomall"]',
    ];
    const affiliateTextPattern = /Riven Cloud|极云网络|优惠码\s*IPSB|广告|多商户商城|B2B2C商家入驻|CRMEB|IPv6\s*地址查询/i;
    const contentTextPattern = /IPv4 connectivity|IPv6 connectivity|Address|Hostname|ASN Organization/i;
    const footerTextPattern = /Copyright|Terms of Use|Privacy Policy|All rights reserved/i;

    Utils.addStyle(
      styleId,
      `${hideSelectors.join(',\n')} {
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        min-height: 0 !important;
        max-height: 0 !important;
      }
      ${removeSelectors.join(',\n')} {
        display: none !important;
      }`
    );

    const normalizeText = (value) => value.replace(/\s+/g, ' ').trim();

    const hideElement = (element) => {
      element.style.setProperty('display', 'none', 'important');
    };

    const findAffiliateBlock = (element) => {
      let current = element;
      let fallback = element;

      while (current && current !== document.body && current !== document.documentElement) {
        const text = normalizeText(current.textContent || '');

        if (affiliateTextPattern.test(text)) {
          if (!contentTextPattern.test(text) && text.length <= 320) {
            return current;
          }

          if (!contentTextPattern.test(text) && text.length <= 500) {
            fallback = current;
          }
        }

        current = current.parentElement;
      }

      return fallback;
    };

    const hideAffiliateClusterFromHeading = (heading) => {
      hideElement(heading);

      let sibling = heading.nextElementSibling;
      let hiddenCount = 0;

      while (sibling && hiddenCount < 4) {
        const text = normalizeText(sibling.textContent || '');

        if (contentTextPattern.test(text)) {
          break;
        }

        const next = sibling.nextElementSibling;
        hideElement(sibling);
        sibling = next;
        hiddenCount += 1;
      }
    };

    const removeAffiliateAds = (root = document) => {
      const scope = root instanceof Document ? root : root.ownerDocument || document;

      for (const link of root.querySelectorAll?.('a[href*="sa.net"], a[href*="riven.cloud"]') || []) {
        hideElement(findAffiliateBlock(link));
      }

      for (const link of root.querySelectorAll?.('a[href*="crmeb"], a[href*="duomall"]') || []) {
        hideElement(findAffiliateBlock(link));
      }

      for (const heading of scope.querySelectorAll('h1, h2, h3, h4, h5, h6, div, section, aside')) {
        const text = normalizeText(heading.textContent || '');

        if (!affiliateTextPattern.test(text)) {
          continue;
        }

        if (contentTextPattern.test(text) || footerTextPattern.test(text)) {
          continue;
        }

        const block = findAffiliateBlock(heading);
        hideElement(block);

        if (block === heading) {
          hideAffiliateClusterFromHeading(heading);
        }
      }
    };

    const removeBottomAdCards = () => {
      for (const element of document.querySelectorAll('body *')) {
        const text = normalizeText(element.textContent || '');

        if (!affiliateTextPattern.test(text) || contentTextPattern.test(text) || footerTextPattern.test(text)) {
          continue;
        }

        if (!element.querySelector('img') && !element.querySelector('svg') && text.length > 180) {
          continue;
        }

        const rect = element.getBoundingClientRect();

        if (rect.width < 180 || rect.height < 40 || rect.top < window.innerHeight * 0.45) {
          continue;
        }

        hideElement(element);
      }
    };

    const removeFloatingPromos = () => {
      for (const element of document.querySelectorAll('body *')) {
        const text = normalizeText(element.textContent || '');

        if (!affiliateTextPattern.test(text) || footerTextPattern.test(text)) {
          continue;
        }

        const style = window.getComputedStyle(element);

        if (style.position !== 'fixed' && style.position !== 'sticky') {
          continue;
        }

        const rect = element.getBoundingClientRect();

        if (rect.width < 120 || rect.height < 32 || rect.top < window.innerHeight * 0.35) {
          continue;
        }

        hideElement(element);
      }
    };

    const hide = (root = document) => {
      Utils.hideSelectors(hideSelectors, root);
      Utils.removeSelectors(removeSelectors, root);
      removeAffiliateAds(root);
      removeBottomAdCards();
      removeFloatingPromos();
    };

    Utils.onReady(() => {
      hide();

      Utils.observeAddedNodes((node) => {
        if (node.matches?.([...hideSelectors, ...removeSelectors].join(','))) {
          hide(node.parentElement || document);
          return;
        }

        hide(node);
      });
    });
  },
},
{
  name: 'json.cn-hide-all-ads',
  match() {
    return location.hostname === 'www.json.cn';
  },
  run() {
    const styleId = 'fusion-toolbox-jsoncn-hide-all-ads';
    const runtimeState = {
      intervalId: null,
    };
    const removeSelectors = [
      '.show-hide-adv',
      '.wwads-cn',
      '.wwads-sticky',
      '.wwads-horizontal',
      '.wwads-vertical',
      '[class*="wwads"]',
      '[class*="wwads"][class*="sticky"]',
      'script[src*="cdn.wwads.cn/js/makemoney.js"]',
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]',
      'script[src*="/d/dt/"]',
      'iframe[src*="wwads"]',
      'iframe[src*="googlesyndication"]',
      'iframe[src*="doubleclick"]',
    ];

    Utils.addStyle(
      styleId,
      `${removeSelectors.join(',\n')} {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        min-height: 0 !important;
        max-height: 0 !important;
      }`
    );

    const hideFloatingBottomAds = () => {
      for (const node of document.body?.querySelectorAll('*') || []) {
        if (!(node instanceof HTMLElement)) {
          continue;
        }

        const style = window.getComputedStyle(node);
        if (style.position !== 'fixed') {
          continue;
        }

        const rect = node.getBoundingClientRect();
        const nearBottom = rect.bottom >= window.innerHeight - 40;
        const wideEnough = rect.width >= Math.min(window.innerWidth * 0.45, 280);
        const tallEnough = rect.height >= 72;
        const elevated = style.zIndex !== 'auto' && Number(style.zIndex || 0) >= 1;
        const likelyHandle =
          rect.width >= 40 &&
          rect.width <= 140 &&
          rect.height >= 20 &&
          rect.height <= 80 &&
          rect.bottom <= window.innerHeight &&
          rect.top >= window.innerHeight - 180;

        if ((nearBottom && wideEnough && tallEnough) || likelyHandle) {
          node.style.setProperty('display', 'none', 'important');
          node.style.setProperty('visibility', 'hidden', 'important');
          node.style.setProperty('opacity', '0', 'important');
          if (elevated) {
            node.style.setProperty('pointer-events', 'none', 'important');
          }
        }
      }
    };

    const hide = (root = document) => {
      Utils.removeSelectors(removeSelectors, root);
      hideFloatingBottomAds();
    };

    Utils.onReady(() => {
      hide();
      runtimeState.intervalId = window.setInterval(hideFloatingBottomAds, 800);

      Utils.observeAddedNodes((node) => {
        if (node.matches?.(removeSelectors.join(','))) {
          hide(node.parentElement || document);
          return;
        }

        hide(node);
      });
    });
  },
},
{
  name: 'linshiyouxiang.net-hide-bottom-ads',
  match() {
    return location.hostname === 'www.linshiyouxiang.net';
  },
  run() {
    const styleId = 'fusion-toolbox-linshiyouxiang-hide-bottom-ads';
    const hideSelectors = [
      'ins.adsbygoogle',
      'iframe[id^="google_ads_iframe"]',
      'iframe[src*="googlesyndication"]',
      'iframe[src*="doubleclick"]',
      '[id^="google_ads_iframe"]',
      '[class*="adsbygoogle"]',
    ];
    const removeSelectors = [
      '.site-description',
      '.px-2.text-center',
      '.d-none.d-lg-block.col-md-3.no-padding.text-center',
      '[data-ad-client]',
      '[data-ad-slot]',
    ];
    const floatingPromoSelectors = [
      '[style*="position:fixed"][style*="bottom"][style*="right"]',
      '[style*="position: fixed"][style*="bottom"][style*="right"]',
      '[style*="position:fixed"][style*="bottom"]',
      '[style*="position: fixed"][style*="bottom"]',
    ];

    const shouldRemoveFloatingPromo = (node) => {
      if (!(node instanceof Element)) {
        return false;
      }

      const inlineStyle = (node.getAttribute('style') || '').toLowerCase();
      const computedStyle = window.getComputedStyle(node);
      const position = (computedStyle.position || '').toLowerCase();
      if (
        position !== 'fixed' &&
        !inlineStyle.includes('position:fixed') &&
        !inlineStyle.includes('position: fixed')
      ) {
        return false;
      }

      const hasBottomAnchor =
        inlineStyle.includes('bottom') ||
        (computedStyle.bottom && computedStyle.bottom !== 'auto');
      if (!hasBottomAnchor) {
        return false;
      }

      const text = (node.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (!text) {
        return false;
      }

      return (
        (text.includes('电子邮件') && text.includes('即时消息')) ||
        (text.includes('email') && text.includes('message')) ||
        text.includes('数据恢复服务')
      );
    };

    Utils.addStyle(
      styleId,
      `:root {
        color-scheme: dark;
      }
      html,
      body {
        background: #0b1220 !important;
        color: #dbe4ee !important;
      }
      body,
      #top,
      #main,
      #foot,
      .container,
      .row,
      .msglist,
      .mail,
      .mail-info,
      .mail-content,
      .history-list,
      .modal-content,
      .dropdown-menu,
      .table-responsive,
      .input-group-addon,
      .form-control,
      .btn-default {
        background-color: #111827 !important;
        color: #dbe4ee !important;
        border-color: #334155 !important;
        box-shadow: none !important;
      }
      #top,
      #foot,
      .mail-info,
      .table thead th,
      .modal-header,
      .modal-footer {
        background: #0f172a !important;
        color: #e5edf6 !important;
        border-color: #334155 !important;
      }
      #main .msglist,
      #main .history-list,
      .content .mail-info,
      .content .mail-content,
      .table-responsive {
        background: #111827 !important;
        border: 1px solid #334155 !important;
      }
      #main .table-striped > tbody > tr:nth-of-type(2n),
      .table-striped > tbody > tr:nth-of-type(2n),
      .table-hover > tbody > tr:hover,
      .dropdown-menu > li > a:hover,
      .dropdown-item:hover {
        background: #172033 !important;
        color: #f8fafc !important;
      }
      #main .table-striped > tbody > tr:nth-of-type(2n+1),
      .table-striped > tbody > tr:nth-of-type(2n+1),
      table.table tbody tr,
      table.table tbody td {
        background: #111827 !important;
        color: #dbe4ee !important;
        border-color: #243041 !important;
      }
      a,
      .dropdown-menu > li > a,
      .dropdown-item,
      .state li a,
      #message-list a,
      .content .mail-top ul li a {
        color: #7dd3fc !important;
      }
      a:hover,
      .dropdown-menu > li > a:hover,
      .dropdown-item:hover,
      .state li a:hover,
      #message-list a:hover,
      .content .mail-top ul li a:hover {
        color: #f59e0b !important;
      }
      .text-muted,
      .description,
      .receiveTime,
      .tooltip-inner,
      .msglist form label,
      input::placeholder {
        color: #94a3b8 !important;
      }
      #no-emails-row,
      #loading-row,
      #gmail-loading-row,
      #no-emails-row td,
      #loading-row td,
      #gmail-loading-row td,
      #no-emails-text,
      #check-tip,
      #check-tip-text,
      .text-black-50,
      .bg-white {
        background: #111827 !important;
        color: #cbd5e1 !important;
        border-color: #243041 !important;
      }
      #top .active-mail .input-group input,
      #active-mail,
      input,
      textarea,
      select {
        background: #0f172a !important;
        color: #e5edf6 !important;
        border-color: #334155 !important;
      }
      .input-group-addon,
      .btn.dropdown-toggle,
      .btn-default,
      button,
      .modal-content .btn {
        background: #1e293b !important;
        color: #e5edf6 !important;
        border-color: #475569 !important;
      }
      .left-side li,
      #main .left-side li a {
        background: #1b3146 !important;
        border-color: #24364d !important;
        color: #d8e4f0 !important;
      }
      #main .left-side li a:hover {
        background: #223a52 !important;
        color: #f8fafc !important;
      }
      .badge,
      .open,
      .btn.btn-orange.active,
      .btn.btn-orange:active,
      .btn.btn-orange:focus,
      .btn.btn-orange:hover {
        background: #0ea5e9 !important;
        color: #eff6ff !important;
        border-color: #0284c7 !important;
      }
      .btn.btn-orange,
      .btn.btn-orange .fa {
        color: #7dd3fc !important;
        border-color: #0369a1 !important;
        background: #082f49 !important;
      }
      .tooltip.bottom .tooltip-arrow {
        border-bottom-color: #1e293b !important;
      }
      .tooltip.bs-tooltip-right .tooltip-inner,
      #top .active-mail .tooltip-inner {
        background: #1e293b !important;
        color: #e5edf6 !important;
      }
      ${hideSelectors.join(',\n')} {
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        min-height: 0 !important;
        max-height: 0 !important;
      }
      ${removeSelectors.join(',\n')} {
        display: none !important;
      }`
    );

    const hide = (root = document) => {
      Utils.hideSelectors(hideSelectors, root);
      Utils.removeSelectors(removeSelectors, root);

      const candidates = [];
      if (root instanceof Element) {
        candidates.push(root);
      }
      for (const selector of floatingPromoSelectors) {
        candidates.push(...root.querySelectorAll(selector));
      }
      candidates.push(...document.body.querySelectorAll('div, section, aside, a, button'));
      for (const node of candidates) {
        if (shouldRemoveFloatingPromo(node)) {
          node.style.setProperty('display', 'none', 'important');
        }
      }
    };

    Utils.onReady(() => {
      hide();

      Utils.observeAddedNodes((node) => {
        if (node.matches?.([...hideSelectors, ...removeSelectors].join(','))) {
          hide(node.parentElement || document);
          return;
        }

        hide(node);
      });
    });
  },
},
{
  name: 'linux.do-lightweight-enhancements',
  match() {
    return location.hostname === 'linux.do';
  },
  run() {
    Utils.addStyle(
      'fusion-toolbox-linuxdo-hide-user-avatars',
      `img.avatar,
      img[src*="/user_avatar/"],
      img[src*="/letter_avatar/"] {
        display: none !important;
      }

      #global-notice-alert-global-notice:has(a[href="/guidelines"]),
      .welcome-banner__title {
        display: none !important;
      }

      .d-header #site-logo,
      .d-header img.logo-big,
      .d-header img.logo-small,
      .d-header img.logo-mobile {
        display: none !important;
      }

      .d-header .title > a::after,
      .d-header .title a[href="/"]::after {
        content: 'LINUX DO';
        color: var(--primary) !important;
        font-size: 1.15rem;
        font-weight: 700;
        letter-spacing: 0;
        white-space: nowrap;
      }`
    );

    const blockedTopicTitlePattern = /鹈鹕|女装/;
    const siteLogoSelector = [
      '.d-header #site-logo',
      '.d-header img.logo-big',
      '.d-header img.logo-small',
      '.d-header img.logo-mobile',
    ].join(',');
    const topicContainerSelector = [
      'tr.topic-list-item',
      '.latest-topic-list-item',
      '.search-result-topic',
      '.fps-result',
      '.topic-list-item',
    ].join(',');
    const topicTitleSelector = [
      'a.title',
      '.link-top-line a[href*="/t/"]',
      '.main-link a[href*="/t/"]',
      '.topic-title a[href*="/t/"]',
    ].join(',');

    const normalizeText = (value) => value.replace(/\s+/g, ' ').trim();

    const hideElement = (element) => {
      element.style.setProperty('display', 'none', 'important');
      element.style.setProperty('visibility', 'hidden', 'important');
      element.style.setProperty('opacity', '0', 'important');
      element.style.setProperty('pointer-events', 'none', 'important');
      element.style.setProperty('min-height', '0', 'important');
      element.style.setProperty('max-height', '0', 'important');
    };

    const isExternalHttpUrl = (url) => {
      return /^https?:$/.test(url.protocol) && url.hostname !== location.hostname;
    };

    const openExternalLinkDirectly = (event) => {
      const link = event.target.closest?.('a[href]');

      if (!link || event.defaultPrevented || event.button !== 0 || link.hasAttribute('download')) {
        return;
      }

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) {
        return;
      }

      let url;
      try {
        url = new URL(href, location.href);
      } catch (error) {
        return;
      }

      if (!isExternalHttpUrl(url)) {
        return;
      }

      event.preventDefault();
      event.stopImmediatePropagation();

      if (event.metaKey || event.ctrlKey || event.shiftKey || link.target === '_blank') {
        window.open(url.href, '_blank', 'noopener,noreferrer');
        return;
      }

      window.location.href = url.href;
    };

    const hideBlockedTopics = (root = document) => {
      const containers = [];

      if (root instanceof Element && root.matches(topicContainerSelector)) {
        containers.push(root);
      }

      containers.push(...root.querySelectorAll(topicContainerSelector));

      for (const container of containers) {
        const title = container.querySelector(topicTitleSelector);

        if (title && blockedTopicTitlePattern.test(normalizeText(title.textContent || ''))) {
          hideElement(container);
        }
      }
    };

    const removeSiteLogo = (root = document) => {
      const logos = [];

      if (root.matches?.(siteLogoSelector)) {
        logos.push(root);
      }

      logos.push(...(root.querySelectorAll?.(siteLogoSelector) || []));

      for (const logo of logos) {
        logo.remove();
      }
    };

    Utils.onReady(() => {
      document.addEventListener('click', openExternalLinkDirectly, true);
      removeSiteLogo();
      hideBlockedTopics();

      Utils.observeAddedNodes((node) => {
        removeSiteLogo(node);
        hideBlockedTopics(node);
      });
    });
  },
},
{
  name: 'mail.chatgpt.org.uk-hide-ads',
  match() {
    return location.hostname === 'mail.chatgpt.org.uk';
  },
  run() {
    const styleId = 'fusion-toolbox-mail-chatgpt-org-uk-hide-ads';
    const adSelectors = [
      'ins.adsbygoogle',
      'iframe[id^="google_ads_iframe"]',
      'iframe[src*="googlesyndication"]',
      'iframe[src*="doubleclick"]',
      '[id^="google_ads_iframe"]',
      '[class*="adsbygoogle"]',
      '[data-ad-client]',
      '[data-ad-slot]',
      '.affiliate-banner',
      'script[src*="pagead2.googlesyndication.com"]',
      'script[src*="googlesyndication.com"]',
      'script[src*="doubleclick.net"]',
    ];

    const selectorText = adSelectors.join(',\n');

    const disableAdsQueue = () => {
      const sink = {
        push() {
          return 0;
        },
      };

      try {
        window.adsbygoogle = sink;
      } catch (error) {
        // Ignore pages that make the property non-writable.
      }
    };

    const hideElement = (node) => {
      node.style.setProperty('display', 'none', 'important');
      node.style.setProperty('visibility', 'hidden', 'important');
      node.style.setProperty('opacity', '0', 'important');
      node.style.setProperty('pointer-events', 'none', 'important');
      node.style.setProperty('min-height', '0', 'important');
      node.style.setProperty('max-height', '0', 'important');
    };

    const hide = (root = document) => {
      const scope = root instanceof Document ? root : root.ownerDocument || document;

      for (const node of scope.querySelectorAll(selectorText)) {
        hideElement(node);
      }
    };

    disableAdsQueue();
    Utils.addStyle(
      styleId,
      `${selectorText} {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        min-height: 0 !important;
        max-height: 0 !important;
      }`
    );

    Utils.onReady(() => {
      disableAdsQueue();
      hide();

      Utils.observeAddedNodes((node) => {
        disableAdsQueue();

        if (node.matches?.(selectorText)) {
          hideElement(node);
          return;
        }

        hide(node);
      });
    });
  },
},
{
  name: 'meiguodizhi.com-hide-right-ad-iframe',
  match() {
    return location.hostname === 'www.meiguodizhi.com';
  },
  run() {
    const styleId = 'fusion-toolbox-meiguodizhi-theme-and-hide-right-ad-iframe';

    Utils.addStyle(
      styleId,
      `:root {
        color-scheme: dark;
      }
      body,
      .content,
      .detail,
      .indexpage,
      .item,
      .container,
      .container-fluid,
      .panel,
      .panel-body,
      .panel-default,
      .panel-primary,
      .panel-info,
      .well,
      .breadcrumb,
      .list-group-item,
      .table,
      .table-responsive,
      .table-striped > tbody > tr:nth-of-type(odd),
      .table-striped > tbody > tr:nth-of-type(even),
      .table-hover > tbody > tr:hover,
      .form-control,
      .input-group-addon,
      .navbar,
      .navbar-default,
      .dropdown-menu,
      .modal-content,
      .pagination > li > a,
      .pagination > li > span,
      .jumbotron,
      footer {
        background: #111827 !important;
        color: #e5e7eb !important;
        border-color: #374151 !important;
      }
      html,
      body {
        background: #0b1220 !important;
        color: #e5e7eb !important;
      }
      .content {
        background: #111827 !important;
        border: 1px solid #334155 !important;
        box-shadow: none !important;
      }
      .navbar.navbar-default,
      #nav-top-1,
      #nav-top-1 .i-m-n,
      #nav-top-1 .item,
      .navbar-header.sign-2,
      .visible-xs.sign {
        background: #111827 !important;
        border-color: #334155 !important;
        background-image: none !important;
        box-shadow: none !important;
      }
      #nav-top-1 .item {
        border-bottom: 1px solid #243041 !important;
      }
      #nav-top-1 .item a,
      .navbar-header.sign-2 a,
      .visible-xs.sign a {
        color: #e5e7eb !important;
      }
      .navbar-default .navbar-toggle {
        border-color: #475569 !important;
        background: #0f172a !important;
      }
      .navbar-default .navbar-toggle .icon-bar {
        background-color: #e5e7eb !important;
      }
      .detail,
      .indexpage,
      .item,
      .item .right,
      .row.item,
      .row.detail {
        background: transparent !important;
        color: #e5e7eb !important;
        border-color: #334155 !important;
      }
      .c-te,
      .c-te tr,
      .c-te td,
      .table.c-te,
      .table.c-te > tbody > tr > td,
      .table.c-te > tbody > tr > th {
        background: transparent !important;
        color: #e5e7eb !important;
        border-color: #334155 !important;
      }
      .boder-none,
      input.boder-none {
        background: transparent !important;
        color: #e5e7eb !important;
        border: none !important;
        box-shadow: none !important;
      }
      #city {
        background: #0f172a !important;
        color: #e5e7eb !important;
        border: 1px solid #475569 !important;
      }
      h1, h2, h3, h4, h5, h6,
      p, span, div, li, dt, dd, td, th, label, strong, small,
      a:not(.btn) {
        color: #e5e7eb !important;
      }
      a,
      .breadcrumb > li + li:before,
      .list-group-item a,
      .panel-title,
      .nav > li > a,
      .navbar-brand {
        color: #7dd3fc !important;
      }
      .panel-heading,
      .navbar,
      .navbar-default,
      .btn-success,
      .btn-primary,
      .label,
      .badge,
      [class*="header"] {
        background: #1f6feb !important;
        color: #f8fafc !important;
        border-color: #2563eb !important;
      }
      p.title,
      .title {
        background: #172033 !important;
        color: #e5e7eb !important;
        border-left: 3px solid #38bdf8 !important;
        border-bottom: 1px solid #334155 !important;
      }
      p.title b,
      .title b {
        color: #f8fafc !important;
      }
      .btn,
      button,
      input,
      select,
      textarea {
        background: #0f172a !important;
        color: #e5e7eb !important;
        border-color: #475569 !important;
      }
      input::placeholder,
      textarea::placeholder {
        color: #94a3b8 !important;
      }
      hr,
      .table > thead > tr > th,
      .table > tbody > tr > td,
      .table > tbody > tr > th,
      .list-group-item,
      .breadcrumb,
      .panel,
      .panel-heading,
      .panel-footer {
        border-color: #334155 !important;
      }
      .row,
      .col-md-12,
      .col-sm-12,
      .col-xs-12,
      .page-header,
      .page-header h1,
      .page-header h2,
      .page-header h3,
      .country-list,
      .country-list a,
      .links,
      .links a,
      #all-c,
      #all-c ul,
      #all-c li,
      .tag,
      .tags,
      .friend-link,
      .friend-links,
      .link-list,
      .city-list,
      .area-list,
      .bottom-links,
      .bottom-nav,
      .site-links,
      .site-map,
      .address-links,
      .panel:last-of-type,
      .panel-body:last-of-type,
      .container > .row:last-of-type,
      .container-fluid > .row:last-of-type,
      [class*="country"],
      [class*="footer-links"],
      [class*="all-country"],
      [class*="all-country"] a,
      [class*="area-list"],
      [class*="area-list"] a {
        background: #111827 !important;
        color: #cbd5e1 !important;
        border-color: #334155 !important;
      }
      #all-c {
        background: #111827 !important;
        border-top: 1px solid #334155 !important;
      }
      #all-c .all-c-t,
      #all-c p,
      #all-c a {
        color: #e5e7eb !important;
      }
      #all-c .all-c-t {
        background: #111827 !important;
        color: #e5e7eb !important;
        border-bottom: 1px solid #334155 !important;
      }
      #all-c a:hover {
        color: #7dd3fc !important;
      }
      h2.text-center,
      h3.text-center,
      h4.text-center,
      .text-center {
        color: #e5e7eb !important;
      }
      #all-c + * {
        display: none !important;
      }
      footer,
      .footer,
      #footer,
      .copyright,
      [class*="copyright"],
      [class*="beian"],
      [class*="备案"] {
        display: none !important;
      }
      iframe[style*="position: fixed"][style*="z-index: 2147483647"][style*="max-width: 420px"][style*="height: 190px"] {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }`
    );

    function isTargetAdFrame(node) {
      if (!(node instanceof HTMLIFrameElement)) {
        return false;
      }

      const style = node.style;
      const rect = node.getBoundingClientRect();

      return (
        style.position === 'fixed' &&
        style.background === 'transparent' &&
        style.maxWidth === '420px' &&
        style.height === '190px' &&
        style.width === '100%' &&
        style.zIndex === '2147483647' &&
        rect.top <= 30 &&
        rect.right >= window.innerWidth - 5 &&
        rect.height >= 150 &&
        rect.width >= 300
      );
    }

    function hideFrame(node) {
      node.style.setProperty('display', 'none', 'important');
      node.style.setProperty('visibility', 'hidden', 'important');
      node.style.setProperty('opacity', '0', 'important');
      node.style.setProperty('pointer-events', 'none', 'important');
    }

    function hideFrames(root = document) {
      const scope = root instanceof HTMLElement ? root : document;
      const nodes =
        scope === document
          ? document.querySelectorAll('iframe')
          : scope.querySelectorAll('iframe');

      for (const node of nodes) {
        if (!isTargetAdFrame(node)) {
          continue;
        }
        hideFrame(node);
      }

      if (scope instanceof HTMLIFrameElement && isTargetAdFrame(scope)) {
        hideFrame(scope);
      }
    }

    Utils.onReady(() => {
      hideFrames();

      Utils.observeAddedNodes((node) => {
        hideFrames(node);
      });

      const observer = new MutationObserver(() => {
        hideFrames();
      });

      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style'],
      });

      Utils.removeSelectors([
        '#all-c + *',
        'footer',
        '.footer',
        '#footer',
        '.copyright',
        '[class*="copyright"]',
        '[class*="beian"]',
        '.container > .row:last-of-type + .row',
        '.container-fluid > .row:last-of-type + .row',
      ]);
    });
  },
},
{
  name: 'nodeseek.com-hide-homepage-post-avatars',
  match() {
    return location.hostname === 'www.nodeseek.com';
  },
  run() {
    Utils.addStyle(
      'fusion-toolbox-nodeseek-hide-homepage-post-avatars',
      `body {
        background-color: var(--bg-main-color) !important;
        background-image: none !important;
      }

      .post-list-item > a:has(> img.avatar-normal) {
        display: none !important;
      }

      .post-list-item > .post-list-content {
        margin-left: 0 !important;
      }

      .user-head > a:has(> img.avatar-normal) {
        display: none !important;
      }

      .nsk-panel > h4:has(+ .nsk-new-member-board),
      .nsk-new-member-board {
        display: none !important;
      }`
    );
  },
},
{
  name: 'tampermonkey.net-hide-scripts-page-ads',
  match() {
    return (
      location.hostname === 'www.tampermonkey.net' &&
      location.pathname === '/scripts.php'
    );
  },
  run() {
    const adSelectors = [
      '.row:has(> .col-12 > .searcad.incontent)',
      '.searcad',
      'ins.adsbygoogle',
      'iframe[id^="aswift_"]',
      'iframe[id^="google_ads_iframe_"]',
      'iframe[src*="googleads.g.doubleclick.net"]',
      '[id^="aswift_"][id$="_host"]',
    ];
    const adSelector = adSelectors.join(',');

    Utils.addStyle(
      'fusion-toolbox-tampermonkey-hide-scripts-page-ads',
      `.row:has(> .col-12 > .searcad.incontent),
      .searcad,
      ins.adsbygoogle,
      iframe[id^="aswift_"],
      iframe[id^="google_ads_iframe_"],
      iframe[src*="googleads.g.doubleclick.net"],
      [id^="aswift_"][id$="_host"] {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        width: 0 !important;
        height: 0 !important;
        min-height: 0 !important;
        max-height: 0 !important;
      }

      body.scripts {
        padding-bottom: 0 !important;
      }`
    );

    const removeAds = (root = document) => {
      if (root.matches?.(adSelector)) {
        root.remove();
      } else {
        for (const element of root.querySelectorAll?.(adSelector) || []) {
          element.remove();
        }
      }

      document.body?.style.setProperty('padding-bottom', '0', 'important');
    };

    Utils.onReady(() => {
      removeAds();
      Utils.observeAddedNodes(removeAds);
    });
  },
},
{
  name: 'tempmail.plus-hide-side-ads',
  match() {
    return location.hostname === 'tempmail.plus';
  },
  run() {
    const styleId = 'fusion-toolbox-tempmail-plus-hide-ads';
    const hideSelectors = [
      '#email > .title',
      'header .d-flex.flex-row.align-items-center > .d-none.d-md-block',
      'header .link',
      '#email .row > .col p.text-left.text-white',
      '#ads-del2',
      '#ads-del4',
      '#ads-del5',
      '.ad-banners',
      '.ad-banners a',
      '.main [id*="ads-del"]',
      '[id^="ads-del"]',
      '[id*="ads-del"]',
      '[class*="ad-banner"]',
      '[class*="ads-banner"]',
      'iframe[src*="googlesyndication"]',
      'iframe[src*="doubleclick"]',
      'iframe[id*="google_ads"]',
    ];
    const removeSelectors = [
      '.info.mb-50.mb-xl-70',
    ];

    Utils.addStyle(
      styleId,
      `${hideSelectors.join(',\n')} {
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      ${removeSelectors.join(',\n')} {
        display: none !important;
      }`
    );

    const hide = (root = document) => {
      Utils.hideSelectors(hideSelectors, root);
      Utils.removeSelectors(removeSelectors, root);
    };

    Utils.onReady(() => {
      hide();

      Utils.observeAddedNodes((node) => {
        if (node.matches?.([...hideSelectors, ...removeSelectors].join(','))) {
          hide(node.parentElement || document);
          return;
        }

        hide(node);
      });
    });
  },
},
{
  name: 'toolhelper.cn-hide-jsonformat-bottom-ad',
  match() {
    return (
      location.hostname === 'www.toolhelper.cn' &&
      location.pathname === '/JSON/JSONFormat'
    );
  },
  run() {
    const styleId = 'fusion-toolbox-toolhelper-hide-jsonformat-bottom-ad';
    const removeSelectors = [
      '#divAd',
      '#divAd script',
      '#divAd ins.adsbygoogle',
      'script[src*="pagead2.googlesyndication.com"]',
      '[data-ad-client]',
      '[data-ad-slot]',
    ];

    Utils.addStyle(
      styleId,
      `${removeSelectors.join(',\n')} {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        min-height: 0 !important;
        max-height: 0 !important;
      }`
    );

    const hide = (root = document) => {
      Utils.removeSelectors(removeSelectors, root);
    };

    Utils.onReady(() => {
      hide();

      Utils.observeAddedNodes((node) => {
        if (node.matches?.(removeSelectors.join(','))) {
          hide(node.parentElement || document);
          return;
        }

        hide(node);
      });
    });
  },
},
{
  name: 'v2ex.com-cleanup',
  match() {
    return location.hostname === 'v2ex.com' || location.hostname === 'www.v2ex.com';
  },
  run() {
    const avatarSelectors = [
      'img.avatar',
      'img[data-uid]',
      'img[src^="https://cdn.v2ex.com/avatar/"]',
      'img[src^="https://cdn.v2ex.com/gravatar/"]',
    ];
    const avatarSelector = avatarSelectors.join(',');
    const styleId = 'fusion-toolbox-v2ex-hide-sidebar-promoted-ads';
    const sidebarAdSelectors = [
      '#Rightbar .box:has(a[href*="statistics.wlai.vip"])',
      '#Rightbar .box:has(a[href*="wlai.vip"])',
      '#Rightbar .box:has(a[href*="/ads/"])',
      '#Rightbar .box:has(a[href*="utm_source=v2ex"])',
      '#Rightbar .box:has(img[src*="ads"])',
      '#Rightbar .box:has(img[src*="ad"])',
    ];
    const promotedTextPattern = /Promoted by|^\s*PRO\s*$/i;

    const collapseAvatarOnlyCell = (cell, avatar) => {
      const link = cell?.firstElementChild;

      if (
        !cell ||
        (cell.textContent || '').trim() ||
        cell.children.length !== 1 ||
        !link?.matches('a[href^="/member/"]') ||
        link.children.length !== 1 ||
        link.firstElementChild !== avatar
      ) {
        return false;
      }

      link.remove();
      cell.removeAttribute('width');
      cell.style.setProperty('width', '0', 'important');
      cell.style.setProperty('min-width', '0', 'important');
      cell.style.setProperty('max-width', '0', 'important');
      cell.style.setProperty('padding', '0', 'important');
      return true;
    };

    const removeAvatars = (root = document) => {
      const avatars = [];

      if (root.matches?.(avatarSelector)) {
        avatars.push(root);
      }

      avatars.push(...(root.querySelectorAll?.(avatarSelector) || []));

      for (const avatar of avatars) {
        const cell = avatar.closest('td');

        if (collapseAvatarOnlyCell(cell, avatar)) {
          continue;
        }

        const link = avatar.parentElement;

        if (
          link?.matches('a[href^="/member/"]') &&
          link.children.length === 1 &&
          link.firstElementChild === avatar
        ) {
          link.remove();
          continue;
        }

        avatar.remove();
      }
    };

    const hideElement = (element) => {
      element.style.setProperty('display', 'none', 'important');
      element.style.setProperty('visibility', 'hidden', 'important');
      element.style.setProperty('opacity', '0', 'important');
      element.style.setProperty('pointer-events', 'none', 'important');
      element.style.setProperty('min-height', '0', 'important');
      element.style.setProperty('max-height', '0', 'important');
    };

    const findSidebarBox = (element) => {
      return element.closest?.('#Rightbar .box') || null;
    };

    const hidePromotedBoxes = (root = document) => {
      const scope = root instanceof Document ? root : root.ownerDocument || document;

      for (const box of scope.querySelectorAll(sidebarAdSelectors.join(','))) {
        hideElement(box);
      }

      const rightbar = document.querySelector('#Rightbar');
      if (!rightbar) {
        return;
      }

      const walker = document.createTreeWalker(rightbar, NodeFilter.SHOW_TEXT);
      let textNode = walker.nextNode();

      while (textNode) {
        const text = (textNode.nodeValue || '').trim();
        const parent = textNode.parentElement;

        if (parent && promotedTextPattern.test(text)) {
          const box = findSidebarBox(parent);

          if (box) {
            hideElement(box);
          }
        }

        textNode = walker.nextNode();
      }
    };

    Utils.addStyle(
      styleId,
      `${sidebarAdSelectors.join(',\n')} {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        min-height: 0 !important;
        max-height: 0 !important;
      }`
    );

    removeAvatars();
    Utils.observeAddedNodes(removeAvatars);

    Utils.onReady(() => {
      hidePromotedBoxes();

      Utils.observeAddedNodes((node) => {
        if (node.matches?.(sidebarAdSelectors.join(','))) {
          hideElement(node);
          return;
        }

        hidePromotedBoxes(node);
      });
    });
  },
},
{
  name: 'wx.mail.qq.com-dark-theme',
  match() {
    return location.hostname === 'wx.mail.qq.com';
  },
  run() {
    Utils.addStyle(
      'fusion-toolbox-qqmail-dark-theme',
      `:root {
        color-scheme: dark;
        --fusion-qqmail-bg: #0f1318;
        --fusion-qqmail-panel: #151a20;
        --fusion-qqmail-panel-raised: #1b2129;
        --fusion-qqmail-hover: #222a34;
        --fusion-qqmail-active: #25384d;
        --fusion-qqmail-border: #2c3540;
        --fusion-qqmail-text: #e7edf3;
        --fusion-qqmail-muted: #9ba8b6;
        --fusion-qqmail-accent: #6aafff;
      }

      html,
      body,
      .xmail-page-root,
      .frame-theme-layer-base,
      .frame-theme-layer-overlay,
      .frame-theme-layer-festive,
      .frame-theme-bg-body,
      .frame-theme-bg-route-content,
      .frame-theme-bg-right,
      .frame-body,
      .frame-route-wrap,
      .frame-route-content,
      .mail-list-page,
      .mail-list-body,
      .mail-list-page-items,
      .mail-list-reader-wrap,
      .mail-list-page-reader,
      .mail-reader-body,
      .reader-body-children,
      .mail-list-page-reader-tips {
        background: var(--fusion-qqmail-bg) !important;
        color: var(--fusion-qqmail-text) !important;
      }

      .frame-theme-bg-header,
      .frame-header,
      .frame-theme-bg-sidebar,
      .frame-sidebar,
      .sidebar-header,
      .mail-list-page-toolbar,
      [class*='compose'][class*='header'],
      [class*='reader'][class*='header'] {
        background: var(--fusion-qqmail-panel) !important;
        color: var(--fusion-qqmail-text) !important;
        border-color: var(--fusion-qqmail-border) !important;
        box-shadow: none !important;
      }

      .mail-list-page-toolbar,
      .mail-list-page-items,
      .mail-list-reader-wrap,
      .mail-list-page-reader,
      .mail-list-page-splitter,
      .mail-list-page-group-title,
      .mail-list-page-item,
      .sidebar-menus,
      [class*='compose'][class*='body'],
      [class*='compose'][class*='content'],
      [class*='reader'][class*='toolbar'] {
        border-color: var(--fusion-qqmail-border) !important;
      }

      .mail-list-page-item {
        background: var(--fusion-qqmail-panel) !important;
        color: var(--fusion-qqmail-text) !important;
      }

      .mail-list-page-item:hover,
      .mail-list-page-item[class*='active'],
      .mail-list-page-item[class*='selected'],
      .frame-sidebar-menu:hover,
      .xmail-ui-menu-item:hover,
      [class*='dropdown'] [class*='item']:hover {
        background: var(--fusion-qqmail-hover) !important;
      }

      .sidebar-menu-active,
      .frame-sidebar-menu[class*='active'] {
        background: var(--fusion-qqmail-active) !important;
        color: #f5f9ff !important;
      }

      .mail-unread,
      .mail-unread .mail-sender,
      .mail-unread .mail-subject,
      .mail-unread .mail-time {
        color: #f5f9ff !important;
        font-weight: 600;
      }

      .mail-sender,
      .mail-subject,
      .mail-text,
      .mail-time,
      .mail-detail-subject,
      .mail-subject-text,
      .mail-detail-basic,
      .mail-detail-content,
      .cmp-account-nick,
      .cmp-account-email,
      .cmp-account-inner,
      .time-text,
      .sidebar-menu-text,
      .sidebar-feature-title,
      .toolbar-title,
      .toolbar-folder-name,
      .tips-title,
      .xmail-cmp-account,
      .xmail-ui-hyperlink,
      label,
      legend {
        color: var(--fusion-qqmail-text) !important;
      }

      .mail-digest,
      .title-total,
      .mail-list-page-toolbar-mail-total,
      .basic-item-name,
      .sub-mail-digest,
      .quick-reply-text,
      .user-email,
      [class*='placeholder'],
      [class*='secondary'],
      [class*='description'] {
        color: var(--fusion-qqmail-muted) !important;
      }

      .mail-detail-alert-bar {
        background: var(--fusion-qqmail-panel-raised) !important;
        color: var(--fusion-qqmail-text) !important;
        border-color: var(--fusion-qqmail-border) !important;
      }

      .mail-detail-attaches .attaches-total,
      .mail-detail-attach-card .attach-name-wrap,
      .mail-detail-attach-card .name-wrap,
      .mail-detail-attach-card .attach-name,
      .mail-detail-attach-card .attach-suffix {
        color: var(--fusion-qqmail-text) !important;
      }

      .mail-detail-attach-card .attach-size,
      .mail-detail-attach-card .attach-size-num {
        color: var(--fusion-qqmail-muted) !important;
      }

      .mail-detail-attach-card {
        background: var(--fusion-qqmail-panel) !important;
        border-color: var(--fusion-qqmail-border) !important;
      }

      .mail-detail-attach-card:hover {
        background: var(--fusion-qqmail-hover) !important;
      }

      .mail-detail-subject .session-count,
      .mail-session-count,
      .gg-unread-count {
        color: var(--fusion-qqmail-muted) !important;
        background: var(--fusion-qqmail-panel-raised) !important;
      }

      .mail-detail-alert-bar .alert-text {
        color: var(--fusion-qqmail-text) !important;
      }

      .mail-list-page-items-notice-bar,
      .mail-list-page-items-notice-bar .notice-bar-body {
        background: var(--fusion-qqmail-panel-raised) !important;
        color: var(--fusion-qqmail-text) !important;
        border-color: var(--fusion-qqmail-border) !important;
      }

      .mail-list-page-items-notice-bar .xmail-ui-hyperlink,
      .mail-list-page-items-notice-bar .text-margin-link {
        color: var(--fusion-qqmail-accent) !important;
      }

      .qmbox {
        color: var(--fusion-qqmail-text) !important;
      }

      .qmbox [style*='color: black' i],
      .qmbox [style*='color:black' i],
      .qmbox [style*='color: #000' i],
      .qmbox [style*='color:#000' i],
      .qmbox [color='black' i],
      .qmbox [color='#000'],
      .qmbox [color='#000000'] {
        color: var(--fusion-qqmail-text) !important;
      }

      .qmbox > div[style*='font-family: -apple-system, system-ui'][style*='color: rgb(0, 0, 0)'] {
        color: var(--fusion-qqmail-text) !important;
      }

      a,
      .xmail-ui-hyperlink[class*='blue'] {
        color: var(--fusion-qqmail-accent) !important;
      }

      .mail-lazy-search-wrap,
      input,
      textarea,
      select,
      [contenteditable='true'],
      .xmail-ui-input,
      .xmail-ui-textarea {
        background: var(--fusion-qqmail-panel-raised) !important;
        color: var(--fusion-qqmail-text) !important;
        border-color: var(--fusion-qqmail-border) !important;
        box-shadow: none !important;
      }

      input::placeholder,
      textarea::placeholder {
        color: var(--fusion-qqmail-muted) !important;
      }

      .xmail-ui-btn,
      button {
        color: var(--fusion-qqmail-text) !important;
        border-color: var(--fusion-qqmail-border) !important;
        box-shadow: none !important;
      }

      .xmail-ui-btn:not([class*='primary']):not([class*='theme']),
      button:not([class*='primary']):not([class*='theme']) {
        background: var(--fusion-qqmail-panel-raised) !important;
      }

      .xmail-ui-btn:hover,
      button:hover {
        background-color: var(--fusion-qqmail-hover) !important;
      }

      html body.page-color-theme .xmail-page-root .frame-sidebar .frame-sidebar-compose-btn {
        background-color: #2878d8 !important;
        background-image: none !important;
        color: #ffffff !important;
        border-color: #3989e8 !important;
        box-shadow: inset 0 0 0 100vmax #2878d8 !important;
        isolation: isolate;
        overflow: hidden;
      }

      html body.page-color-theme .xmail-page-root .frame-sidebar .frame-sidebar-compose-btn:hover,
      html body.page-color-theme .xmail-page-root .frame-sidebar .frame-sidebar-compose-btn:focus,
      html body.page-color-theme .xmail-page-root .frame-sidebar .frame-sidebar-compose-btn:focus-visible {
        background-color: #3388e8 !important;
        box-shadow: inset 0 0 0 100vmax #3388e8 !important;
      }

      html body.page-color-theme .xmail-page-root .frame-sidebar .frame-sidebar-compose-btn:active,
      html body.page-color-theme .xmail-page-root .frame-sidebar .frame-sidebar-compose-btn[class*='active'] {
        background-color: #226bc2 !important;
        box-shadow: inset 0 0 0 100vmax #226bc2 !important;
      }

      .frame-sidebar-compose-btn::before,
      .frame-sidebar-compose-btn::after {
        background: transparent !important;
        background-image: none !important;
      }

      .frame-sidebar-compose-btn .compose-btn-text,
      .frame-sidebar-compose-btn .xmail-ui-icon,
      .frame-sidebar-compose-btn svg {
        color: #ffffff !important;
      }

      .frame-sidebar-menu[data-sidebar-dir-id='1003'],
      .frame-sidebar-menu[data-sidebar-dir-id='1004'],
      .frame-sidebar-menu[data-sidebar-dir-id='1006'],
      .frame-sidebar-menu[data-sidebar-dir-id='1007'] {
        display: none !important;
      }

      .xmail-ui-icon,
      .xmail-ui-checkbox,
      .ui-checkbox-icon-uncheck,
      .ui-checkbox-uncheck-icon {
        color: var(--fusion-qqmail-text) !important;
        border-color: #667585 !important;
      }

      .xmail-ui-dialog,
      .xmail-ui-modal,
      .xmail-ui-popover,
      .xmail-ui-menu,
      [role='dialog'],
      [role='menu'],
      [class*='dialog'][class*='content'],
      [class*='modal'][class*='content'],
      [class*='popover'][class*='content'],
      [class*='dropdown'][class*='menu'] {
        background: var(--fusion-qqmail-panel-raised) !important;
        color: var(--fusion-qqmail-text) !important;
        border-color: var(--fusion-qqmail-border) !important;
        box-shadow: 0 12px 32px rgb(0 0 0 / 45%) !important;
      }

      html body.page-color-theme .xmail-ui-dialog .ui-dialog-mask {
        background: rgb(0 0 0 / 68%) !important;
      }

      html body.page-color-theme .xmail-ui-dialog .ui-dialog-body,
      html body.page-color-theme .xmail-ui-dialog .ui-dialog-header,
      html body.page-color-theme .xmail-ui-dialog .ui-dialog-title,
      html body.page-color-theme .xmail-ui-dialog .ui-dialog-content,
      html body.page-color-theme .xmail-ui-dialog .ui-dialog-footer {
        background: var(--fusion-qqmail-panel-raised) !important;
        color: var(--fusion-qqmail-text) !important;
        border-color: var(--fusion-qqmail-border) !important;
      }

      html body.page-color-theme .xmail-ui-dialog .ui-dialog-body {
        box-shadow: 0 18px 48px rgb(0 0 0 / 55%) !important;
      }

      html body.page-color-theme .xmail-ui-dialog .ui-dialog-title-text {
        color: var(--fusion-qqmail-text) !important;
      }

      html body.page-color-theme .xmail-ui-dialog .ui-dialog-subtitle {
        color: var(--fusion-qqmail-muted) !important;
      }

      [class*='compose'][class*='page'],
      [class*='compose'][class*='wrap'],
      [class*='compose'][class*='body'],
      [class*='compose'][class*='content'] {
        background: var(--fusion-qqmail-bg) !important;
        color: var(--fusion-qqmail-text) !important;
      }

      .mail-compose-page .mail-compose-receivers,
      .mail-compose-page .mail-compose-subject,
      .mail-compose-page .toolbar-border-bottom-cover {
        background: var(--fusion-qqmail-bg) !important;
      }

      .mail-compose-page .mail-compose-editor-format-bar,
      .mail-compose-page .xmail-ui-split-btn {
        background: var(--fusion-qqmail-panel-raised) !important;
        border-color: var(--fusion-qqmail-border) !important;
      }

      .mail-compose-page .receiver-editor-wrap,
      .mail-compose-page .mail-compose-subject,
      .mail-compose-page .ui-split-btn-right {
        border-color: var(--fusion-qqmail-border) !important;
      }

      .mail-compose-page .mail-compose-field-label,
      .mail-compose-page .xmail-ui-split-btn,
      .mail-compose-page .ui-split-btn-left,
      .mail-compose-page .ui-split-btn-right,
      .mail-compose-page .ui-split-btn-text,
      .mail-compose-page .sender-label,
      .mail-compose-page .cmp-sender-name,
      .mail-compose-page .cmp-account-items,
      .mail-compose-page .cmp-account-group-name,
      .mail-compose-page .cmp-group-name,
      .mail-compose-page .cmp-account-item {
        color: var(--fusion-qqmail-text) !important;
      }

      .mail-compose-page xm-signature .businessCard_name {
        color: var(--fusion-qqmail-text) !important;
      }

      .mail-compose-page xm-signature .businessCard_mail,
      .mail-compose-page .xmail-ui-btn.ui-btn-disabled {
        color: var(--fusion-qqmail-muted) !important;
      }

      .mail-compose-page .xmail-ui-btn.ui-btn-disabled {
        background: var(--fusion-qqmail-panel) !important;
      }

      /* QQ Mail paints button states on a pseudo-element above the base background. */
      .mail-compose-page .mail-compose-header .xmail-ui-btn.ui-btn-them-blue-lighten {
        --front-bg: #2878d8 !important;
        --hover-front-bg: #3388e8 !important;
        --active-front-bg: #226bc2 !important;
        border-color: #3989e8 !important;
      }

      .mail-compose-page .mail-compose-header .ui-btn-them-blue-lighten .ui-btn-text,
      .mail-compose-page .mail-compose-header .ui-btn-them-blue-lighten .ui-btn-icon {
        color: #ffffff !important;
      }

      .mail-compose-page .xmail-ui-btn.ui-btn-disabled {
        --front-bg: var(--fusion-qqmail-panel) !important;
        --hover-front-bg: var(--fusion-qqmail-panel) !important;
        --active-front-bg: var(--fusion-qqmail-panel) !important;
      }

      .mail-compose-page .mail-compose-header .ui-btn-them-blue-lighten.ui-btn-disabled {
        --front-bg: var(--fusion-qqmail-panel) !important;
        --hover-front-bg: var(--fusion-qqmail-panel) !important;
        --active-front-bg: var(--fusion-qqmail-panel) !important;
        border-color: var(--fusion-qqmail-border) !important;
      }

      .mail-compose-page .xmail-ui-btn.ui-btn-disabled .ui-btn-text,
      .mail-compose-page .xmail-ui-btn.ui-btn-disabled .ui-btn-icon,
      .mail-compose-page .mail-compose-header .ui-btn-them-blue-lighten.ui-btn-disabled .ui-btn-text,
      .mail-compose-page .mail-compose-header .ui-btn-them-blue-lighten.ui-btn-disabled .ui-btn-icon {
        color: var(--fusion-qqmail-muted) !important;
      }

      .mail-compose-page .cmp-sender-email,
      .mail-compose-page .cmp-email-symbol,
      .mail-compose-page .cmp-email-text,
      .mail-compose-page .cmp-histories-expand {
        color: var(--fusion-qqmail-muted) !important;
      }

      .mail-compose-page .btn-divider {
        background: var(--fusion-qqmail-border) !important;
      }

      .mail-compose-page .ui-split-btn-left:hover,
      .mail-compose-page .ui-split-btn-right:hover,
      .mail-compose-page .xmail-ui-panel-item:hover {
        background: var(--fusion-qqmail-hover) !important;
      }

      .xmail-ui-float-scroll-bar,
      ::-webkit-scrollbar-corner {
        background: var(--fusion-qqmail-bg) !important;
      }

      ::-webkit-scrollbar {
        width: 10px;
        height: 10px;
      }

      ::-webkit-scrollbar-thumb {
        background: #46515e !important;
        border: 2px solid var(--fusion-qqmail-bg);
        border-radius: 6px;
      }

      ::-webkit-scrollbar-thumb:hover {
        background: #596777 !important;
      }

      *:focus-visible {
        outline: 2px solid var(--fusion-qqmail-accent) !important;
        outline-offset: 2px !important;
      }`
    );
  },
}
];

  for (const module of modules) {
    if (module.match()) {
      module.run();
    }
  }
})();

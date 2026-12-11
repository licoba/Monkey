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
}

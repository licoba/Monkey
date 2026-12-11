const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const MODULE_PATH = path.join(__dirname, '..', 'sites', 'bbs.3dmgame.com.js');
const source = fs.readFileSync(MODULE_PATH, 'utf8');

function runModule(hostname = 'bbs.3dmgame.com', page = {}) {
  const written = [];
  const styles = [];
  let addedNodeCallback = null;
  const document = {
    write: (...chunks) => written.push(chunks.join('')),
    writeln: (...chunks) => written.push(chunks.join('')),
    querySelectorAll: () => [],
    ...page,
  };
  const context = {
    document,
    location: { hostname },
    Utils: {
      addStyle(id, cssText) {
        styles.push({ id, cssText });
      },
      observeAddedNodes(callback) {
        addedNodeCallback = callback;
      },
      onReady(callback) {
        callback();
      },
    },
  };
  const module = vm.runInNewContext(`(${source})`, context, { filename: MODULE_PATH });
  assert.equal(module.match(), hostname === 'bbs.3dmgame.com');
  module.run();

  return {
    document,
    styles,
    written,
    notifyAdded(node) {
      assert.ok(addedNodeCallback, 'module must observe added nodes');
      addedNodeCallback(node);
    },
  };
}

function makeCategory() {
  return {
    style: {
      setProperty(name, value) {
        this[name] = value;
      },
    },
  };
}

function makeNode(kind, { text = '', children = [], category = null } = {}) {
  return {
    kind,
    children,
    category,
    removed: false,
    textContent: text,
    matches(selector) {
      if (selector === 'h2 a') return this.kind === 'heading';
      if (selector === '#h_nv a') return this.kind === 'nav';
      return this.kind === 'ad';
    },
    querySelectorAll(selector) {
      return this.children.filter((child) => child.matches(selector));
    },
    closest() {
      return this.category;
    },
    remove() {
      this.removed = true;
    },
  };
}

test('runs only on the bbs host covered by userscript metadata', () => {
  const header = fs.readFileSync(path.join(__dirname, '../userscript-header.txt'), 'utf8');
  for (const hostname of ['bbs.3dmgame.com', 'www.bbs.3dmgame.com', 'www.3dmgame.com', '3dmgame.com']) {
    const module = vm.runInNewContext(`(${source})`, { location: { hostname } });
    assert.equal(module.match(), hostname === 'bbs.3dmgame.com');
  }
  assert.match(header, /^\/\/ @match\s+https:\/\/bbs\.3dmgame\.com\/\*$/m);
});

test('drops ad slot writes while forwarding other document writes', () => {
  const runtime = runModule();

  runtime.document.write('<script type="text/javascript" src="https://fc.3dmgame.com/gimg/104"></script>');
  runtime.document.writeln('<div id="_matter_104_66"><a href="https://fc.3dmgame.com/cimg/1612"></a></div>');
  runtime.document.write('<div id="min_ad_con"></div>');
  runtime.document.write('<div class="wp">', 'https://fc.3dmgame.com/gimg/99');
  assert.deepEqual(runtime.written, []);

  runtime.document.write('<div class="wp">page content</div>');
  runtime.document.writeln('<span>more</span>');
  assert.deepEqual(runtime.written, [
    '<div class="wp">page content</div>',
    '<span>more</span>',
  ]);
});

test('hides ad containers with a persistent stylesheet', () => {
  const [style] = runModule().styles;

  assert.equal(style.id, 'fusion-toolbox-3dmgame-hide-ads');
  assert.match(style.cssText, /\.a_h,[\s\S]*\.a_f,[\s\S]*\.a_cn,[\s\S]*\.a_pt,[\s\S]*#min_ad_con,[\s\S]*\[id\^="_matter_"\],[\s\S]*table\.ad,[\s\S]*tr\.ad\s*\{\s*display: none !important;\s*\}/);
});

test('removes ad nodes that still reach the page and leaves content alone', () => {
  const runtime = runModule();

  const injectedAd = makeNode('ad');
  const nestedAd = makeNode('ad');
  const container = makeNode('content', { children: [nestedAd] });
  const content = makeNode('content', { children: [makeNode('content')] });

  for (const node of [injectedAd, container, content]) {
    runtime.notifyAdded(node);
  }

  assert.equal(injectedAd.removed, true);
  assert.equal(nestedAd.removed, true);
  assert.equal(container.removed, false);
  assert.equal(content.removed, false);
  assert.equal(content.children[0].removed, false);
});

test('hides the whole self-operated category block and leaves other categories alone', () => {
  const runtime = runModule();

  const selfRunCategory = makeCategory();
  const otherCategory = makeCategory();
  const selfRunHeading = makeNode('heading', {
    text: '3DM自运营 (更多分版)',
    category: selfRunCategory,
  });
  const otherHeading = makeNode('heading', {
    text: '游戏综合讨论与话题区 (更多分版)',
    category: otherCategory,
  });

  runtime.notifyAdded(selfRunHeading);
  runtime.notifyAdded(makeNode('content', { children: [selfRunHeading, otherHeading] }));

  assert.equal(selfRunCategory.style.display, 'none');
  assert.equal(otherCategory.style.display, undefined);
});

test('hides promoted navigation entries and keeps the forum links', () => {
  const runtime = runModule();

  const hidden = ['赏口饭', '游戏商城', '背景商城', '勋章'];
  const entries = [...hidden, '论坛BBS', '任务', '快捷导航'].map((text) => {
    const item = makeCategory();
    return { text, item, link: makeNode('nav', { text, category: item }) };
  });

  runtime.notifyAdded(makeNode('content', { children: entries.map((entry) => entry.link) }));

  for (const { text, item } of entries) {
    assert.equal(item.style.display, hidden.includes(text) ? 'none' : undefined, text);
  }
});

test('hides entries that were already parsed before the script ran', () => {
  const navItem = makeCategory();
  const navLink = makeNode('nav', { text: '赏口饭', category: navItem });
  const keptItem = makeCategory();
  const keptLink = makeNode('nav', { text: '论坛BBS', category: keptItem });
  const selfRunCategory = makeCategory();
  const selfRunHeading = makeNode('heading', {
    text: '3DM自运营 (更多分版)',
    category: selfRunCategory,
  });

  runModule('bbs.3dmgame.com', {
    querySelectorAll: (selector) => {
      if (selector === '#h_nv a') return [navLink, keptLink];
      if (selector === 'h2 a') return [selfRunHeading];
      return [];
    },
  });

  assert.equal(navItem.style.display, 'none');
  assert.equal(selfRunCategory.style.display, 'none');
  assert.equal(keptItem.style.display, undefined);
});

test('moves the hot games category to the top and keeps the rest in order', () => {
  const parent = {
    children: [],
    firstElementChild: null,
    insertBefore(node, reference) {
      this.insertedBefore = reference;
      this.children = [node, ...this.children.filter((child) => child !== node)];
      this.firstElementChild = this.children[0];
    },
  };
  const blocks = ['3DM自运营 (更多分版)', '站务论坛 (更多分版)', '最新资源发布与讨论区 (更多分版)', '热门游戏 (更多分版)']
    .map((text) => {
      const block = { parentElement: parent };
      block.heading = { textContent: text, closest: () => block };
      return block;
    });
  parent.children = [...blocks];
  parent.firstElementChild = blocks[0];

  runModule('bbs.3dmgame.com', {
    querySelectorAll: (selector) => (selector === '.bm_h h2 a' ? blocks.map((block) => block.heading) : []),
  });

  assert.deepEqual(parent.children.map((block) => block.heading.textContent), [
    '热门游戏 (更多分版)',
    '3DM自运营 (更多分版)',
    '站务论坛 (更多分版)',
    '最新资源发布与讨论区 (更多分版)',
  ]);
  assert.equal(parent.insertedBefore, blocks[0]);
});

test('leaves the category list alone when the hot games category is already first', () => {
  const parent = {
    children: [],
    firstElementChild: null,
    insertBefore() {
      throw new Error('must not reorder an already ordered list');
    },
  };
  const blocks = ['热门游戏 (更多分版)', '站务论坛 (更多分版)'].map((text) => {
    const block = { parentElement: parent };
    block.heading = { textContent: text, closest: () => block };
    return block;
  });
  parent.children = [...blocks];
  parent.firstElementChild = blocks[0];

  runModule('bbs.3dmgame.com', {
    querySelectorAll: (selector) => (selector === '.bm_h h2 a' ? blocks.map((block) => block.heading) : []),
  });

  assert.deepEqual(parent.children.map((block) => block.heading.textContent), [
    '热门游戏 (更多分版)',
    '站务论坛 (更多分版)',
  ]);
});

(function (R, P, C, printer) {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const { records } = R;
  const play = $('play'),
    speed = $('speed'),
    scrub = $('scrub'),
    setting = $('setting');
  const picture = $('picture'),
    modal = $('overlay'),
    segments = $('segments'),
    shelf = $('shelf');
  const tr = (en, cn) => (state.zh ? cn : en);
  const words = (id, s) => {
    $(id).textContent = s;
  };
  const span = (id, s) => {
    $(id).querySelector('span').textContent = s;
  };
  const label = (node, s) => node.setAttribute('aria-label', s);
  const shortcut = (id, s) => {
    const target = $(id);
    label(target, s);
    target.title = s;
  };
  const icon = (node, name) => node.querySelector('use').setAttribute('href', '#i-' + name);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function element(type, cls = '', s = '') {
    const el = document.createElement(type);
    el.className = cls;
    el.textContent = s;
    return el;
  }
  let state = R.decode(location.hash),
    current,
    copy,
    progress = -1,
    rate = 1,
    frame = null,
    start = 0;
  const active = () => state.index;
  const number = () => state.values[active()];
  const next = (n) => (active() + n + records.length) % records.length;
  const mark = (n) => R.pad(n + 1);
  const chartBars = () => document.querySelectorAll('.histogram button');
  function link(publicLink = false) {
    // Offline shares must never contain someone's file path or a preview query.
    const url = new URL(
      publicLink ? document.querySelector('meta[property="og:url"]').content : location.href,
    );
    url.hash = R.encode(state);
    return url.href;
  }
  function remember() {
    try {
      history.replaceState(null, '', link());
    } catch {
      // file: and sandboxed embeds may refuse URL changes. The share button still works.
    }
  }
  function reveal(node, where = 'start') {
    node.focus({ preventScroll: true });
    $(where === 'start' ? 'project' : 'notebook').scrollIntoView({
      block: 'start',
      behavior: motion.matches ? 'instant' : 'smooth',
    });
  }
  function setRange(node, n) {
    node.value = n;
    const value = (n - Number(node.min)) / (node.max - node.min);
    node.style.setProperty('--val', String(100 * value) + '%');
  }
  function pictureFrame(canvas, i, m, t, mode) {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(canvas.width / 1000, 0, 0, canvas.height / 660, 0, 0);
    P.render(ctx, i, m, t, mode, state.zh);
    ctx.restore();
  }
  function controlNames() {
    const playing = frame !== null,
      restart = progress === 1;
    const name = playing ? tr('Pause', '暂停') : restart ? tr('Replay', '重播') : tr('Play', '播放');
    icon(play, playing ? 'pause' : restart ? 'again' : 'play');
    span('play', name);
    label(play, name);
    speed.textContent = rate + '×';
    shortcut('speed', tr('Playback speed ', '播放速度 ') + rate + '×');
  }
  function render() {
    pictureFrame(picture, active(), current, progress, 'stage');
    const t = Math.max(0, progress);
    const end = current.display || current.seconds.toFixed(2);
    const clock =
      t === 1
        ? end
        : active() === 0
          ? (Math.floor(t * current.seconds * 100) / 100).toFixed(2)
          : (current.seconds * t).toFixed(2);
    setRange(scrub, Math.round(t * 1000));
    const value = clock + ' / ' + end + ' s';
    words('counter', value);
    scrub.setAttribute('aria-valuetext', value);
  }
  function pause() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    controlNames();
  }
  function advance(now) {
    progress = R.clamp(((now - start) * rate) / (current.seconds * 1000), 0, 1);
    render();
    if (progress >= 1) pause();
    else frame = requestAnimationFrame(advance);
  }
  function go() {
    if (progress < 0 || progress === 1) progress = 0;
    start = performance.now() - (progress * current.seconds * 1000) / rate;
    frame = requestAnimationFrame(advance);
    controlNames();
  }
  function toggle() {
    if (frame !== null) pause();
    else go();
  }
  function rewind() {
    pause();
    progress = -1;
    render();
    controlNames();
  }
  play.onclick = $('tap').onclick = toggle;
  speed.onclick = () => {
    const running = frame !== null;
    pause();
    rate = rate === 0.5 ? 1 : rate === 1 ? 2 : 0.5;
    if (running) go();
    else controlNames();
  };
  scrub.addEventListener('pointerdown', pause);
  scrub.oninput = () => {
    pause();
    progress = Number(scrub.value) / 1000;
    render();
    controlNames();
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  window.addEventListener('pagehide', pause);
  function arrangeShelf() {
    const items = records.map((r, i) => {
      const tile = element('button', 'tile');
      const art = element('span', 'tileArt');
      const canvas = P.makeCanvas(480, 317);
      canvas.setAttribute('aria-hidden', 'true');
      pictureFrame(canvas, i, R.moment(i, r.start), -1, 'mini');
      art.append(canvas);
      const name = element('span', 'tileTitle');
      name.append(element('span', 'tileNo', mark(i)), element('span', '', r.title));
      tile.append(art, name);
      tile.onclick = () => choose(i, true);
      return tile;
    });
    shelf.replaceChildren(...items);
  }
  function selectTile() {
    const tile = shelf.children[active()];
    for (const child of shelf.children) child.setAttribute('aria-current', String(child === tile));
    const bounds = shelf.getBoundingClientRect(),
      art = tile.getBoundingClientRect();
    if (art.right > bounds.right - 6) shelf.scrollLeft += art.right - bounds.right + 9;
    if (art.left < bounds.left + 6) shelf.scrollLeft -= bounds.left - art.left + 9;
  }
  function chart() {
    const data = C.bars(state.zh);
    const max = Math.max(...data.map((d) => d.level));
    const group = element('div', 'histogram');
    group.setAttribute('role', 'group');
    label(group, copy.proof);
    for (const d of data) {
      const btn = element('button', d.level ? '' : 'zero');
      label(btn, d.label);
      btn.title = d.label;
      btn.style.setProperty('--height', Math.max(5, (100 * d.level) / max) + '%');
      btn.onclick = () => change(d.value);
      btn.onkeydown = (e) => {
        const jump = { ArrowLeft: -1, ArrowRight: 1, Home: 30 - d.value, End: 60 - d.value }[e.key];
        if (jump === undefined) return;
        e.stopPropagation();
        e.preventDefault();
        const v = R.clamp(d.value + jump, 30, 60);
        change(v);
        group.children[v - 30].focus();
      };
      group.append(btn);
    }
    const axis = element('div', 'axis');
    for (const tick of ['3.0 s', '4.0 s', '5.0 s', '6.0 s']) axis.append(element('span', '', tick));
    $('evidenceBody').append(group, axis);
  }
  function evidence() {
    if (active() === 0) {
      for (const [i, btn] of chartBars().entries()) {
        const on = i + 30 === number();
        btn.setAttribute('aria-pressed', String(on));
        btn.tabIndex = on ? 0 : -1;
      }
    }
    $('rows').replaceChildren(
      ...copy.rows.map(([name, value, hot]) => {
        const row = element('div', hot ? 'eviRow chosen' : 'eviRow');
        row.append(element('span', '', name), element('b', '', value));
        return row;
      }),
    );
    span('compare', copy.compare);
    if (active() === 0) span('chartPlay', tr('Play ', '回放 ') + copy.number + tr(' turn', ' 折返'));
    words('proofNote', copy.note);
  }
  function syncResult() {
    const r = records[active()],
      v = number();
    if (copy.options) {
      [...segments.children].forEach((btn, i) => {
        btn.setAttribute('aria-checked', String(i === v));
        btn.tabIndex = i === v ? 0 : -1;
      });
    } else {
      words('number', copy.number);
      $('less').disabled = v === r.min;
      $('more').disabled = v === r.max;
      setting.setAttribute('aria-valuetext', copy.number);
      setRange(setting, v);
    }
    $('result').classList.toggle('bad', !current.ok);
    icon($('result'), current.ok ? 'check' : 'alert');
    words('verdict', copy.verdict);
    words('effect', copy.effect);
    label(picture, copy.altText + ' ' + copy.verdict + '. ' + copy.effect);
    evidence();
  }
  function change(v) {
    const i = active();
    if (!R.valid(i, v)) return;
    state.values[i] = v;
    current = R.moment(i, v);
    copy = C.panel(i, v, state.zh);
    syncResult();
    rewind();
    remember();
  }
  function showOutcome() {
    const bounds = $('result').getBoundingClientRect();
    const usable = window.visualViewport?.height || window.innerHeight;
    const delta = Math.ceil(bounds.bottom - usable + 10);
    if (delta > 0 && $('controls').getBoundingClientRect().top > delta)
      window.scrollBy({ top: delta, behavior: 'instant' });
  }
  $('less').onclick = () => {
    change(number() - 1);
    showOutcome();
  };
  $('more').onclick = () => {
    change(number() + 1);
    showOutcome();
  };
  setting.onchange = showOutcome;
  setting.oninput = () => change(Number(setting.value));
  function controls() {
    words('choice', copy.choice);
    const discrete = !!copy.options;
    setting.hidden = $('stepper').hidden = discrete;
    segments.hidden = !discrete;
    if (discrete) {
      $('choice').removeAttribute('for');
      segments.replaceChildren(
        ...copy.options.map((name, i) => {
          const btn = element('button', '', name);
          btn.setAttribute('role', 'radio');
          btn.onclick = () => {
            change(i);
            showOutcome();
          };
          btn.onkeydown = (e) => {
            const count = segments.children.length;
            const target = {
              ArrowLeft: (i + count - 1) % count,
              ArrowRight: (i + 1) % count,
              ArrowUp: (i + count - 1) % count,
              ArrowDown: (i + 1) % count,
              Home: 0,
              End: count - 1,
            }[e.key];
            if (target === undefined || e.altKey || e.metaKey || e.ctrlKey) return;
            e.stopPropagation();
            e.preventDefault();
            change(target);
            segments.children[target].focus();
          };
          return btn;
        }),
      );
    } else {
      const r = records[active()];
      $('choice').htmlFor = 'setting';
      setting.min = r.min;
      setting.max = r.max;
      const step = active() === 0 ? tr('0.1 seconds', '0.1 秒') : tr('1 minute', '1 分钟');
      shortcut('less', tr('Decrease by ', '减少 ') + step);
      shortcut('more', tr('Increase by ', '增加 ') + step);
    }
  }
  function display() {
    const i = active(),
      r = records[i],
      v = number();
    current = R.moment(i, v);
    copy = C.panel(i, v, state.zh);
    $('story').dataset.i = i;
    words('title', r.title);
    words('intro', copy.intro);
    words('edition', mark(i) + tr(' of 05', ' / 05'));
    words('date', tr(r.day + ' Dec 2026', '2026 年 12 月 ' + r.day + ' 日'));
    span('original', i < 2 ? tr('Play original', '玩原版游戏') : tr('Visit original', '打开原作'));
    $('original').href = r.url;
    words('byline', r.kind + '  /  ' + r.title);
    words('chapter', copy.chapter);
    words('memo1', copy.one);
    words('memo2', copy.two);
    $('evidence').href = r.evidence;
    span(
      'evidence',
      i < 2
        ? tr('See jam entry', '查看参赛记录')
        : i === 4
          ? tr('Read the field report', '查看实验记录')
          : tr('Inspect the project', '查看项目记录'),
    );
    words('proofTitle', copy.proof);
    words('figNo', tr('Fig. ', '图 ') + mark(i));
    $('evidenceBody').replaceChildren();
    $('chartPlay').hidden = i !== 0;
    if (i === 0) chart();
    const rows = element('div');
    rows.id = 'rows';
    $('evidenceBody').append(rows);
    span('nextStory', tr('Next · ', '下一幕 · ') + records[next(1)].title);
    controls();
    syncResult();
    selectTile();
    rewind();
  }
  function choose(i, move = false) {
    state.index = i;
    rate = i === 0 ? 2 : i === 1 ? 0.5 : 1;
    display();
    remember();
    if (move) reveal($('title'));
  }
  function localize() {
    document.documentElement.lang = state.zh ? 'zh-Hans' : 'en';
    document.title = tr('Five Rewinds · Trigger’s 2026', 'Five Rewinds · Trigger 的 2026');
    words('skip', tr('Skip to controls', '跳至控制区'));
    words('language', tr('中文', 'EN'));
    shortcut('language', tr('中文 · 用中文阅读', 'EN · Read in English'));
    $('language').lang = state.zh ? 'en' : 'zh-Hans';
    words('aboutBtn', tr('About', '关于'));
    span('printBtn', tr('Save postcard', '保存明信片'));
    shortcut('close', tr('Close', '关闭'));
    shortcut('prev', tr('Previous project', '上一幕'));
    shortcut('next', tr('Next project', '下一幕'));
    label(scrub, tr('Replay position', '回放进度'));
    span('logBtn', tr('Read notebook', '查看手记'));
    label($('collection'), tr('All five projects', '全部五个项目'));
    words('collectionTitle', tr('Trigger’s 2026 in five moments', 'Trigger 的 2026 · 五个瞬间'));
    words('collectionTip', tr('Pick a scene', '选择一幕'));
    words('credit', tr('Trigger · 2026 · Made with Codex', 'Trigger · 2026 · 与 Codex 共创'));
    copyTitle();
  }
  function init() {
    localize();
    rate = active() === 0 ? 2 : active() === 1 ? 0.5 : 1;
    arrangeShelf();
    display();
  }
  $('skip').onclick = (e) => {
    e.preventDefault();
    (setting.hidden ? segments.querySelector('[aria-checked=true]') : setting).focus();
  };
  $('language').onclick = () => {
    state.zh = !state.zh;
    localize();
    arrangeShelf();
    display();
    remember();
  };
  $('prev').onclick = () => choose(next(-1), window.innerWidth <= 890);
  $('next').onclick = () => choose(next(1), window.innerWidth <= 890);
  $('nextStory').onclick = () => choose(next(1), true);
  $('logBtn').onclick = () => {
    pause();
    reveal($('chapter'), 'notes');
  };
  function playHere() {
    rewind();
    play.focus({ preventScroll: true });
    $('project').scrollIntoView({ block: 'start', behavior: 'instant' });
    go();
  }
  $('chartPlay').onclick = playHere;
  $('compare').onclick = () => {
    change(copy.alt);
    if (active() === 1) playHere();
    else reveal($('title'));
  };
  document.addEventListener('keydown', (e) => {
    if (
      e.defaultPrevented ||
      modal.open ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.shiftKey ||
      e.target.matches('input,textarea,select,[contenteditable]')
    )
      return;
    if (e.code === 'Space' && !e.target.closest('button,a')) {
      e.preventDefault();
      if (!e.repeat) toggle();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      choose(next(e.key === 'ArrowRight' ? 1 : -1), true);
    }
  });
  window.addEventListener('hashchange', () => {
    if (modal.open) modal.close();
    state = R.decode(location.hash);
    init();
  });
  function open(id, title) {
    pause();
    for (const el of ['paper', 'aboutText', 'shareFallback']) $(el).hidden = el !== id;
    words('modalTitle', title);
    modal.showModal();
    modal.scrollTop = 0;
  }
  $('close').onclick = () => modal.close();
  modal.onclick = (e) => {
    if (e.target !== modal) return;
    const b = modal.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
      modal.close();
  };
  $('aboutBtn').onclick = () => {
    $('aboutText').replaceChildren(...C.about(state.zh).map((t) => element('p', '', t)));
    open('aboutText', tr('About Five Rewinds', '关于这五幕'));
  };
  $('printBtn').onclick = async () => {
    pause();
    await document.fonts.ready;
    if (modal.open) return;
    printer.postcard($('card'), state);
    label(
      $('card'),
      records
        .map((r, i) => r.title + ' · ' + C.panel(i, state.values[i], state.zh).card.join(' · '))
        .join('. '),
    );
    words(
      'printNote',
      tr('All five choices, printed here on your device.', '五幕选择都在这张明信片上，图片在本机生成。'),
    );
    span('download', tr('Download PNG', '下载 PNG'));
    $('download').href = $('card').toDataURL('image/png');
    open('paper', tr('Your postcard', '你的明信片'));
  };
  let timer;
  function copyTitle() {
    span('copy', tr('Copy link to this version', '复制当前选择的链接'));
  }
  $('copy').onclick = async () => {
    const url = link(true);
    try {
      await navigator.clipboard.writeText(url);
      span('copy', tr('Link copied', '链接已复制'));
      clearTimeout(timer);
      timer = setTimeout(copyTitle, 2500);
    } catch {
      $('shareFallback').querySelector('label').textContent = tr(
        'Copy the selected link.',
        '请复制选中的链接。',
      );
      $('linkBox').value = url;
      open('shareFallback', tr('Keep these settings', '保存当前选择'));
      $('linkBox').select();
    }
  };
  init();
  document.fonts.ready.then(() => {
    for (const [i, btn] of [...shelf.children].entries())
      pictureFrame(btn.querySelector('canvas'), i, R.moment(i, records[i].start), -1, 'mini');
    if (frame === null) render();
  });
})(globalThis.Rewinds, globalThis.Press, globalThis.RewindCopy, globalThis.PrintShop);

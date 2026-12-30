// A downloadable print, composed entirely on the reader's device.
globalThis.PrintShop = (function (P, R, C) {
  'use strict';
  const { ink, red, sun } = P,
    paper = '#faf6ea';
  function begin(canvas, w, h, scale) {
    canvas.width = w * scale;
    canvas.height = h * scale;
    const k = canvas.getContext('2d');
    k.scale(scale, scale);
    k.fillStyle = paper;
    k.fillRect(0, 0, w, h);
    return P.artist(k);
  }
  function badge(g, x, y, scale) {
    g.at(x, y, scale, 0, () => {
      g.p('M52 6 27 23V6L3 23l24 17V24l25 16Z', ink, ink, 3.6);
      g.p('M52 3 27 20V3L3 20l24 17V21l25 16Z', red, ink, 3.6);
      g.line('M13 20l8-5 M38 20l8-5', '#ffbea0', 2.75);
    });
  }
  function plate(g, x, y, width, i, m, zh, angle = 0, mini = false) {
    const s = width / 1000,
      h = width * 0.66;
    g.at(x, y, 1, angle, () => {
      g.rect(0, 4, width, h, 15, ink, ink, 2.6);
      const path = new Path2D();
      path.roundRect(0, 0, width, h, 15);
      g.clipped(path, () => g.at(0, 0, s, 0, () => P.render(g.k, i, m, -1, mini ? 'mini' : 'print', zh)));
      g.p(path, null, ink, 2.5);
    });
  }
  function postcard(canvas, { values, zh }) {
    const g = begin(canvas, 800, 1000, 2),
      { text, rect, line, at } = g;
    badge(g, 35, 45, 1.24);
    text('Five Rewinds', 115, 70, 58, ink, 'left', '800', 'Display', 385);
    at(691, 67, 1, -0.074, () => {
      rect(-68, -29, 136, 58, 14, sun, ink, 3);
      text('2026', 0, 2, 37);
    });
    line('M36 126 H764', ink, 2.5);
    for (const [i, r] of R.records.entries()) {
      const v = values[i],
        m = R.moment(i, v),
        copy = C.panel(i, v, zh);
      const y = 148 + 152 * i;
      plate(g, 36, y, 188, i, m, zh);
      text(R.pad(i + 1) + '  /  ' + r.day + ' DEC', 250, y + 14, 18, '#9d381c', 'left', '600', 'Mono');
      text(r.title, 249, y + 54, 40, ink, 'left', '800', 'Display', 513);
      text(copy.card[0], 250, y + 102, 21, ink, 'left', '650', 'Sans', 185);
      const x = 456;
      rect(x, y + 80, 308, 43, 21, m.ok ? '#cde8d9' : '#ffd8b5', null);
      text(copy.card[1], x + 154, y + 102, 20, ink, 'center', '740', 'Sans', 278);
      if (i < 4) line('M245 ' + (y + 138) + 'h517', '#c8c6b9', 1.5);
    }
    line('M36 910 H764', ink, 2.5);
    text(zh ? 'Trigger 的十二月' : 'December by Trigger', 35, 955, 25, ink, 'left', '800', 'Display', 265);
    text('triggerrr666.github.io/five-rewinds/', 763, 955, 19, ink, 'right', '600', 'Mono', 437);
  }
  // The public preview is made with the same code as the live archive.
  function cover(canvas) {
    const g = begin(canvas, 1200, 630, 1);
    const { text, rect, at, line } = g,
      values = R.initial();
    const first = R.moment(0, values[0]);
    g.paperDots(550, 25, 624, 583, '#e4dcca', 16, 2.1);
    badge(g, 54, 51, 1.22);
    text('TRIGGER  /  DEC 2026', 138, 79, 23, ink, 'left', '600', 'Mono');
    text('Five', 48, 196, 135, ink, 'left');
    text('Rewinds', 47, 316, 126, ink, 'left', '800', 'Display', 483);
    at(427, 171, 1, -0.104, () => {
      rect(-93, -31, 186, 62, 30, sun, ink, 3.6);
      text('5.4 → 5.5 s', 0, 2, 28, ink, 'center', '800', 'Sans');
    });
    line('M55 403 H501', ink, 2);
    text('An interactive archive', 55, 454, 37, ink, 'left', '740', 'Sans');
    text('of five tiny decisions.', 55, 506, 37, ink, 'left', '740', 'Sans');
    plate(g, 557, 53, 596, 0, first, false, 0.035);
    for (let i = 1; i < 5; i++) {
      plate(
        g,
        555 + (i - 1) * 154,
        481 + (i % 2 ? 8 : 0),
        138,
        i,
        R.moment(i, values[i]),
        false,
        i % 2 ? -0.052 : 0.042,
        true,
      );
    }
  }
  return { postcard, cover };
})(globalThis.Press, globalThis.Rewinds, globalThis.RewindCopy);

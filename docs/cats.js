(function (P, R, D) {
  'use strict';
  const { ink, sun, cream, red } = P;
  const show = D.circus,
    X = (x) => 10 + 0.765 * x,
    Y = (y) => 85 + 0.81 * y;
  function tent(ctx) {
    ctx.scale(ctx.canvas.width / 1000, ctx.canvas.height / 660);
    const g = P.artist(ctx),
      { at, grad, p, line, rect, circle, star, ell } = g;
    rect(-5, -5, 1010, 670, 0, grad(0, 0, 0, 660, '#241d4b', '#533376', '#9c4d85'), null);
    for (const x of [0, 1000]) {
      at(x, 0, [x === 0 ? 1 : -1, 1], 0, () => {
        p('M33 -10 L317 637 H699 L137 -10Z', grad(0, 0, 0, 595, '#fff5ce5f', '#fc9a7025'), null);
        p('M301 -10 Q431 260 395 629 H204 L270 -10Z', grad(0, 0, 0, 650, '#ffcc6b38', '#fff9a400'), null);
      });
    }
    const rr = P.rng(49);
    for (let i = 0; i < 96; i++) {
      const x = rr() * 960 + 20,
        y = rr() * 514 + 46;
      if (i % 5 === 0) star(x, y, 5 + rr() * 9, '#ffd6918a', rr() * 0.3);
      else circle(x, y, 1 + rr() * 2, '#ffe49777', null);
    }
    for (let j = 0; j < 2; j++) {
      at(j ? 1000 : 0, 0, [j ? -1 : 1, 1], 0, () => {
        p('M0 0H218 Q180 208 61 301 Q96 429 87 591 H0Z', '#e34446', ink, 7);
        p('M0 0H127 Q124 139 46 247 Q59 157 34 109 L28 173 L0 192Z', '#ff6552', null);
        p(
          'M13 214 Q93 167 114 82 Q125 147 41 249 L117 174 Q99 246 55 284 L69 306 Q52 324 37 319 Q96 429 57 560 Q47 374 12 314 Q7 365 -3 438 L-8 273Z',
          '#a62e4a',
          null,
        );
        p('M-7 310 Q27 314 72 278 L85 303 Q61 346 -4 346Z', sun, ink, 6);
        line('M-4 320 Q32 320 71 289', cream, 4);
        circle(76, 294, 15, sun, ink, 4);
        line('M66 309 L85 360', sun, 6);
        p('M81 346 L73 390 Q89 406 110 382 L90 343Z', sun, ink, 4);
        circle(86, 344, 9, cream, ink, 3);
        p('M-13 -4 H548 Q481 46 360 50 Q239 47 194 104 Q125 151 -6 137Z', '#d33649', ink, 7);
        p('M-8 -9H492 Q308 26 245 52 Q179 94 115 101 Q45 101 -5 81Z', '#ff5748', null);
        line('M-7 119 Q118 140 214 70 Q260 35 350 33', sun, 9);
        line('M-9 56 Q109 84 245 11', '#ff9564', 11);
        for (let i = 0; i < 12; i++) circle(i * 20 - 4, 131 - i * i * 0.42, 5, cream, null);
      });
    }
    line('M140 -10 Q488 220 862 -10', ink, 7);
    for (let i = 0; i < 15; i++) {
      const t = i / 14,
        x = 151 + 703 * t,
        y = -3 + 433 * t * (1 - t);
      at(x, y, 1, Math.atan(0.595 * (1 - 2 * t)), () =>
        p('M-20 1H20L0 44Z', [sun, red, '#55e3c6', cream][i % 4], ink, 4),
      );
    }
    p(
      'M0 562 Q60 525 118 572 Q172 537 240 570 Q295 531 352 571 Q440 532 493 573 Q591 527 638 568 Q738 535 793 566 Q874 526 909 571 Q968 524 1000 551 V660 H0Z',
      '#41284c',
      null,
    );
    ell(500, 665, 680, 75, '#f0985b', ink, 7);
    ell(500, 642, 600, 35, '#ffca78', ink, 5);
    line('M0 615 H1000', ink, 6);
    for (let i = 0; i < 18; i++) line('M' + i * 61 + ' 615 l-30 36 l-30 -36', ink, 3);
    for (let i = 0; i < 2; i++) {
      const y = i === 0 ? 191 : 351;
      star(i ? 722 : 307, y, 27, sun, 0.13);
      star(i ? 751 : 269, y - 26, 11, cream, -0.08);
    }
  }
  function acrobat(g, x, y, size, angle, blue = false) {
    const { p, line, ell, at, circle, star } = g;
    const fur = blue ? '#86abcb' : '#ff9844',
      shade = blue ? '#4a6d9a' : '#d46327',
      cloth = blue ? '#f84250' : '#46d4b4';
    at(x, y, size, angle, () => {
      p('M-60 66 Q-151 109 -173 31 C-181 -8 -217 14 -200 60 Q-161 166 -42 103Z', fur, ink, 8);
      line('M-182 68 L-165 57 M-144 106 L-136 84 M-100 109 L-99 90', shade, 11);
      at(-72, 91, 0.92, 0.27, () => ell(0, 0, 39, 22, cream, ink, 8));
      p('M-68 68 Q-8 3 45 44 Q81 109 -26 125 Q-82 140 -68 68Z', fur, ink, 8);
      ell(-4, 108, 44, 23, cream, ink, 8, -0.19);
      p('M-43 61 Q-109 5 -137 46 L-175 32 L-154 63 L-169 82 Q-126 99 -70 79Z', cloth, ink, 7);
      p('M-62 36 Q-2 67 59 22 L69 45 Q52 100 -46 81Z', cloth, ink, 8);
      at(89, 55, 1, -0.32, () => {
        ell(0, 0, 47, 22, cream, ink, 8);
        line('M24 4 L21 16 M36 5 L34 11', ink, 4);
      });
      const head =
        'M-103 -95 Q-103 -125 -80 -111 L-25 -82 Q14 -90 47 -81 L89 -118 Q107 -131 109 -93 L105 -30 Q122 29 66 52 Q-1 84 -70 52 Q-128 29 -104 -32Z';
      p(head, fur, ink, 9);
      p('M-91 -93L-55 -70L-88 -49ZM64 -68L94 -98L92 -43Z', '#ff998a', ink, 4);
      p(
        'M-86 28 Q-87 6 -42 6 Q-23 0 -9 -32 Q21 -56 40 0 Q72 -4 85 15 Q87 42 47 53 Q-52 78 -86 28Z',
        cream,
        null,
      );
      line('M-26 -72L-23 -52 M-3 -75L3 -55 M21 -73L24 -58', shade, 11);
      for (const side of [-1, 1])
        at(0, 0, [side, 1], 0, () => {
          if (blue) line('M29 -9Q46 -34 64 -8', ink, 9);
          else {
            ell(49, -16, 12, 19, ink, null);
            circle(53, -25, 4, cream, null);
          }
          ell(71, 13, 13, 7, '#ed7963', null, 0, -0.19);
          line('M83 4 L132 -8 M87 16 L127 24', ink, 5);
        });
      p('M-11 4 Q0 -3 13 4L1 14Z', '#ff746c', ink, 4);
      line('M1 12 Q-9 32 -24 20 M1 12 Q9 32 24 20', ink, 5);
      at(-28, -77, 0.92, -0.16, () => {
        p('M-23 0 L-32 -70 L29 0Z', cloth, ink, 6);
        circle(-30, -69, 11, sun, ink, 5);
        star(-6, -21, 10, cream);
      });
    });
  }
  function bell(g, x, y, lit, a) {
    const { at, line, circle, star, p } = g;
    at(x, y, 1, a, () => {
      if (lit) {
        star(-49, -19, 14);
        star(49, -31, 19, sun);
        star(61, 5, 10);
      }
      circle(0, -39, 10, sun, ink, 5);
      circle(0, 28, 13, '#ed792f', ink, 5);
      p(
        'M-42 21 Q-28 8 -28 -14 Q-24 -39 0 -39 Q25 -39 28 -14 Q27 7 42 21 Q45 36 0 34 Q-45 36 -42 21Z',
        lit ? sun : '#aa92ba',
        ink,
        6,
      );
      line('M-33 16 Q5 23 33 16', lit ? '#e08726' : '#725989', 7);
      line('M-14 -9 Q-14 -19 -6 -25', cream, 7);
    });
  }
  P.scenes[1] = (g, m, t, mode, zh) => {
    const { k, line, p, at, circle, rect, text } = g,
      posed = t < 0 || mode !== 'stage';
    k.drawImage(P.cached('tent', 1600, 1056, tent), 0, 0, 1000, 660);
    if (mode === 'mini') {
      acrobat(g, 299, 344, 1.63, -0.14);
      acrobat(g, 702, 336, 1.55, 0.23, true);
      return;
    }
    const now = posed ? m.seconds : t * m.seconds;
    const hits = new Set();
    for (const i of m.active) {
      const color = i ? '#9cf4eb' : '#ffde77';
      const path = show.paths[i];
      const tick = Math.min(path.end, Math.floor(now * show.rate + 1e-7));
      for (const [at, kind, j] of path.events)
        if (tick >= at && (kind === 'bell' || kind === 'fish')) hits.add(j);
      const track = new Path2D();
      for (const [j, [x, y]] of path.points.entries()) {
        if (!j) track.moveTo(X(x), Y(y));
        else track.lineTo(X(x), Y(y));
      }
      k.save();
      k.setLineDash([1, 17]);
      line(track, color + '8f', 6);
      k.restore();
      if (!posed) {
        const seen = new Path2D();
        seen.moveTo(X(path.points[0][0]), Y(path.points[0][1]));
        for (const [x, y] of path.points.slice(1, tick + 1)) seen.lineTo(X(x), Y(y));
        line(seen, color, 4);
      }
    }
    at(95, 548, 1, 0, () => {
      p('M-66 48 L-43 -17 H43 L57 48Z', red, ink, 6);
      rect(-55, -29, 106, 29, 8, sun, ink, 5);
      p('M-44 0L-9 47L12 0L37 48L52 18', cream, ink, 4);
    });
    const shake = posed ? 0.14 : 0.19 * Math.sin(21 * t);
    show.bells.forEach(([x, y], i) => bell(g, X(x), Y(y), hits.has(i), hits.has(i) ? shake : 0));
    at(X(show.fish[0]), posed ? 452 : Y(show.fish[1]), 1, -0.12, () => {
      p('M-21 0 L-54 -25 V23Z', hits.has(2) ? sun : '#d3bdd3', ink, 5);
      p('M-33 1 Q7 -42 43 1 Q8 42 -33 1Z', hits.has(2) ? sun : '#d3bdd3', ink, 5);
      circle(21, -3, 5, ink, null);
      line('M4 -12 Q-2 2 4 10', ink, 4);
    });
    if (posed) {
      if (m.active.includes(0)) acrobat(g, 290, 385, 1.04, -0.38);
      if (m.active.includes(1)) acrobat(g, 686, 285, 1.05, 0.22, true);
    } else {
      for (const i of m.active) {
        const end = show.paths[i].end / show.rate;
        const [x, y] = R.catPose(i, now);
        const a = R.catPose(i, Math.max(0, now - 0.02)),
          b = R.catPose(i, now + 0.02);
        const ang = now >= end ? 0 : Math.atan2(b[1] - a[1], b[0] - a[0]) * 0.49;
        acrobat(g, X(x), Y(y) - (now >= end ? 38 : 0), 0.435, ang, i === 1);
      }
      if (t === 1) {
        rect(206, 399, 588, 84, 41, m.ok ? sun : cream, ink, 7);
        text(
          m.ok
            ? zh
              ? '两只猫 · 三枚奖章'
              : 'Two cats · three medals'
            : zh
              ? '还差一只铃'
              : 'One bell still quiet',
          500,
          445,
          41,
        );
      }
    }
  };
})(globalThis.Press, globalThis.Rewinds, globalThis.rewindData);

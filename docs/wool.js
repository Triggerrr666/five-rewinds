(function (P, D) {
  'use strict';
  const { ink, cream, sun } = P;
  const wool = {
    D: '#a51d38',
    I: '#fff4cd',
    G: '#005344',
    M: '#7cd9bb',
    Y: '#ffb42f',
    K: '#24212c',
    P: '#fc7974',
  };
  function flake(g, x, y, s, shade) {
    const { at, line } = g;
    for (let i = 0; i < 6; i++)
      at(x, y, s, (Math.PI * i) / 3, () => line('M0 0 V-22 M-7 -18 L0 -11 L7 -18', shade, 4));
  }
  function branch(g, x, y, s, a) {
    const { at, p, line } = g;
    at(x, y, s, a, () => {
      line('M0 0 Q70 -13 192 0', ink, 8);
      for (let i = 0; i < 8; i++) {
        for (const sign of [1, -1])
          at(18 + i * 21, -3, [1, sign], 0.09, () => {
            p('M0 0 Q3 37 47 45 Q43 10 0 0Z', i % 2 ? '#267762' : '#408d64', ink, 3);
          });
      }
    });
  }
  function winter(c) {
    c.scale(c.canvas.width / 1000, c.canvas.height / 660);
    const g = P.artist(c),
      { at, p, circle, line, rect, star, grad } = g;
    rect(-5, -5, 1010, 670, 0, grad(0, 0, 0, 660, '#fed262', '#ffe6a5', '#ffbc55'), null);
    const rand = P.rng(1234);
    for (let i = 0; i < 110; i++) circle(rand() * 1000, rand() * 660, rand() * 3 + 1, '#ffffff93', null);
    for (const [x, y, size] of [
      [55, 271, 1.14],
      [237, 87, 1.27],
      [771, 128, 1],
      [878, 410, 1.24],
      [272, 566, 0.7],
      [113, 204, 0.71],
      [628, 64, 0.91],
      [914, 538, 0.96],
      [90, 592, 1],
      [450, 611, 0.8],
      [348, 133, 0.74],
    ])
      flake(g, x, y, size, cream);
    for (let i = 0; i < 2; i++)
      at(i ? 1000 : 0, 0, [i ? -1 : 1, 1], 0, () => {
        branch(g, -38, -5, 1.38, 0.3);
        branch(g, -6, 4, 1, 0.92);
        branch(g, -40, 686, 1.47, -0.32);
        branch(g, -32, 660, 1.05, -1.21);
        for (const [x, y] of [
          [75, 73],
          [64, 104],
          [91, 101],
          [97, 572],
          [129, 590],
          [115, 563],
        ]) {
          circle(x, y, 16, '#e94433', ink, 4);
          circle(x - 4, y - 6, 4, cream, null);
        }
      });
    star(410, 76, 15, '#fff6cb');
    star(816, 224, 24);
    star(181, 434, 25);
    line('M645 659 C810 558 807 685 919 649 Q979 610 908 535', '#a12236', 9);
    line('M645 659 C810 558 807 685 919 649 Q979 610 908 535', '#e84939', 5);
    at(842, 574, 0.9, -0.39, () => {
      circle(0, 0, 79, '#da2035', ink, 6);
      for (let i = 0; i < 4; i++)
        line('M-74 ' + (-19 + 11 * i) + ' Q-16 ' + (-65 + 11 * i) + ' 64 ' + (-36 + 11 * i), '#ff7655', 6);
      p('M-36 -69Q1 -29 -2 76Q83 72 76 -15Q35 -83 -36 -69Z', '#e6383c', ink, 4);
      for (let i = 0; i < 5; i++)
        line('M' + (-13 + 11 * i) + ' ' + (-57 + i * 2) + 'q35 47 23 ' + (115 - 6 * i), '#fb8761', 6);
    });
  }
  function garment(ctx, alt) {
    ctx.scale(ctx.canvas.width / 1000, ctx.canvas.height / 660);
    const g = P.artist(ctx),
      { k, at, p, line, rect, clipped, ell } = g;
    k.translate(500, 330);
    const body =
      'M-93 -220 C-147 -206 -236 -187 -259 -167 Q-292 -143 -399 93 L-292 149 Q-229 76 -208 13 L-204 232 Q-129 254 0 250 Q144 255 205 232 L208 13 Q250 93 290 149 L399 93 Q295 -138 259 -167 Q229 -192 93 -220Z';
    p(body, '#d91d33', ink, 10);
    clipped(body, () => {
      for (let i = 0; i < 2; i++)
        at(0, 0, [i ? -1 : 1, 1], 0, () => {
          p(
            'M-209 -172 Q-222 -98 -195 -22L-164 219 L-225 240L-226 -5 L-334 166 L-360 144Q-252 -30 -209 -172Z',
            '#ad1e37',
            null,
          );
          line('M-209 19Q-209 -78 -223 -111', '#811e37', 5);
          p('M-285 -140 L-223 -184L-84 -214 L-163 -178 Q-236 -159 -285 -140Z', '#fa5f48', null);
        });
      for (const y of [-151, 101]) {
        rect(-455, y, 910, 8, 1, wool.I, null);
        rect(-455, y + 53, 910, 8, 1, wool.I, null);
        for (let i = -12; i <= 12; i++) {
          const x = i * 36;
          at(x, y + 30, 1, 0, () => p('M0 -15 L15 0L0 15L-15 0Z', i % 2 ? sun : wool.I, null));
          if (i % 2) rect(x - 4, y + 26, 8, 8, 0, wool.D, null);
        }
      }
      for (const y of [-192, 175, -77, 81]) line('M-494 ' + y + 'h988', wool.M, 7);
      for (const dir of [-1, 1])
        for (const xx of [274, 326, 374])
          for (const y of [-50, -6, 40]) flake(g, xx * dir, y, 0.62, wool.I);
      const random = P.rng(52);
      for (let i = 0; i < 600; i++) {
        const x = random() * 840 - 420,
          y = random() * 456 - 218;
        line('M' + x + ' ' + y + 'l2 4 2 -4', '#5d001029', 1.7);
      }
      for (let i = 0; i < 3; i++) {
        const motif = D.stitches[i],
          cx = (i - 1) * 135;
        for (let j = 0; j < 19; j++)
          for (let a = 0; a < 19; a++) {
            const x = cx + 6.68 * (a - 9),
              y = -12 + (j - 9) * 6.68;
            const color = wool[motif[j][a]];
            if (!color) continue;
            rect(x - 3.4, y - 3.25, 6.95, 6.65, 0.88, color, null);
            line('M' + (x - 1.8) + ' ' + (y - 1.6) + 'l1.8 3 1.8 -3', '#39223042', 1);
          }
        if (i === 1 && alt) p('M0 46 L10 56 L0 66 L-10 56Z', wool.I, null);
        else g.text(['1795', '1902', '1979'][i], cx, 58, 24, wool.I, 'center', '600', 'Mono');
      }
      for (let x = -200; x < 208; x += 40) flake(g, x, 197, 0.45, wool.I);
    });
    for (let i = 0; i < 2; i++)
      at(0, 0, [i ? -1 : 1, 1], 0, () =>
        at(-347, 123, 1, 0.48, () => {
          rect(-63, -11, 126, 44, 10, '#aa1934', ink, 7);
          line('M-58 0 H58', wool.I, 6);
          for (let x = -54; x < 62; x += 10) line('M' + x + ' 9v15', '#e75143', 4);
        }),
      );
    rect(-210, 220, 420, 45, 14, '#b11d3c', ink, 8);
    for (let x = -195; x < 207; x += 12) line('M' + x + ' 231 v23', '#eb4d45', 5);
    ell(0, -219, 101, 37, '#7c1e38', ink, 7);
    p('M-97 -227Q-3 -188 97 -227 L117 -211 Q-6 -133 -117 -211Z', '#bb2743', ink, 7);
    line('M-93 -212 Q-3 -162 93 -212', wool.I, 7);
  }
  P.scenes[2] = (g, m, t, mode, zh) => {
    const { k, at, line, circle, p, text } = g;
    const playing = t >= 0 && mode === 'stage';
    const shift = playing ? Math.sin(t * Math.PI * 3) * (1 - t) : 0;
    k.drawImage(P.cached('winter', 1500, 990, winter), 0, 0, 1000, 660);
    const alt = playing && t < 0.47 ? m.ok : !m.ok;
    const jacket = P.cached('knit' + alt, 1800, 1188, (ctx) => garment(ctx, alt));
    const miniature = mode === 'mini';
    at(miniature ? 498 : 462, miniature ? 317 : 334, miniature ? 1.77 : 1.03, -0.055 + shift * 0.11, () => {
      line('M-192 -180L-12 -254L194 -180', '#7c3723', 21);
      line('M-192 -180L-12 -254L194 -180', '#cc6b30', 12);
      line('M-7 -252 L-7 -270 Q38 -299 0 -319 Q-32 -328 -39 -304', ink, 10);
      line('M-7 -252 L-7 -270 Q38 -299 0 -319 Q-32 -328 -39 -304', '#f7c453', 5);
      k.drawImage(jacket, -500, -330, 1000, 660);
      if (miniature) return;
      line('M55 -212 Q176 -323 263 -214 Q305 -122 285 -43', ink, 5);
      at(282, -66, 1, -0.21 - shift * 0.23, () => {
        p('M-93 10L-46 -30H49L102 14V151H-93Z', '#b34c24', ink, 7);
        p('M-95 0L-50 -40H43L94 2V142H-95Z', cream, ink, 6);
        circle(0, -13, 8, '#b7662d', ink, 4);
        text(alt ? '◆' : '✳', 0, 30, 31, '#af1e39');
        text(alt ? 'ca. 1920' : '184', 0, 74, alt ? 34 : 53, ink);
        text(
          alt ? (zh ? '约数' : 'ESTIMATE') : zh ? '年' : 'YEARS',
          0,
          115,
          20,
          ink,
          'center',
          '600',
          'Mono',
        );
      });
    });
  };
})(globalThis.Press, globalThis.rewindData);

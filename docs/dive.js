(function (P, R) {
  'use strict';
  const { ink, cream, sun, red } = P;
  function otter(g, stroke = 0, closed = false) {
    const { at, p, line, circle, ell, star, grad, clipped } = g;
    const fur = '#a85430',
      tan = '#d37b43',
      light = '#ffe0a4',
      dark = '#623327',
      tape = '#ff9030';
    // Tail, webbed feet and the wake of the neckerchief.
    at(20, 174, 1, stroke * 0.11, () => {
      p(
        'M24 -16 C118 52 164 14 226 -24 C254 -42 273 -20 253 15 C222 71 121 120 28 69 Q-32 37 24 -16Z',
        fur,
        ink,
        9,
      );
      p('M93 74 Q202 67 252 -4 Q232 49 165 70 Q124 82 93 74Z', dark, null);
    });
    at(40, 125, 1, 0.11 + stroke * 0.12, () => {
      p('M14 4 Q62 -46 112 -33 C148 -32 149 10 115 28 L55 49Z', dark, ink, 8);
      line('M110 -27 Q100 -9 104 2 M124 -18 L120 -9', '#e89b5c', 5);
    });
    p('M-62 20 C-112 77 -85 199 -21 227 C56 263 121 187 81 88 Q65 44 22 10Z', fur, ink, 9);
    p('M-44 44 C-102 98 -80 191 -30 208 Q9 219 35 174 C64 119 25 70 -44 44Z', light, null);
    at(-10, 178, 1, -0.14 - stroke * 0.12, () => {
      p('M-1 0 Q-37 22 -36 66 C-31 96 4 97 29 57 Q58 29 38 -2', dark, ink, 8);
      line('M-22 60 Q-10 58 -3 68 M-10 49 Q1 48 9 57', '#f0b477', 5);
    });
    at(31, 61, 1, stroke * 0.09, () => {
      p(
        'M0 -17 C81 -50 112 -97 149 -80 Q166 -75 194 -78 Q188 -51 170 -42 L186 -19 Q159 -6 127 -18 Q89 -28 38 25Z',
        red,
        ink,
        7,
      );
      p(
        'M18 5 C96 22 130 -29 166 -8 Q183 5 202 -1 L187 20 L200 40 C156 61 140 20 92 40 Q49 58 18 32Z',
        '#e83e34',
        ink,
        7,
      );
      line('M125 -57 Q138 -65 151 -58 M132 10 Q148 8 164 18', '#ffac69', 6);
    });
    p('M-86 42 Q-31 76 79 38 Q94 47 86 67 Q-2 117 -91 69Z', red, ink, 7);
    line('M-64 68 Q-14 89 38 67', '#ffb25f', 5);
    // Ears and the dark seal of the diving mask.
    for (const s of [-1, 1])
      at(0, 0, [s, 1], 0, () => {
        circle(115, -81, 37, fur, ink, 9);
        circle(116, -80, 19, dark, null);
        ell(121, -85, 11, 7, '#f1a479', null, 0, -0.5);
      });
    const head =
      'M-134 -45 Q-130 -112 -58 -136 Q1 -156 66 -130 Q118 -111 130 -52 C160 4 131 65 62 77 Q-13 96 -84 68 C-135 51 -159 1 -134 -45Z';
    p(head, tan, ink, 9);
    clipped(head, () => {
      p('M100 -118 Q141 -13 41 63 Q-34 107 -129 34 L-80 110 L176 111 L160 -108Z', fur, null);
      p(
        'M-114 -81 Q-54 -155 21 -129 Q-2 -131 -11 -119 Q-42 -125 -62 -108 Q-91 -103 -114 -81Z',
        '#ed9e59',
        null,
      );
      p('M-121 38 C-120 -16 -69 -54 0 -51 Q107 -54 120 23 L75 101 L-115 103Z', light, null);
    });
    p('M-64 -137 Q-64 -158 -37 -160 Q-42 -148 -35 -146 Q-17 -168 3 -154 L-9 -142', tan, ink, 7);
    for (const s of [-1, 1])
      at(0, 0, [s, 1], 0, () => {
        p('M92 -53 L132 -58 L141 -16 L98 -10Z', tape, ink, 6);
        p('M7 -58 Q27 -91 84 -81 Q116 -75 115 -38 Q111 -2 82 8 Q32 22 7 -9 Q-6 -32 7 -58Z', sun, ink, 8);
        p(
          'M18 -51 Q29 -75 77 -70 Q104 -67 102 -39 Q99 -12 75 -3 Q39 7 19 -15 Q10 -34 18 -51Z',
          '#dafaf1',
          ink,
          5,
        );
        p('M24 -55 Q40 -67 66 -65 L32 -12 Q21 -22 21 -39Z', '#ffffff', null);
        if (closed) line('M33 -29 Q48 -50 66 -29', ink, 8);
        else {
          ell(49, -32, 15, 21, ink, null);
          circle(45, -40, 6, '#fff', null);
          circle(53, -25, 3, '#71dbe6', null);
        }
        ell(85, 20, 17, 10, '#ff9668', null, 0, 0.1);
        ell(119, -32, 7, 5, cream, null);
      });
    p('M-14 -44 Q0 -53 14 -44 L13 -17 L-13 -17Z', sun, ink, 4);
    p('M-64 44 Q-78 8 -35 -2 Q-6 -14 0 -4 Q57 -15 66 29 Q71 53 43 63 Q-19 81 -64 44Z', '#ffefc9', null);
    p('M-20 7 Q-25 -6 0 -7 Q26 -5 22 8 Q0 38 -20 7Z', ink, ink, 4);
    ell(-7, 0, 8, 3, '#86837c', null);
    line('M0 18 L0 27 Q-17 48 -32 32 M0 27 Q12 45 30 30', ink, 6);
    for (const s of [-1, 1])
      at(0, 0, [s, 1], 0, () => {
        circle(48, 16, 3, fur, null);
        circle(57, 23, 3, fur, null);
        circle(42, 28, 3, fur, null);
        line('M79 23 Q115 15 162 19 M78 35 Q118 37 151 55', ink, 4);
      });
    // A pearl held between two paws.
    const ball = grad(-38, 90, 30, 176, '#fffdeb', '#b8f5f2', '#d2b8fb', '#fff4c0');
    circle(-8, 133, 51, ball, ink, 7);
    circle(-22, 116, 14, '#fffefa', null);
    circle(-2, 100, 6, cream, null);
    line('M-25 167 Q6 183 29 143', '#fff9dd', 5);
    star(27, 105, 21, cream, 0.15);
    at(-68, 123, 1, 0.42, () => {
      ell(0, 0, 26, 39, fur, ink, 7);
      line('M-13 -22 L-7 -6 M0 -27 L5 -10', '#fac47b', 5);
    });
    at(52, 128, 1, -0.44, () => {
      ell(0, 0, 27, 42, fur, ink, 7);
      line('M-9 -25 L-7 -8 M5 -29 L8 -11', '#fac47b', 5);
    });
  }
  function fish(g, x, y, z, c, angle = 0) {
    const { at, p, line, circle } = g;
    at(x, y, z, angle, () => {
      p('M-26 0 L-53 -20 Q-60 4 -51 22Z', c, ink, 5);
      p('M-8 -19 L1 -35 Q18 -33 22 -14Z', c, ink, 4);
      p('M-35 0 Q-4 -42 40 -3 Q14 36 -35 0Z', c, ink, 5);
      line('M-1 -14 Q-12 0 -1 13', cream, 7);
      circle(19, -4, 4.5, ink, null);
    });
  }
  function kelp(g, x, y, scale, angle, a, b) {
    const { at, line, p } = g;
    at(x, y, scale, angle, () => {
      p('M0 0 Q-24 -47 -4 -100 Q8 -118 0 -163 Q33 -131 18 -92 Q4 -60 16 -45 Q37 -30 37 0Z', a, null);
      line('M14 0 Q-4 -56 3 -72 Q15 -107 9 -125', b, 3);
    });
  }
  function coral(g, x, y, s, angle) {
    const { at, line } = g;
    at(x, y, s, angle, () => {
      const d =
        'M0 0 Q-9 -50 6 -94 Q16 -119 4 -154 M4 -85 Q-40 -95 -45 -121 L-47 -144 M-3 -45 Q47 -51 44 -98 Q46 -108 58 -119 M-36 -102 L-67 -112 M41 -68 Q72 -66 77 -95 M-7 -26 Q-55 -34 -61 -66';
      line(d, '#8e3741', 20);
      line(d, '#fb6850', 13);
      line('M-45 -137 L-43 -127 M5 -150 L7 -141 M52 -111 L55 -115 M-63 -112 L-58 -111', '#ffb57a', 6);
    });
  }
  function ocean(k) {
    k.scale(k.canvas.width / 1000, k.canvas.height / 660);
    const g = P.artist(k);
    const { p, grad, line, circle, ell, star, paperDots } = g;
    p(
      'M0 0 H1000 V660 H0Z',
      grad(0, 0, 100, 660, '#9ff4dc', '#22caca', '#129bad', '#12668c', '#133f68'),
      null,
    );
    for (const [x, y, ww] of [
      [-175, 460, 158],
      [36, 598, 80],
      [207, 629, 34],
      [329, 761, 178],
      [615, 820, 46],
      [692, 976, 234],
      [977, 1100, 87],
    ]) {
      p(
        'M' + y + ' 0 l' + ww + ' 0 L' + (x + ww) + ' 654 H' + x + 'Z',
        grad(0, 0, 0, 620, '#edffd753', '#feffcc00'),
        null,
      );
    }
    p('M0 0H1000V40Q912 29 844 48T694 47T505 45T335 39T170 38T0 49Z', '#b4f6df', null);
    p(
      'M0 0H1000V20Q934 1 904 12Q798 51 680 18Q559 2 511 22Q419 53 318 13T110 14Q38 38 0 10Z',
      '#e9ffdf',
      null,
    );
    line(
      'M60 58 Q121 75 213 52 M268 43 Q319 42 352 53 M423 59 Q472 66 514 52 M727 63 Q779 69 828 56 M901 54 Q922 49 966 55',
      '#d6ffe6',
      6,
    );
    line('M87 82 Q133 87 155 77 M549 61 Q601 51 637 56 M656 65 L691 69', '#b9fbdc', 4);
    const random = P.rng(28);
    for (let i = 0; i < 128; i++) {
      const x = random() * 1000,
        y = 80 + random() * 555;
      circle(x, y, random() * 2.6 + 0.5, '#ecfff885', null);
    }
    p(
      'M0 208Q72 248 91 351L132 338Q167 333 197 453L272 414Q314 414 340 544Q430 503 497 595Q526 580 602 574Q672 463 729 456Q794 424 836 428L870 320Q929 305 975 324L1000 257V660H0Z',
      '#11668c81',
      null,
    );
    p(
      'M0 323L89 375L119 489L252 520Q333 630 402 617Q574 592 656 636L727 549L815 520L839 482L903 482L943 389L1000 353V660H0Z',
      '#164974',
      null,
    );
    paperDots(0, 497, 167, 146, '#267e9e', 13, 2);
    for (let i = 0; i < 14; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      kelp(
        g,
        dir > 0 ? random() * 245 : 1000 - random() * 240,
        686,
        0.5 + random() * 1.5,
        dir * (random() - 0.53),
        '#007c7e',
        '#159f9c',
      );
    }
    coral(g, 117, 615, 1.28, -0.15);
    coral(g, 934, 665, 1.57, 0.15);
    for (const a of [
      [35, 670, 1.75, -0.21],
      [39, 683, 1.3, 0.26],
      [83, 675, 0.95, 0.68],
      [884, 680, 0.9, -0.5],
      [980, 688, 1.34, 0.06],
      [921, 660, 0.89, -0.07],
    ])
      kelp(g, ...a, '#35c18f', '#87e1a4');
    p(
      'M0 580Q32 581 50 600Q107 571 164 612Q227 609 266 660H0ZM710 660Q788 595 836 600Q857 616 911 612Q990 548 1000 563V660Z',
      '#133554',
      null,
    );
    for (const [x, y, r] of [
      [33, 624, 8],
      [110, 615, 6],
      [123, 635, 11],
      [865, 635, 5],
      [911, 629, 7],
      [961, 609, 11],
    ])
      ell(x, y, r * 1.6, r, '#28547b', null);
    fish(g, 157, 317, 0.96, '#ff774e', -0.16);
    fish(g, 79, 366, 0.72, sun, -0.08);
    fish(g, 79, 272, 0.51, '#ff9a4e', 0.17);
    fish(g, 911, 193, [-0.93, 0.93], sun, 0.17);
    fish(g, 829, 231, [-0.6, 0.6], red, 0.17);
    star(827, 346, 18);
    star(250, 151, 13);
    star(105, 219, 9);
    star(900, 243, 6);
    for (const [x, y, r] of [
      [206, 475, 16],
      [222, 448, 7],
      [946, 382, 9],
      [931, 407, 18],
      [128, 97, 10],
      [709, 193, 12],
      [718, 166, 6],
      [677, 132, 17],
      [644, 116, 5],
      [810, 534, 16],
      [846, 492, 8],
      [261, 304, 9],
    ]) {
      circle(x, y, r, '#8ee8e751', '#acffe9', 2.6);
      circle(x - r * 0.3, y - r * 0.45, Math.max(2, r * 0.23), cream, null);
    }
  }
  function hoop(g, x, y, s, a) {
    const { at, ell, line } = g;
    at(x, y, s, a, () => {
      ell(0, 0, 46, 56, '#1d89862c', '#0d5a63', 21);
      ell(0, 0, 46, 56, null, '#ec8d29', 15);
      ell(0, -3, 46, 56, null, sun, 11);
      line('M-35 -38 Q-19 -61 5 -59 M25 41 L31 35', '#ffffc2', 7);
      for (let i = 0; i < 4; i++)
        at(0, 0, 1, (Math.PI * i) / 2, () => line(i % 2 ? 'M0 -49V-42' : 'M0 -58V-49', '#b36616', 3));
    });
  }
  // The waterline and endpoint inside the glass share a true centimetre scale.
  // Outside it the otter and the reef are deliberately oversized.
  function closeUp(g, cm) {
    const { circle, line, rect, text, clipped, at } = g;
    at(835, 365, 1, 0, () => {
      line('M-94 91 L-155 152', ink, 39);
      line('M-94 91 L-155 152', red, 23);
      circle(0, 4, 128, ink, ink, 8);
      circle(0, 0, 128, sun, ink, 8);
      const edge = new Path2D();
      edge.arc(0, 0, 113, 0, 2 * Math.PI);
      clipped(edge, () => {
        rect(-113, -113, 226, 226, 0, cream, null);
        rect(-113, -53, 226, 170, 0, '#90e9e1', null);
        line('M-100 -53 H112', ink, 4);
        line('M-48 -65 V40', ink, 5);
        for (let j = 0; j <= cm; j++) {
          const y = -53 + 23 * j;
          line('M-48 ' + y + ' h' + (j % 2 ? 14 : 24), ink, 4);
        }
        text('0', -68, -70, 28, ink, 'center', '600', 'Mono');
        const end = -53 + cm * 23;
        line('M-45 ' + end + ' H76', ink, 5);
        circle(-32, end, 12, red, ink, 5);
        line('M38 -42 v68 M24 -26 l14 -16 14 16 M24 11 l14 16 14 -16', ink, 5);
        text(cm + ' cm', 10, 75, 38, ink, 'center', '800', 'Display');
      });
      g.p(edge, null, ink, 5);
    });
  }
  P.scenes[0] = (g, m, t, mode, zh) => {
    const { k, at, p, line, star, circle, ell, text, rect } = g;
    const posed = mode === 'mini' || mode === 'print' || t < 0;
    const d = R.divePose(m, Math.max(0, t));
    const mini = mode === 'mini';
    const bg = P.cached('ocean', 1600, 1056, ocean);
    k.drawImage(bg, 0, 0, 1000, 660);
    const tick = posed ? 0 : d.time;
    const motion = posed ? 0 : Math.sin(tick * 7);
    // Five brass clock rings in perspective.
    const beads = [
      [229, 556, 0.63, 0.51],
      [328, 493, 0.83, 0.32],
      [705, 410, 0.77, -0.41],
      [764, 290, 0.56, -0.29],
      [780, 152, 0.39, 0.3],
    ];
    for (let i = 0; i < beads.length; i++) {
      const [x, y, s, a] = beads[i];
      if (posed || (!d.ascent && d.time >= i + 1) || (d.ascent && i < m.rings - d.rings)) {
        hoop(g, x, y + motion * 4, s, a);
        star(x + s * 39, y - s * 35, s * 19, cream);
      }
    }
    const pearl = (x, y, r) => {
      circle(x, y, r, '#efe1ff', ink, r * 0.15);
      ell(x - r * 0.27, y - r * 0.34, r * 0.45, r * 0.39, '#ffffee', null);
      line(
        'M' +
          (x - r * 0.36) +
          ' ' +
          (y + r * 0.62) +
          ' q' +
          r * 0.55 +
          ' ' +
          r * 0.29 +
          ' ' +
          r +
          ' ' +
          -r * 0.51,
        '#bb97e3',
        r * 0.2,
      );
    };
    if (!mini) {
      pearl(384, 579, 15);
      pearl(448, 605, 19);
      pearl(531, 604, 12);
      pearl(609, 575, 9);
    }
    const success = t === 1 && m.ok;
    const x = posed ? 471 : 495 + Math.sin(t * 4) * 75;
    const z = posed ? 285 : 175 + Math.min(120, d.depth) * 2.14;
    if (!mini) {
      for (let i = 0; i < 7; i++) {
        const phase = (i * 0.137 + tick * 0.44) % 1;
        circle(
          x - 151 - phase * 72 + Math.sin(phase * 17) * 22,
          z + 156 - phase * 248,
          (0.3 + phase) * 10,
          '#e3ffff35',
          '#caffed',
          2,
        );
      }
    }
    const rotation = posed ? -0.33 : d.ascent ? -0.38 + 0.085 * motion : 0.35 + 0.072 * motion;
    at(x, z, mini ? 1.55 : posed ? 1.145 : 0.932, rotation, () => otter(g, motion, t === 1 && !m.ok));
    if (!mini) {
      star(309, 216, 28, '#fff9bd');
      star(300, 181, 11, '#fff9bd');
      star(672, 316, 17, cream, -0.25);
      star(652, 517, 23, '#fffbd5');
      star(679, 532, 8);
    }
    if (m.cm === 4 && mode === 'stage' && (posed || t === 1)) closeUp(g, m.cm);
    if (!posed) {
      if (success)
        for (let i = 0; i < 10; i++)
          star(
            504 + 252 * Math.cos(0.64 * i),
            218 + 142 * Math.sin(0.64 * i),
            7 + 4 * (i % 3),
            sun,
            i * 0.37,
          );
      rect(26, 29, 214, 64, 32, ink, null);
      circle(62, 61, 19, null, cream, 4);
      line('M62 51 V62 L70 67 M57 35 H67', cream, 4);
      text(Math.max(0, 10 - tick).toFixed(2) + ' s', 145, 63, 28, cream, 'center', '600', 'Mono');
      rect(789, 29, 183, 64, 32, ink, null);
      text(
        d.depth < 1 && d.depth > 0 ? Math.round(d.depth * 100) + ' cm' : Math.round(d.depth) + ' m',
        881,
        63,
        30,
        cream,
        'center',
        '600',
        'Mono',
      );
      if (t === 1) {
        rect(200, 522, 600, 92, 46, m.ok ? sun : cream, ink, 7);
        text(
          m.ok
            ? zh
              ? '出水 · ' + m.points + ' 分'
              : 'Home · ' + m.points.toLocaleString('en-US') + ' pts'
            : zh
              ? '时间到 · 0 分'
              : 'Out of time · 0 pts',
          500,
          570,
          42,
        );
      } else if (d.ascent && d.rings >= 3) {
        p(
          'M771 478 L804 481 L817 450 L834 481 L867 476 L855 511 L882 529 L846 537 L844 572 L813 548 L785 567 L784 535 L750 524 L777 504Z',
          sun,
          ink,
          5,
        );
        text('×' + d.rings, 816, 514, 32);
      }
    }
  };
})(globalThis.Press, globalThis.Rewinds);

(function (P) {
  'use strict';
  const { ink, cream, sun, red } = P;
  function cloud(g, x, y, s, color = '#fff7e0') {
    g.at(x, y, s, 0, () =>
      g.p(
        'M-112 9 Q-116 -16 -74 -13 C-74 -50 -31 -46 -25 -32 C-12 -95 67 -64 60 -19 Q102 -28 100 8Z',
        color,
        null,
      ),
    );
  }
  function tree(g, x, y, s, c = '#357769', a = '#62a969') {
    const { at, ell, p, line } = g;
    at(x, y, s, 0, () => {
      ell(0, 3, 41, 9, '#153c453d', null);
      p('M-12 -11C-66 -28 -20 -142 2 -146C27 -148 62 -23 16 -14Z', c, ink, 5);
      p('M-22 -42 Q-38 -74 4 -141 Q-8 -90 -9 -67Z', a, null);
      line('M0 2V-90 M-16 -68L0 -53L16 -79', ink, 5);
    });
  }
  function bus(g, x, y, s) {
    const { at, ell, p, line, rect, circle } = g;
    at(x, y, s, 0, () => {
      ell(0, 48, 123, 16, '#11234465', null);
      rect(-85, -92, 118, 27, 10, '#8c4330', ink, 6);
      line('M-56 -91 V-69M10 -91V-69', sun, 5);
      p(
        'M-109 19 V-49 Q-109 -75 -86 -75 H56 Q85 -75 89 -57 L112 -13 L116 28 Q113 40 96 40 H-101Z',
        sun,
        ink,
        8,
      );
      rect(-106, -3, 148, 26, 0, '#f28937', null);
      for (let q = 0; q < 3; q++) rect(-96 + q * 42, -59, 33, 43, 7, '#81d9d6', ink, 5);
      line('M-88 -32 L-78 -46 M-45 -36 L-36 -48 M-2 -34L7 -46', cream, 5);
      rect(32, -59, 31, 83, 6, '#58a6b9', ink, 5);
      p('M72 -56 Q83 -56 104 -14 H72Z', '#9ddcc4', ink, 5);
      rect(-114, 18, 232, 16, 6, red, ink, 6);
      circle(104, 4, 8, cream, ink, 3);
      for (const u of [-64, 74]) {
        circle(u, 34, 25, ink, null);
        circle(u, 34, 12, '#f4ede1', null);
        circle(u, 34, 5, '#718095', null);
      }
    });
  }
  function tower(g, x, y, s, school = false) {
    const { at, rect, p, circle, line } = g;
    at(x, y, s, 0, () => {
      rect(-96, -108, 192, 116, 2, school ? '#cd5342' : '#ffb781', ink, 5);
      p('M-111 -103L-78 -145H78L110 -103Z', school ? '#265766' : '#e95e47', ink, 6);
      rect(-34, -141, 68, 148, 3, cream, ink, 5);
      line('M1 -159V-224', ink, 4);
      p('M0 -226 Q27 -243 51 -223 Q36 -202 0 -208Z', '#ff5947', ink, 4);
      rect(-39, -168, 77, 28, 2, cream, ink, 4);
      p('M-46 -161L-4 -195L40 -161Z', school ? '#199289' : red, ink, 6);
      for (let a = -1; a <= 1; a += 2)
        for (let b = 0; b < 2; b++) {
          const xx = a * 64;
          rect(xx - 14, -89 + b * 45, 28, 30, 4, '#4d90af', ink, 4);
          line('M' + xx + ' ' + (-87 + b * 45) + 'v26', cream, 3);
        }
      p('M-17 6V-34Q-17 -53 1 -53Q18 -53 18 -34V6Z', '#527385', ink, 5);
      circle(0, -108, 24, '#fff4d2', ink, 4);
      line('M0 -124V-108 L13 -100', ink, 4);
    });
  }
  function alpine(ctx) {
    ctx.scale(ctx.canvas.width / 1000, ctx.canvas.height / 660);
    const g = P.artist(ctx),
      { p, grad, circle, at, ell, line, rect } = g;
    rect(-1, -1, 1002, 662, 0, grad(0, 0, 0, 442, '#889bea', '#d4b0ef', '#ffcb9b'), null);
    circle(682, 129, 90, '#ffe395', null);
    for (const c of [
      [79, 156, 0.86],
      [331, 101, 0.51],
      [821, 145, 1.09],
      [562, 202, 0.61],
      [972, 63, 0.66],
    ])
      cloud(g, ...c);
    for (const a of [
      [0, 274, 1.32],
      [270, 245, 1.12],
      [440, 268, 1.41],
      [751, 258, 1.1],
      [932, 234, 0.96],
    ]) {
      at(...a, 0, () => {
        p('M-186 91L-12 -76Q0 -88 11 -72L149 81Z', '#767bc1', null);
        p('M-8 -75 L9 -17 L-32 12 L-78 89 H-186Z', '#a3a3da', null);
        p('M-67 -23L-9 -81Q-3 -84 5 -79L61 -20L20 -39L14 -11L-11 -31L-25 -23L-32 -39Z', '#fff4dc', null);
      });
    }
    p('M0 247Q89 289 185 292T355 310T528 309T789 315T1000 277V431H0Z', '#534b92', null);
    rect(-5, 317, 1010, 171, 0, '#4fb6cf', null);
    const rand = P.rng(453);
    for (let i = 0; i < 68; i++)
      line('M' + rand() * 1000 + ' ' + (321 + rand() * 109) + 'h' + (10 + rand() * 49), '#a2e3d9', 3);
    for (const [x, y] of [
      [610, 351],
      [326, 378],
    ])
      at(x, y, 0.69, 0, () => {
        p('M-28 -1H28L18 12H-16Z', '#a63240', ink, 4);
        p('M-21 -9L0 -54V-9ZM7 -41L25 -9H7Z', cream, ink, 3);
      });
    p('M0 292 Q163 291 306 386 Q520 448 725 389 Q865 365 1000 338 V660H0Z', '#72bc83', null);
    p('M-5 374 Q159 430 372 412 Q697 391 1005 469 V660H-5Z', '#add275', null);
    for (const x of [22, 60, 242, 262, 315, 404, 561, 596, 958, 1012])
      tree(g, x, 343 + rand() * 72, 0.4 + rand() * 0.8);
    tower(g, 139, 370, 0.88);
    // A tiny orange workshop and the bright pool at the far end.
    at(487, 394, 0.92, 0, () => {
      rect(-63, -102, 132, 110, 4, '#f49e52', ink, 5);
      rect(19, -156, 26, 70, 3, red, ink, 5);
      p('M-78 -91L-56 -125H65L87 -91Z', '#874961', ink, 6);
      for (const xx of [-48, -6, 36]) rect(xx, -75, 27, 35, 4, cream, ink, 4);
      rect(-13, -29, 33, 34, 3, '#277b82', ink, 4);
    });
    ell(845, 420, 163, 54, '#e4e8c2', ink, 6);
    ell(845, 420, 145, 42, '#36bbc4', ink, 5);
    ell(798, 429, 30, 12, null, red, 9, -0.09);
    line(
      'M918 419 V375 Q907 352 892 372V407 M945 419 V375 Q933 352 920 372 M920 381H941M919 393H942',
      cream,
      7,
    );
    p('M-7 431 Q450 485 1007 462V586 Q470 607 -7 535Z', '#635674', ink, 6);
    line('M-7 483 Q450 544 1007 521', '#e2cb9b', 4);
    for (let i = 0; i < 10; i++)
      line('M' + (i * 110 - 15) + ' ' + (513 + i * 10 - 0.65 * i * i) + 'h57', cream, 6);
    for (let i = 0; i < 46; i++) {
      const x = rand() * 990,
        y = 596 + rand() * 73;
      ell(x, y, rand() * 6 + 2, 3, i % 2 ? '#ffeb92' : '#70a867', null);
    }
    for (let i = 0; i < 2; i++) tree(g, i ? 1000 : 0, 671, 1.1);
  }
  P.scenes[3] = (g, m, t, mode, zh) => {
    const { k, text, rect, line, circle } = g;
    const posed = mode === 'mini' || t < 0 || mode === 'print';
    k.drawImage(P.cached('alpine', 1500, 990, alpine), 0, 0, 1000, 660);
    if (mode === 'mini') {
      bus(g, 493, 413, 2.48);
      return;
    }
    const x = posed ? 480 : t < 0.55 ? 122 + 365 * (t / 0.55) : 487 + (351 * (t - 0.55)) / 0.45;
    const y = 455 + x * 0.088 - x * x * 0.000047;
    bus(g, x, y, posed ? 1.31 : 0.88);
    if (!posed || mode === 'stage') {
      const points = [
        [130, 144, '16:00'],
        [484, 203, '16:16'],
        [830, 254, '16:28'],
      ];
      for (let j = 0; j < 3; j++) {
        const [px, py, a] = points[j],
          color = j === 2 && !m.ok ? '#ff9872' : cream;
        line('M' + px + ' ' + (py + 15) + 'v36', ink, 5);
        circle(px, py + 48, 5, ink, null);
        rect(px - 82, py - 28, 164, 59, 27, color, ink, 5);
        text(a, px, py + 3, 30, ink, 'center', '600', 'Mono');
      }
      if (t === 1) {
        rect(228, 560, 544, 73, 36, m.ok ? cream : sun, ink, 6);
        text((zh ? '关门时间 ' : 'Gate closes ') + m.by, 500, 599, 35);
      }
    }
  };
  function schoolyard(ctx) {
    ctx.scale(ctx.canvas.width / 1000, ctx.canvas.height / 660);
    const g = P.artist(ctx),
      { rect, at, p, grad, circle, line } = g;
    rect(-2, -2, 1004, 664, 0, grad(0, 0, 0, 400, '#74c9da', '#bae6df', '#fced91'), null);
    circle(212, 126, 77, '#fff190', null);
    for (const [x, y, s] of [
      [76, 153, 0.69],
      [335, 88, 0.82],
      [725, 130, 1.3],
      [999, 79, 0.91],
    ])
      cloud(g, x, y, s);
    line('M655 74 Q665 64 680 83 Q694 55 720 60 M728 89 Q743 82 752 98Q762 83 774 86', ink, 5);
    p('M0 292Q143 210 345 254Q575 310 735 216Q904 181 1000 220V496H0Z', '#87ab66', null);
    for (const x of [30, 111, 264, 406, 530, 889, 964]) tree(g, x, 382, 0.68 + (x % 7) * 0.1);
    tower(g, 165, 365, 1.03, true);
    p('M0 364 Q300 351 550 389T1000 347V660H0Z', '#c1d05b', null);
    for (let i = 0; i < 1050; i += 40)
      at(i, 375, 1, 0, () => p('M-13 25V-16L0 -34L12 -16V25Z', cream, '#787746', 3));
    rect(-6, 361, 1012, 9, 1, cream, '#787746', 3);
    rect(-6, 392, 1012, 9, 1, cream, '#787746', 3);
    rect(-4, 498, 1010, 166, 0, '#d9964a', ink, 6);
    line('M0 564H1000 M0 642 H1000', '#79432c', 4);
    const rand = P.rng(905);
    for (let i = 0; i < 40; i++)
      line('M' + rand() * 960 + ' ' + (510 + rand() * 143) + 'h' + (28 * rand() + 11), '#eba954', 4);
  }
  function schoolbag(g) {
    const { rect, ell, at, p, line, circle, star } = g;
    ell(15, 173, 207, 29, '#57321e66', null);
    rect(-40, -210, 80, 67, 18, '#17464f', ink, 8);
    rect(-22, -193, 44, 39, 8, '#b7dbbf', ink, 5);
    at(-115, -129, 1, -0.38, () => {
      rect(-29, -39, 29, 122, 6, '#ffbd36', ink, 5);
      p('M-29 -38L-14 -79L0 -38Z', cream, ink, 5);
      p('M-21 -64L-14 -80L-6 -64Z', ink, null);
    });
    rect(-175, -160, 339, 322, 79, '#b73424', ink, 9);
    rect(-157, -184, 286, 356, 82, '#ff6737', ink, 9);
    rect(-130, -164, 243, 293, 67, '#ff9a46', ink, 5);
    rect(-191, 29, 46, 100, 12, '#275660', ink, 7);
    line('M-150 -79V-100Q-145 -152 -94 -174', '#ffe778', 7);
    rect(-134, -63, 272, 196, 36, '#eb4d34', ink, 9);
    line('M-130 -22H134', ink, 6);
    line('M-114 -35H112', '#fc885e', 4);
    rect(75, -27, 22, 52, 8, sun, ink, 6);
    rect(-52, 9, 106, 96, 24, cream, ink, 6);
    circle(0, 57, 36, '#57b5a5', ink, 4);
    star(0, 57, 26, cream, 0.2);
    p('M-74 -122L75 -122L68 -83H-80Z', '#ffeeba', ink, 5);
    line('M-50 -102L47 -102', '#b07646', 4);
  }
  function note(g, m, step, zh) {
    const { rect, line, p, text, circle, at } = g;
    rect(-167, -191, 361, 425, 9, '#452a3c43', null);
    p('M-180 -202 H182 V173 L146 213 H-180 Z', cream, ink, 8);
    p('M182 173 L146 213 V169Z', '#ffe3a3', ink, 4);
    for (let i = 0; i < 9; i++) line('M-174 ' + (-126 + i * 37) + 'h350', '#b2d4ca', 2);
    line('M-152 -199V209', '#f6a596', 3);
    at(-10, -204, 1, -0.09, () =>
      p('M-93 -19H91L85 -9L93 0L86 10L92 24H-93L-87 13L-95 1L-87 -8Z', '#ffca40e6', null),
    );
    text(zh ? '社团接送' : 'CLUB PICKUP', 6, -154, 30, ink, 'center', '600', 'Mono');
    text('16:00', 5, -83, 63, ink, 'center', '800');
    if (step > 0.32 && m.pickup !== '16:00') {
      line('M-104 -74 L109 -94', red, 9);
      at(5, -6, 1, -0.09, () => text('16:40', 0, 0, 65, '#bd312b'));
    } else text(zh ? '音乐会' : 'Concert', 0, -12, 29, '#306568');
    line('M-126 39H146', ink, 4);
    circle(-87, 98, 34, '#61ced8', ink, 5);
    line('M-112 103 q8 9 17 0t17 0t17 0 M-110 115 q8 9 17 0t17 0t13 0', cream, 4);
    circle(-86, 87, 8, cream, null);
    text(zh ? '游泳课' : 'SWIM CLUB', 43, 81, 25, ink, 'center', '600', 'Mono');
    text('16:50', 42, 125, 47);
    if (m.other && step > 0.72) {
      at(-112, 161, 0.96, -0.2, () => {
        rect(-76, -33, 152, 68, 31, '#c3e775', ink, 6);
        text('Jo ✓', 0, 4, 36);
      });
    }
  }
  P.scenes[4] = (g, m, t, mode, zh) => {
    const { k, at } = g;
    k.drawImage(P.cached('schoolyard', 1500, 990, schoolyard), 0, 0, 1000, 660);
    if (mode === 'mini') {
      at(494, 371, 1.56, -0.11, () => schoolbag(g));
      return;
    }
    const q = t < 0 || mode === 'print' ? 1 : t;
    at(340, 366, 1.18, -0.11, () => schoolbag(g));
    const tilt = Math.sin(q * 8) * (1 - q) * 0.12;
    at(691, 324, 1.18, 0.104 + tilt, () => note(g, m, q, zh));
  };
})(globalThis.Press);

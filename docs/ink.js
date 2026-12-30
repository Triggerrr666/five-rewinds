// Small drawing vocabulary shared by the five prints, their thumbnails and the PNG sheet.
globalThis.Press = (function () {
  'use strict';
  const ink = '#142939',
    cream = '#fff5d9',
    sun = '#ffcb4c',
    red = '#fa593c';
  const paths = new Map(),
    layers = new Map();
  function rng(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function path(d) {
    if (d instanceof Path2D) return d;
    if (paths.has(d)) return paths.get(d);
    const shape = new Path2D(d);
    if (paths.size < 950) paths.set(d, shape);
    return shape;
  }
  function makeCanvas(w, h) {
    const el = document.createElement('canvas');
    el.width = w;
    el.height = h;
    return el;
  }
  function cached(key, w, h, draw) {
    if (!layers.has(key)) {
      const el = makeCanvas(w, h);
      draw(el.getContext('2d'));
      layers.set(key, el);
    }
    return layers.get(key);
  }
  function artist(ctx) {
    const k = ctx;
    k.lineJoin = 'round';
    k.lineCap = 'round';
    function paint(shape, fill, stroke, width) {
      if (fill) {
        k.fillStyle = fill;
        k.fill(shape);
      }
      if (stroke && width > 0) {
        k.strokeStyle = stroke;
        k.lineWidth = width;
        k.stroke(shape);
      }
    }
    function p(d, fill, stroke = ink, width = 6) {
      paint(path(d), fill, stroke, width);
    }
    function line(d, color = ink, w = 5) {
      p(d, null, color, w);
    }
    function circle(x, y, r, f, s = ink, w = 5) {
      const d = new Path2D();
      d.arc(x, y, r, 0, 2 * Math.PI);
      paint(d, f, s, w);
    }
    function ell(x, y, rx, ry, f, s = ink, w = 5, a = 0) {
      const d = new Path2D();
      d.ellipse(x, y, rx, ry, a, 0, Math.PI * 2);
      paint(d, f, s, w);
    }
    function rect(x, y, w, h, r, f, s = ink, b = 5) {
      const d = new Path2D();
      d.roundRect(x, y, w, h, r);
      paint(d, f, s, b);
    }
    function at(x, y, scale, rot, draw) {
      k.save();
      k.translate(x, y);
      k.rotate(rot);
      if (Array.isArray(scale)) k.scale(...scale);
      else k.scale(scale, scale);
      draw();
      k.restore();
    }
    function clipped(d, f) {
      k.save();
      k.clip(path(d));
      f();
      k.restore();
    }
    function grad(x1, y1, x2, y2, ...colors) {
      const g = k.createLinearGradient(x1, y1, x2, y2);
      colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
      return g;
    }
    function text(
      value,
      x,
      y,
      size,
      color = ink,
      align = 'center',
      style = '800',
      family = 'Display',
      max = 1000,
    ) {
      k.fillStyle = color;
      k.textAlign = align;
      k.textBaseline = 'middle';
      k.font = style + ' ' + size + 'px "' + family + '", "Microsoft YaHei", sans-serif';
      k.fillText(value, x, y, max);
    }
    function star(x, y, size, c = cream, angle = 0) {
      at(x, y, size / 25, angle, () => p('M0 -29 Q3 -4 22 0 Q3 3 0 29 Q-3 3 -22 0 Q-3 -4 0 -29Z', c, null));
    }
    function grain(seed = 12, opacity = 0.14) {
      const layer = cached('ink' + seed, 640, 440, (g) => {
        const data = g.createImageData(640, 440),
          a = data.data,
          r = rng(seed);
        for (let i = 0; i < a.length; i += 4) {
          const n = r();
          a[i] = n < 0.5 ? 7 : 255;
          a[i + 1] = n < 0.5 ? 22 : 253;
          a[i + 2] = n < 0.5 ? 43 : 239;
          a[i + 3] = Math.floor(180 * r() ** 2.2);
        }
        g.putImageData(data, 0, 0);
      });
      k.save();
      k.globalAlpha = opacity;
      k.drawImage(layer, 0, 0, 1000, 660);
      k.restore();
    }
    function paperDots(x, y, w, h, color, gap = 10, radius = 1.8) {
      for (let j = 0; j < h; j += gap)
        for (let i = (((j / gap) % 2) * gap) / 2; i < w; i += gap)
          circle(x + i, y + j, radius, color, null);
    }
    return { k, p, line, circle, ell, rect, at, clipped, grad, text, star, grain, paperDots };
  }
  const scenes = [];
  function render(ctx, i, m, t, mode = 'stage', zh = false) {
    ctx.save();
    const g = artist(ctx);
    const clip = new Path2D();
    clip.rect(0, 0, 1000, 660);
    ctx.clip(clip);
    scenes[i](g, m, t, mode, zh);
    if (mode !== 'mini') g.grain(12, 0.14);
    ctx.restore();
  }
  return { ink, cream, sun, red, artist, scenes, cached, makeCanvas, render, rng };
})();

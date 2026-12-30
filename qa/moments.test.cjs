const { test } = require('node:test');
const assert = require('node:assert/strict');
require('../docs/measurements.js');
require('../docs/moments.js');
require('../docs/words.js');
const { Rewinds: R, rewindData: D, RewindCopy: C } = globalThis;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, String(a) + ' != ' + String(b));

test('all 48 settings have readable evidence, a distinct comparison and a round trip in both languages', () => {
  let count = 0;
  for (const [i, r] of R.records.entries()) {
    for (let v = r.min; v <= r.max; v++) {
      count++;
      for (const zh of [false, true]) {
        const values = R.initial();
        values[i] = v;
        const state = { index: i, values, zh };
        assert.deepEqual(R.decode(R.encode(state)), state);
        const a = C.panel(i, v, zh);
        assert.ok(R.valid(i, a.alt) && a.alt !== v);
        assert.ok(a.number || a.options[v]);
        for (const t of [
          a.intro,
          a.altText,
          a.choice,
          a.verdict,
          a.effect,
          a.chapter,
          a.one,
          a.two,
          a.proof,
          a.note,
          a.compare,
          ...a.card,
        ]) {
          assert.equal(typeof t, 'string');
          assert.ok(t.length > 1 && !/undefined|NaN|null/.test(t));
        }
        assert.ok(a.rows.length >= 3);
      }
    }
    for (const n of [r.min - 1, r.max + 1, NaN, 1.5, Infinity, null, String(r.min)])
      assert.throws(() => R.moment(i, n), RangeError);
  }
  assert.equal(count, 48);
});
test('5,022 postcards can each be shared from any of the five scenes in both languages', () => {
  const settings = R.records.reduce(
    (pref, r) => {
      const range = Array.from({ length: r.max - r.min + 1 }, (_, j) => r.min + j);
      return pref.flatMap((prefix) => range.map((n) => [...prefix, n]));
    },
    [[]],
  );
  assert.equal(settings.length, 5022);
  const links = new Set();
  for (const values of settings)
    for (const index of R.records.keys())
      for (const zh of [true, false]) {
        const state = { index, values, zh };
        const url = R.encode(state);
        assert.deepEqual(R.decode(url), state);
        links.add(url);
      }
  assert.equal(links.size, 50220);
});
test('malformed fragments never inject markup or replace a valid sibling setting', () => {
  const normal = { index: 0, values: [54, 2, 0, 4, 1], zh: false };
  for (const hash of [
    '',
    '#',
    '##',
    '#__proto__',
    '<svg onload=alert()>',
    '#dive/-1.22.02.9.03',
    '#unlisted/55.1.1.8.0',
  ])
    assert.deepEqual(R.decode(hash), normal);
  assert.deepEqual(R.decode('#birch/55.2.xx.7.2/zh'), { index: 3, values: [55, 2, 0, 7, 2], zh: true });
  assert.deepEqual(R.decode('#dive/' + '1'.repeat(30000)), normal);
});
test('depth at each stored 20 Hz sample, the turning point and the exact final instant', () => {
  assert.equal(D.dives.length, 31);
  for (const [i, d] of D.dives.entries()) {
    assert.equal(d.tenths, i + 30);
    assert.equal(d.samples.length, Math.ceil(d.elapsed * 20) + 1);
    for (const [j, z] of d.samples.entries()) near(R.divePose(d, j / 20 / d.elapsed).depth, z / 100);
    const turn = R.divePose(d, d.tenths / 10 / d.elapsed);
    assert.ok(turn.ascent);
    near(turn.depth, d.metres);
    const finish = R.divePose(d, 1);
    near(finish.depth, d.samples.at(-1) / 100);
    assert.equal(finish.rings, d.rings);
    assert.equal(finish.points, d.points);
    assert.deepEqual(R.divePose(d, 2), finish);
    assert.equal(d.display, (Math.floor(d.elapsed * 100) / 100).toFixed(2));
  }
});
test('120 Hz events cannot fire a fractional tick early. Score drops to zero on timeout', () => {
  for (const d of D.dives) {
    let points = 0,
      rings = 0;
    for (const tick of new Set(d.events.map((e) => e[0]))) {
      const t = tick / 120;
      if (t > d.elapsed) continue;
      const prev = R.divePose(d, (tick - 0.5) / 120 / d.elapsed);
      assert.equal(prev.rings, rings);
      assert.equal(prev.points, points);
      for (const [at, k, p] of d.events)
        if (at === tick) {
          points += p;
          if (k === 'ring' || k === 'magnet') rings++;
        }
      const here = R.divePose(d, t / d.elapsed);
      if (t < d.elapsed) assert.equal(here.points, points);
      assert.equal(here.rings, rings);
    }
    const bonus = d.elapsed >= 9 ? 250 : 0;
    assert.equal(d.points, d.status === 'home' ? points + 2 * d.metres + bonus : 0);
  }
});
test('the defining adjacent dives and the surprising puffer shortcut', () => {
  const d = R.moment(0, 54),
    out = R.moment(0, 55);
  assert.deepEqual([d.ok, d.display, d.metres, d.rings, d.points, d.cm], [true, '9.81', 108, 5, 1561, 0]);
  assert.deepEqual([out.ok, out.display, out.metres, out.points, out.cm], [false, '10.00', 110, 0, 4]);
  assert.ok(R.moment(0, 51).elapsed < R.moment(0, 50).elapsed);
  assert.equal(C.bars(false).filter((x) => x.level === 0).length, 6);
  assert.equal(Math.max(...C.bars(true).map((b) => b.level)), 1561);
  assert.equal(d.events.filter((e) => e[1] === 'pop').length, 1);
});
test('cat paths stop at the two actual landings and reproduce all three bell & fish masks', () => {
  const { paths, rate } = D.circus;
  assert.equal(rate, 120);
  assert.deepEqual(
    paths.map((p) => p.end),
    [190, 169],
  );
  for (const [i, path] of paths.entries()) {
    assert.equal(path.points.length, path.end + 1);
    path.points.forEach(([x, y], j) => {
      const p = R.catPose(i, j / rate);
      near(x, p[0]);
      near(y, p[1]);
    });
    assert.deepEqual(R.catPose(i, 99), path.points.at(-1));
    assert.deepEqual(R.catPose(i, -1), path.points[0]);
  }
  for (const [v, mask] of [1, 6, 7].entries()) {
    const m = R.moment(1, v);
    const collected = m.active
      .flatMap((i) => paths[i].events)
      .filter((e) => ['bell', 'fish'].includes(e[1]))
      .reduce((s, e) => s | (1 << e[2]), 0);
    assert.equal(collected, mask);
    assert.equal(m.ok, v === 2);
    assert.equal(m.fish, v > 0);
    assert.equal(m.bells, v === 2 ? 2 : 1);
    assert.equal(m.stars, v === 2 ? 3 : 0);
  }
});
test('three 19 by 19 swatches and the uncertain museum label', () => {
  assert.equal(D.stitches.length, 3);
  assert.ok(D.stitches.every((s) => s.length === 19 && s.every((row) => row.length === 19)));
  assert.equal(R.moment(2, 0).span, 184);
  assert.equal(R.moment(2, 1).span, null);
  assert.equal(R.moment(2, 1).year, 'ca. 1920');
});
test('all nine gate choices agree with the earliest possible three-stop schedule', () => {
  for (let v = 0; v <= 8; v++) {
    const m = R.moment(3, v);
    const earliest = 4 + 12 + 3 + 9;
    assert.equal(m.arrival, '16:28');
    assert.equal(m.by, '16:' + (20 + v));
    assert.equal(m.short, earliest - 20 - v);
    assert.equal(m.ok, earliest <= 20 + v);
  }
});
test('new notice keeps the conflict visible until the assignment changes', () => {
  const [a, b, c] = [0, 1, 2].map((v) => R.moment(4, v));
  assert.deepEqual([a.arrival, a.slack, b.arrival, b.short], ['16:25', 25, '17:05', 15]);
  assert.equal(c.pickup, b.pickup);
  assert.equal(c.slack, null);
  assert.equal(c.other, true);
  assert.deepEqual([a.ok, b.ok, c.ok], [true, false, true]);
});

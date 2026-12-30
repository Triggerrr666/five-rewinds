// Discrete controls select documented samples. Only the illustration interpolates.
globalThis.Rewinds = (function (data) {
  'use strict';
  const { dives, circus } = data;
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const pad = (n) => String(n).padStart(2, '0');
  const clock = (n) => pad(Math.floor(n / 60)) + ':' + pad(n % 60);
  const records = [
    {
      id: 'dive',
      title: 'Ten Ticks Deep',
      day: 29,
      kind: 'Slapjam #4',
      min: 30,
      max: 60,
      start: 54,
      color: '#48d8cf',
      url: 'https://trigger-lee.itch.io/ten-ticks-deep',
      evidence: 'https://itch.io/jam/slapjam-ai-4/rate/5825268',
    },
    {
      id: 'troupe',
      title: 'The Flying Copycats',
      day: 29,
      kind: 'NetJam #1',
      min: 0,
      max: 2,
      start: 2,
      color: '#ffb698',
      url: 'https://netcade.com/game/the-flying-copycats',
      evidence: 'https://netcade.com/jams/netjam-1/entries/jen_01MAZKW9H0NHGXMDDSFERE19DF',
    },
    {
      id: 'wool',
      title: 'Oddwool',
      day: 28,
      kind: 'Fly.io Hack-mas',
      min: 0,
      max: 1,
      start: 0,
      color: '#f8ca51',
      url: 'https://triggerrr666.github.io/oddwool/',
      evidence: 'https://github.com/Triggerrr666/oddwool',
    },
    {
      id: 'birch',
      title: 'Bell Gap',
      day: 28,
      kind: 'Knolo',
      min: 0,
      max: 8,
      start: 4,
      color: '#a5bcf7',
      url: 'https://triggerrr666.github.io/bell-gap/',
      evidence: 'https://github.com/Triggerrr666/bell-gap',
    },
    {
      id: 'notice',
      title: 'After Class',
      day: 28,
      kind: 'Sentry',
      min: 0,
      max: 2,
      start: 1,
      color: '#c4d879',
      url: 'https://triggerrr666.github.io/after-class/',
      evidence: 'https://dev.to/trigger_lee/a-cache-hit-hid-a-15-minute-pickup-conflict-1ho5',
    },
  ];
  const initial = () => records.map((r) => r.start);
  const valid = (index, v) =>
    !!records[index] && Number.isInteger(v) && v >= records[index].min && v <= records[index].max;
  const integer = (s) => (/^\d{1,3}$/.test(s || '') ? Number(s) : NaN);
  function decode(hash) {
    const [id, settings, language] = String(hash).replace(/^#/, '').slice(0, 100).split('/');
    const n = records.findIndex((r) => r.id === id);
    const index = Math.max(0, n);
    const nums = (settings || '').split('.').map(integer);
    const values = initial().map((v, i) => (n >= 0 && valid(i, nums[i]) ? nums[i] : v));
    return { index, values, zh: language === 'zh' };
  }
  const encode = ({ index, values, zh }) =>
    '#' + records[index].id + '/' + values.join('.') + (zh ? '/zh' : '');
  function moment(index, v) {
    if (!valid(index, v)) throw RangeError('Unexpected moment setting');
    switch (index) {
      case 0: {
        const d = dives[v - 30];
        const cm = d.samples.at(-1);
        return { ...d, seconds: d.elapsed, cm, ok: d.status === 'home' };
      }
      case 1: {
        const active = v === 2 ? [0, 1] : [v];
        const end = Math.max(...active.map((i) => circus.paths[i].end));
        const s = circus.stages[v];
        return {
          active,
          seconds: end / circus.rate,
          ok: s.win,
          fish: !!(s.mask & 4),
          bells: (s.mask & 1) + ((s.mask >> 1) & 1),
          stars: s.score,
        };
      }
      case 2:
        return { ok: v === 0, year: v ? 'ca. 1920' : '1902', span: v ? null : 1979 - 1795, seconds: 2.6 };
      case 3: {
        const earliest = 16 * 60 + 16,
          arrival = earliest + 12,
          deadline = 16 * 60 + 20 + v;
        return {
          arrival: clock(arrival),
          by: clock(deadline),
          short: arrival - deadline,
          seconds: 3.4,
          ok: arrival <= deadline,
        };
      }
      case 4: {
        const pickup = v === 0 ? 960 : 1000,
          arrival = pickup + 25;
        return {
          pickup: clock(pickup),
          arrival: clock(arrival),
          other: v === 2,
          short: v === 2 ? 0 : Math.max(0, arrival - 1010),
          slack: v === 2 ? null : 1010 - arrival,
          ok: v !== 1,
          seconds: 3.6,
        };
      }
      default:
        throw RangeError('Unknown moment');
    }
  }
  function divePose(d, t) {
    t = clamp(t, 0, 1);
    const time = t * d.elapsed,
      a = d.samples;
    const i = Math.min(a.length - 2, Math.floor(time * 20));
    const nextTime = Math.min((i + 1) / 20, d.elapsed);
    const weight = t === 1 ? 1 : clamp((time - i / 20) / (nextTime - i / 20 || 1), 0, 1);
    const depth = mix(a[i], a[i + 1], weight) / 100;
    const ascent = time + 1e-9 >= d.tenths / 10;
    let rings = 0,
      points = 0;
    for (const [tick, event, p] of d.events) {
      if (tick > Math.floor(time * 120 + 1e-7)) break;
      if (event === 'ring' || event === 'magnet') rings++;
      points += p;
    }
    return { depth, time, ascent, rings, points: t >= 1 ? d.points : points };
  }
  function catPose(id, seconds) {
    const path = circus.paths[id],
      tick = clamp(seconds * circus.rate, 0, path.end);
    const a = path.points[Math.floor(tick)],
      b = path.points[Math.ceil(tick)];
    return [mix(a[0], b[0], tick % 1), mix(a[1], b[1], tick % 1)];
  }
  return { clamp, mix, pad, clock, records, valid, encode, decode, moment, divePose, catPose, initial };
})(globalThis.rewindData);

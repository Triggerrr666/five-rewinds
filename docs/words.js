// Every panel pairs a real project with a specific change a reader can try.
globalThis.RewindCopy = (function (R, data) {
  'use strict';
  const seconds = (n) => (n / 10).toFixed(1) + ' s';
  const comma = (n) => n.toLocaleString('en-US');
  const remaining = (cm) => (cm < 100 ? cm + ' cm' : (cm / 100).toFixed(2) + ' m');
  function panel(i, v, zh) {
    const m = R.moment(i, v);
    const tr = (en, cn) => (zh ? cn : en);
    if (i === 0) {
      const later = v === 54,
        alt = later ? 55 : 54;
      const points = comma(m.points);
      const dist = remaining(m.cm);
      const number = seconds(v);
      return {
        intro: tr(
          'One breath lasts ten seconds. Turn at 5.4 s, then 5.5 s. How many points make it home?',
          '小海獭一口气能潜十秒。把折返时间从 5.4 秒调到 5.5 秒，它还能带回多少分？',
        ),
        choice: tr('Turn back after', '下潜多久后折返'),
        number,
        altText: tr(
          'A scarf-wearing otter dives past coral, pearls and a golden ring.',
          '系着围巾的小海獭潜入珊瑚、珍珠与金环之间。',
        ),
        verdict: m.ok
          ? tr(points + ' points banked', '成功带回 ' + points + ' 分')
          : tr('Time’s up · 0 points', '时间到 · 0 分'),
        effect: m.ok
          ? tr(
              'Down ' + m.metres + ' m and back in ' + m.display + ' s.',
              '下潜 ' + m.metres + ' 米，' + m.display + ' 秒回到水面。',
            )
          : tr('Still ' + dist + ' below the surface at 10.00 s.', '10.00 秒时离水面还差 ' + dist + '。'),
        chapter: tr('Four centimetres from home', '离回家只差四厘米'),
        one: tr(
          'One of my last requests of 2026 was to go back and test the games again. Here’s the run I’d keep. Swim straight down in Sunny Shallows, turn at 5.4 seconds and catch five rings on the way up. Even the last second pays a bonus.',
          '2026 年快结束时，我特意要求把做完的游戏再测一遍。这趟最值得留念。在浅滩一路直潜，5.4 秒时折返，上浮途中穿过五个金环，最后一秒出水还能拿到额外奖励。',
        ),
        two: tr(
          'Wait one more tenth and the ten seconds run out about four centimetres short. The game keeps nothing. I kept the failed dive. It’s the one that explains the whole game.',
          '再等十分之一秒，十秒用尽，海獭距水面还差约四厘米。游戏里一分也留不下。这一趟失败我想留着，它把整个游戏讲明白了。',
        ),
        proof: tr('Score by turn time', '折返时刻与得分'),
        rows: [
          [tr('Turn back after', '折返时刻'), number],
          [tr('Deepest point', '最大深度'), m.metres + ' m'],
          [tr('Rings collected', '穿过金环'), m.rings],
          [tr('Score at ' + m.display + ' s', m.display + ' 秒时得分'), points, true],
        ],
        note: tr(
          'Pick a bar to compare 31 straight dives from v1.1.0. Try 5.0 and 5.1 too. The later turn gets home sooner thanks to a golden puffer.',
          '点选柱条，对比 1.1.0 版的 31 次直潜。再比较 5.0 秒和 5.1 秒，后折返的海獭借助金河豚反而更早到家。',
        ),
        alt,
        compare: later ? tr('Wait 0.1 s longer', '再多等 0.1 秒') : tr('Turn at 5.4 s', '回到 5.4 秒'),
        card: [
          tr('Turn at ', '折返 ') + number,
          m.ok
            ? tr(points + ' pts · home in ' + m.display + ' s', points + ' 分 · ' + m.display + ' 秒出水')
            : tr('0 pts · ' + dist + ' short', '0 分 · 还差 ' + dist),
        ],
      };
    }
    if (i === 1) {
      const options = tr(['Left jump', 'Right jump', 'Together'], ['左边一跳', '右边一跳', '两跳合演']);
      return {
        intro: tr(
          'Two bells hang over a circus ring. Launch one cat, then let its jump play again beside the next. Which bell needs a friend?',
          '马戏团的两只铃悬在空中。先让一只猫起跳，再让它和同伴一起重演，听听哪只铃还没响。',
        ),
        choice: tr('Keep which jumps?', '保留哪几跳？'),
        options,
        altText: tr(
          'Two trapeze bells, a bonus fish and acrobat cats under the big top.',
          '马戏团帐篷下的两枚金铃、奖励小鱼与飞猫。',
        ),
        verdict: m.ok
          ? tr('Both bells · 3 medals', '双铃齐响 · 3 枚奖章')
          : tr('One bell still silent', '还有一只铃没响'),
        effect: m.ok
          ? tr('Two jumps and a bonus fish.', '两次跳跃，还捞到一条奖励小鱼。')
          : m.fish
            ? tr('The fish is yours. The left bell is quiet.', '拿到了鱼，左边的铃还没响。')
            : tr('The right bell is out of reach.', '还差右边的铃。'),
        chapter: tr('The first jump gets a second life', '再跳一次，带上第一跳'),
        one: tr(
          'I wanted this little circus to be legible on a phone. The trick in Double Act is easy to overlook on a small screen. A cat you’ve already launched comes back to help with the next shot.',
          '我想让手机上的小马戏团也一眼就能看懂。第一幕有个容易错过的细节，打出去的那只猫会在下一次出手时回来帮忙。',
        ),
        two: tr(
          'I saved both jumps from the first public build. Isolate the long one and it looks like a perfect shot. It gets a bell and a fish, and still loses. The short jump is doing the other half of the work.',
          '这里存了首个公开版本的两条轨迹。单看远处的一跳，铃也撞了，鱼也拿了，却没过关。原来近处的一跳也在出力。',
        ),
        proof: tr('Double Act · first stage', '双猫合演 · 第一幕'),
        rows: [
          [tr('Bells rung', '敲响铃铛'), m.bells + ' / 2'],
          [tr('Bonus fish', '奖励小鱼'), m.fish ? '1 / 1' : '0 / 1'],
          [tr('Medals', '奖章'), m.stars + ' / 3', true],
        ],
        note: tr(
          'Positions and hits come from the two recorded paths at 120 ticks per second in v1.0.0. Both start at the same spot.',
          '位置和碰撞来自 1.0.0 版每秒 120 次计算的两条轨迹。两只猫从同一点起飞。',
        ),
        alt: m.ok ? 1 : 2,
        compare: m.ok
          ? tr('Play just the long jump', '播放远处的一跳')
          : tr('Play both jumps', '播放两猫合演'),
        card: [
          options[v],
          tr(m.bells + '/2 bells · ' + m.stars + ' medals', m.bells + '/2 只铃 · ' + m.stars + ' 枚奖章'),
        ],
      };
    }
    if (i === 2) {
      const options = tr(['Keep 1902', 'Remove date'], ['保留 1902', '拿掉日期']);
      return {
        intro: tr(
          'A teapot, a cat and a plane became a knitted timeline. Pull the year off the cat’s label. What can the sweater still say for certain?',
          '茶壶、猫咪和飞机织成了一条时间线。拿掉猫咪标签上的年份，这件毛衣还能肯定地说出什么？',
        ),
        choice: tr('The middle museum label', '中间那张藏品标签'),
        options,
        altText: tr(
          'A red knitted sweater with three rows of museum motifs and a hanging tag.',
          '红毛衣织入三种博物馆藏品纹样，旁边挂着一枚吊牌。',
        ),
        verdict: m.ok
          ? tr('184 years in yarn', '毛线上织了 184 年')
          : tr('An estimate in the middle', '中间是个约数'),
        effect: m.ok
          ? tr('Three dated objects, from 1795 to 1979.', '三件都有日期，横跨 1795 至 1979 年。')
          : tr('A different cat, around 1920. The tag changes.', '换了一只约 1920 年的猫，吊牌也跟着换。'),
        chapter: tr('An honest little diamond', '一枚诚实的小菱形'),
        one: tr(
          'My oddest souvenir of December was a sweater made of museum records. A French teapot, Girl with Cat and the Gossamer Albatross each got a square of just 19 by 19 stitches.',
          '我在十二月最奇特的纪念品是件用馆藏档案织成的毛衣。一把法国茶壶、一幅《女孩与猫》和一架人力飞机，各分到 19 × 19 格针脚。',
        ),
        two: tr(
          'In a rehearsal we took away the cat’s date. Oddwool found a different cat with an approximate year. The endpoints still give 184 years, but the label promises three exact dates. I like that the knitting admits what went missing.',
          '演练时我们拿掉了猫咪的年份。Oddwool 又找到一只只有大致年代的猫。首尾仍差 184 年，可吊牌要求三个日期都准确。于是，针织的小菱形替下了数字。',
        ),
        proof: tr('Three Smithsonian records', '三件史密森尼藏品'),
        rows: [
          [tr('French Revolutionary Teapot', '法国大革命时期的茶壶'), '1795'],
          [
            m.ok ? tr('Girl with Cat', '女孩与猫') : tr('Cat from a Ball Toss Game', '投球游戏中的猫'),
            m.year,
            true,
          ],
          [tr('Gossamer Albatross', '薄纱信天翁号'), '1979'],
        ],
        note: tr(
          'A saved rehearsal. The substitute takes a fourth lookup. No museum request is sent from this page.',
          '重现已记录的演练。替补要多查一次，共四次。本页不向博物馆发请求。',
        ),
        alt: 1 - v,
        compare: options[1 - v],
        card: [
          options[v],
          m.ok
            ? tr('184 years · 3 exact dates', '184 年 · 3 个确定年份')
            : tr('A diamond for ca. 1920', '用菱形表示约 1920 年'),
        ],
      };
    }
    if (i === 3) {
      const number = '+' + v + tr(' min', ' 分钟');
      const miss = m.short + tr(m.short === 1 ? ' minute' : ' minutes', ' 分钟');
      return {
        intro: tr(
          'Three pickups. Each pair works on its own. Can one driver do all three if the pool agrees to keep its desk open a little longer?',
          '三站接送，任选两站都能赶上。如果泳池同意晚一点关门，一个司机能赶上全部三站吗？',
        ),
        choice: tr('Extend closing by', '延长开放'),
        number,
        altText: tr(
          'A school bus crosses the mountains from Alder to Birch to Cove.',
          '校车从 Alder 出发，翻山经 Birch 抵达 Cove。',
        ),
        verdict: m.ok
          ? tr('A fit, if approved', '如果获批，刚好赶上')
          : tr('Still ' + miss + ' short', '还差 ' + miss),
        effect: tr(
          'Arrive at ' + m.arrival + '. The desk closes at ' + m.by + '.',
          '预计 ' + m.arrival + ' 到达，服务台 ' + m.by + ' 关闭。',
        ),
        chapter: tr('Two answers for the same stop', '中间一站，两个答案'),
        one: tr(
          'I kept this route because every pair of stops has an alibi. From Alder, the earliest I can start at Birch is 16:16. To make Cove by 16:20, I’d have to start at Birch by 16:08. Both sound reasonable until they share a clock.',
          '这条路线值得留着，因为两两组合都能走通。从 Alder 过来，最早 16:16 才能在 Birch 开始。为了 16:20 到达 Cove，最迟却得在 16:08 开始。放在同一只钟上，矛盾才露出来。',
        ),
        two: tr(
          'Leaving Birch open all afternoon changes nothing. The four minutes on the first desk, twelve on the road, three at Birch and nine more on the road add up to 28 minutes. One extra minute at Cove matters only after the first seven.',
          'Birch 整个下午都开放也无济于事。第一站 4 分钟，路上 12 分钟，第二站 3 分钟，再开 9 分钟，共 28 分钟。泳池多给的第八分钟，才让接送变得可行。',
        ),
        proof: tr('Earliest possible run', '最早到达时间'),
        rows: [
          ['Alder Hall', '16:00'],
          ['Birch Workshop', '16:16'],
          ['Cove Pool', m.arrival],
          [tr('Proposed cutoff', '拟议关门时间'), m.by, true],
        ],
        note: tr(
          'Bell Gap’s fictional Friday route. Only the proposed cutoff changes. No request is sent.',
          'Bell Gap 的虚构周五行程。这里只修改提议中的关门时间，没有发出请求。',
        ),
        alt: m.ok ? 7 : 8,
        compare: m.ok
          ? tr('Take back one minute', '少给一分钟')
          : tr('Try the full eight minutes', '试试延长八分钟'),
        card: [
          tr('Pool closes at ', '泳池关门 ') + m.by,
          m.ok ? tr('Just in time if approved', '如果获批，刚好赶上') : tr(miss + ' short', '还差 ' + miss),
        ],
      };
    }
    const options = tr(['First note', 'Correction', 'Jo helps'], ['原通知', '更正后', 'Jo 帮忙']);
    return {
      intro: tr(
        'Jazz band moved pickup from 16:00 to 16:40. Swim club still ends at 16:50, across town. Can Alex get there in time?',
        '爵士乐团把接送时间从 16:00 改到 16:40。城市另一头的游泳课还是 16:50 结束，Alex 还赶得上吗？',
      ),
      choice: tr('Read the plan', '选择安排'),
      options,
      altText: tr(
        'A schoolbag beside a handwritten pickup notice with two club times.',
        '书包旁的接送便条写着两个社团的时间。',
      ),
      verdict: m.other
        ? tr('Two pickups, two people', '两个人，各接一站')
        : m.ok
          ? tr('25 minutes to spare', '还剩 25 分钟')
          : tr('15 minutes late', '要迟到 15 分钟'),
      effect: m.other
        ? tr('Jo takes swim. Alex stays with jazz band.', 'Jo 去游泳课，Alex 留在爵士乐团。')
        : tr(
            'Alex reaches swim at ' + m.arrival + '. Pickup is at 16:50.',
            'Alex 将在 ' + m.arrival + ' 到达泳池，接送时间为 16:50。',
          ),
      chapter: tr('The warning that never rang', '一条没响起的警报'),
      one: tr(
        'The most unsettling number in my December tests was zero. A pickup note changed, but its ID stayed the same. A cache looking only at the ID returned the old time and raised zero warnings for a fifteen-minute conflict.',
        '在我十二月的测试里，最令人不安的数字是零。一条接送通知改了内容，编号却没变。只认编号的缓存交回旧时间，明明有十五分钟的冲突，警报数却是零。',
      ),
      two: tr(
        'I wanted to keep the ordinary part of the fix here. Read the corrected note, then change the plan. Jo can take swim without anyone having to reinterpret what the band director wrote.',
        '我想在这里留下解法中最日常的部分。先读准更正的通知，再调整安排。让 Jo 去游泳课，无须再解读一次乐团发来的话。',
      ),
      proof: tr('Monday’s pickup note', '周一接送单'),
      rows: [
        [tr('Jazz band · Alex', '爵士乐团 · Alex'), m.pickup],
        [tr('Drive across town', '跨城车程'), m.other ? '—' : tr('25 min', '25 分钟')],
        [tr('Swim club · ', '游泳课 · ') + (m.other ? 'Jo' : 'Alex'), '16:50'],
        [tr('Alex at swim', 'Alex 到泳池'), m.other ? '—' : m.arrival, true],
      ],
      note: tr(
        'Fictional families from an After Class test case. The comparison replays saved inputs locally.',
        '人物来自 After Class 的虚构测试案例。这里在本机重放已保存的输入。',
      ),
      alt: m.ok ? 1 : 2,
      compare: m.ok
        ? tr('Keep Alex on both pickups', '让 Alex 接两站')
        : tr('Hand swim to Jo', '让 Jo 去游泳课'),
      card: [
        options[v],
        m.other
          ? tr('One pickup each', '每人接一站')
          : m.ok
            ? tr('25 minutes to spare', '还剩 25 分钟')
            : tr('15 minutes late', '迟到 15 分钟'),
      ],
    };
  }
  function bars(zh) {
    return data.dives.map((d) => ({
      label: seconds(d.tenths) + ' · ' + comma(d.points) + (zh ? ' 分' : ' points'),
      value: d.tenths,
      level: d.points,
    }));
  }
  function about(zh) {
    return zh
      ? [
          '我是 Trigger。这是我 2026 年最后几天做的五个项目。回顾时，我请 Codex 重新测试、找出容易被忽略的边界。这里收下的正是那些一改就会得出另一个答案的小决定。',
          '点画面播放，切换下方的项目，或用方向键浏览。试过五幕后，可以保存一张带有你所有选择的明信片。分享链接也会记住这些选择。',
          '日期按 UTC 记录。前两幕根据游戏实测轨迹重画，后三幕根据保存的案例演示。插画和回放动画做了简化，原作和记录可从各幕访问。',
          'Trigger 确定了项目优先级，提出复核要求。Codex 负责实现、绘图、测试和文字。此页不使用分析服务。明信片在本机生成。',
        ]
      : [
          'I’m Trigger. Here are five projects from the last days of my 2026. I asked Codex to test the games again and look for the edges I might have missed. I wanted my archive to keep the tiny decisions that changed the answer.',
          'Press play or tap a picture. Change a setting. Pick the next project below or use the arrow keys. Save all five choices in a postcard or share them in a link.',
          'Dates use UTC. The first two scenes follow recorded game runs. The other three illustrate saved cases. The drawings simplify the motion. Each page links back to its original and its evidence.',
          'Trigger set the project priorities and asked for a review. Codex wrote the code, illustrations, tests and text. No analytics. Your postcard is drawn on this device.',
        ];
  }
  return { panel, bars, about };
})(globalThis.Rewinds, globalThis.rewindData);

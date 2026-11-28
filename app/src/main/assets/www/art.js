/* 공룡과 배경 그림 (모두 SVG 문자열로 그립니다) */
(function () {
  const O = '#3a2e2a';
  const st = `stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  let uidN = 0;
  const uid = (p) => `${p}${++uidN}`;

  const eye = (x, y, r = 13) => `
    <g class="eye">
      <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.12}" fill="#fff" stroke="${O}" stroke-width="3"/>
      <circle cx="${x + r * 0.18}" cy="${y + r * 0.12}" r="${r * 0.62}" fill="${O}"/>
      <circle cx="${x + r * 0.42}" cy="${y - r * 0.22}" r="${r * 0.26}" fill="#fff"/>
      <circle cx="${x - r * 0.05}" cy="${y + r * 0.42}" r="${r * 0.12}" fill="#fff"/>
    </g>`;
  const blush = (x, y, rx = 12) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.6}" fill="#ff8fa3" opacity=".6"/>`;
  const smile = (x1, y, x2, d = 12) =>
    `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + d} ${x2} ${y - 2}" fill="none" ${st} stroke-width="3.5"/>`;
  const dots = (list, c) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  const leg = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) * 0.42}" fill="${c}" ${st}/>`;

  /* ---------- 공룡들 ---------- */
  const D = {};

  // 티라노사우루스 '티노'
  D.trex = (c = { b: '#8ED36F', d: '#74BD58', belly: '#DDF5B8', s: '#66AE4C' }) => `
    <g class="tail"><path d="M125 200 Q55 192 8 140 Q30 218 135 248 Z" fill="${c.b}" ${st}/></g>
    ${leg(132, 226, 48, 74, c.d)}
    <ellipse cx="185" cy="200" rx="86" ry="68" fill="${c.b}" ${st}/>
    <ellipse cx="212" cy="220" rx="52" ry="42" fill="${c.belly}"/>
    ${dots([[150, 168, 9], [128, 198, 6], [168, 148, 6], [118, 175, 5]], c.s)}
    ${leg(200, 236, 50, 64, c.b)}
    <g class="arm"><path d="M250 206 q22 -6 32 10 q-3 7 -10 2 q2 9 -7 10 q-5 -10 -16 -12 z" fill="${c.b}" ${st}/></g>
    <g class="head">
      <path d="M215 122 C215 62 260 46 300 48 C350 50 374 80 374 112 C374 150 342 166 300 166 C250 166 215 156 215 122 Z" fill="${c.b}" ${st}/>
      <path d="M280 146 l6 10 l5 -9 Z M305 152 l5 10 l5 -10 Z M330 148 l5 9 l4 -10 Z" fill="#fff" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>
      <path class="mouth" d="M262 138 Q312 162 362 128" fill="none" ${st}/>
      <circle cx="361" cy="94" r="3.5" fill="${O}"/>
      ${dots([[250, 82, 7], [236, 106, 5], [272, 63, 5]], c.s)}
      ${eye(305, 92, 15)}
      ${blush(343, 126)}
    </g>`;

  // 트리케라톱스 '트리'
  D.tri = (c = { b: '#F7B267', d: '#E39A4E', belly: '#FFE3BF', frill: '#F4845F', horn: '#FFF6E0', beak: '#C98A3B' }) => `
    <g class="tail"><path d="M95 205 Q32 210 6 178 Q36 248 105 242 Z" fill="${c.b}" ${st}/></g>
    ${leg(96, 232, 40, 68, c.d)}${leg(214, 232, 40, 68, c.d)}
    <ellipse cx="170" cy="205" rx="106" ry="62" fill="${c.b}" ${st}/>
    <ellipse cx="176" cy="236" rx="70" ry="24" fill="${c.belly}"/>
    ${dots([[120, 175, 8], [150, 160, 6], [100, 200, 5], [200, 168, 5]], c.d)}
    ${leg(122, 242, 42, 58, c.b)}${leg(240, 242, 42, 58, c.b)}
    <g class="head">
      <circle cx="268" cy="150" r="72" fill="${c.frill}" ${st}/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => { const a = (-160 + i * 34) * Math.PI / 180; return `<circle cx="${268 + Math.cos(a) * 56}" cy="${150 + Math.sin(a) * 56}" r="6" fill="#FFD3B8"/>`; }).join('')}
      <path d="M284 142 Q290 86 318 60 Q313 106 306 147 Z" fill="${c.horn}" ${st} stroke-width="3.5"/>
      <path d="M318 147 Q336 96 366 80 Q351 122 336 154 Z" fill="${c.horn}" ${st} stroke-width="3.5"/>
      <ellipse cx="305" cy="182" rx="58" ry="48" fill="${c.b}" ${st}/>
      <path d="M346 166 Q396 176 386 206 Q366 216 344 206 Z" fill="${c.beak}" ${st}/>
      <path d="M352 170 Q358 146 373 138 Q369 160 366 174 Z" fill="${c.horn}" ${st} stroke-width="3"/>
      <path class="mouth" d="M322 208 Q336 216 350 206" fill="none" ${st} stroke-width="3.5"/>
      ${eye(316, 172, 13)}
      ${blush(296, 202, 11)}
    </g>`;

  // 브라키오사우루스 '브라키'
  D.brachio = (c = { b: '#7EC8E3', d: '#62AFCB', belly: '#D2F0FB', s: '#5AA2C0' }) => `
    <g class="tail"><path d="M90 400 Q20 410 0 360 Q20 452 100 442 Z" fill="${c.b}" ${st}/></g>
    ${leg(95, 420, 42, 100, c.d)}${leg(232, 398, 44, 122, c.d)}
    <g class="neck">
      <path d="M212 372 C228 252 254 150 300 96 L342 112 C302 172 286 262 292 384 Z" fill="${c.b}" ${st}/>
      ${dots([[268, 222, 8], [286, 168, 6], [256, 286, 9], [300, 130, 5]], c.s)}
      <ellipse cx="318" cy="60" rx="20" ry="15" fill="${c.b}" ${st}/>
      <ellipse cx="332" cy="86" rx="50" ry="34" fill="${c.b}" ${st}/>
      <path class="mouth" d="M342 102 Q358 112 374 100" fill="none" ${st} stroke-width="3.5"/>
      <circle cx="372" cy="78" r="3" fill="${O}"/>
      ${eye(336, 78, 12)}
      ${blush(316, 100, 9)}
    </g>
    <ellipse cx="176" cy="398" rx="112" ry="72" fill="${c.b}" ${st} transform="rotate(-10 176 398)"/>
    <ellipse cx="185" cy="425" rx="70" ry="30" fill="${c.belly}" transform="rotate(-8 185 425)"/>
    ${dots([[130, 370, 9], [170, 350, 7], [110, 400, 6], [210, 340, 5]], c.s)}
    ${leg(120, 430, 44, 90, c.b)}${leg(256, 408, 46, 112, c.b)}`;

  // 스테고사우루스 '스테고'
  D.stego = (c = { b: '#B79CED', d: '#9C80D6', belly: '#EAE0FF', plate: '#FF9F80', spike: '#FFF6E0' }) => {
    const plates = [[100, 172, 24, 34], [140, 146, 28, 46], [186, 132, 30, 52], [232, 138, 28, 46], [272, 158, 22, 34]]
      .map(([x, y, w, h], i) => `<path d="M${x - w} ${y + 14} Q${x - w * 0.2} ${y - h} ${x} ${y - h * 1.05} Q${x + w * 0.2} ${y - h} ${x + w} ${y + 14} Z" fill="${['#FF9F80', '#FFD166', '#06D6A0', '#4CC9F0', '#F78FB3'][i]}" ${st} stroke-width="3.5"/>`).join('');
    return `
    <g class="plates">${plates}</g>
    <g class="tail">
      <path d="M100 212 Q42 204 14 166 Q30 236 112 248 Z" fill="${c.b}" ${st}/>
      <path d="M34 176 L14 138 L46 166 Z M24 190 L-8 172 L28 200 Z M58 186 L50 152 L70 182 Z M44 200 L16 206 L48 212 Z" fill="${c.spike}" ${st} stroke-width="3"/>
    </g>
    ${leg(110, 232, 42, 68, c.d)}${leg(236, 236, 38, 64, c.d)}
    <ellipse cx="186" cy="210" rx="110" ry="62" fill="${c.b}" ${st}/>
    <ellipse cx="200" cy="240" rx="74" ry="22" fill="${c.belly}"/>
    ${dots([[140, 190, 7], [170, 175, 6], [215, 182, 8], [250, 200, 5]], c.d)}
    ${leg(136, 242, 44, 58, c.b)}${leg(256, 246, 40, 54, c.b)}
    <g class="head">
      <path d="M272 198 Q322 204 338 232 L322 258 Q300 242 268 242 Z" fill="${c.b}" ${st}/>
      <ellipse cx="346" cy="248" rx="40" ry="28" fill="${c.b}" ${st}/>
      <path class="mouth" d="M352 262 Q366 270 380 258" fill="none" ${st} stroke-width="3.2"/>
      ${eye(352, 240, 10)}
      ${blush(334, 258, 8)}
    </g>`;
  };

  // 프테라노돈 '프테라' (가운데가 0,0)
  D.ptera = (c = { b: '#F9A8C9', wing: '#F48FB1', belly: '#FFE0EC', beak: '#FFD166' }) => `
    <g class="wingL"><path d="M-22 0 Q-110 -72 -200 -22 Q-140 -6 -112 26 Q-62 10 -22 22 Z" fill="${c.wing}" ${st}/></g>
    <g class="wingR"><path d="M22 0 Q110 -72 200 -22 Q140 -6 112 26 Q62 10 22 22 Z" fill="${c.wing}" ${st}/></g>
    <path d="M-10 46 l-7 16 M10 46 l7 16" ${st} stroke-width="5"/>
    <ellipse cx="0" cy="12" rx="32" ry="40" fill="${c.b}" ${st}/>
    <ellipse cx="0" cy="24" rx="20" ry="24" fill="${c.belly}"/>
    <g class="head">
      <path d="M-10 -62 Q-62 -96 -78 -80 Q-42 -60 -18 -48 Z" fill="${c.b}" ${st}/>
      <circle cx="0" cy="-40" r="30" fill="${c.b}" ${st}/>
      <path d="M20 -44 Q88 -38 98 -30 Q62 -18 20 -26 Z" fill="${c.beak}" ${st}/>
      ${eye(4, -46, 10)}
      ${blush(-12, -28, 7)}
    </g>`;

  // 안킬로사우루스 '안키'
  D.anky = (c = { b: '#E2BE7A', d: '#C9A260', armor: '#B5823F', belly: '#FFF0CF', spike: '#FFF6E0' }) => {
    const row = (y, xs, r) => xs.map(x => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.armor}" stroke="${O}" stroke-width="3"/>`).join('');
    const spikes = [86, 122, 158, 194, 230, 266, 302].map(x => `<path d="M${x} 262 l14 -1 l-8 16 Z" fill="${c.spike}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`).join('');
    return `
    <g class="tail">
      <path d="M92 244 Q46 246 32 232 Q34 264 98 270 Z" fill="${c.b}" ${st}/>
      <ellipse cx="24" cy="240" rx="26" ry="20" fill="${c.armor}" ${st}/>
      <ellipse cx="14" cy="234" rx="9" ry="7" fill="${c.d}"/>
    </g>
    ${leg(110, 250, 40, 50, c.d)}${leg(250, 250, 40, 50, c.d)}
    ${spikes}
    <path d="M70 266 Q70 164 200 160 Q330 164 336 266 Z" fill="${c.b}" ${st}/>
    ${row(196, [112, 152, 192, 232, 272, 306], 11)}
    ${row(232, [96, 136, 176, 216, 256, 296, 322], 10)}
    <ellipse cx="200" cy="262" rx="110" ry="6" fill="${c.belly}" opacity=".7"/>
    ${leg(132, 256, 44, 44, c.b)}${leg(272, 256, 42, 44, c.b)}
    <g class="head">
      <ellipse cx="354" cy="242" rx="42" ry="32" fill="${c.b}" ${st}/>
      <path d="M326 222 Q354 202 384 220 Q356 214 326 222 Z" fill="${c.armor}" ${st} stroke-width="3"/>
      <path class="mouth" d="M358 258 Q372 266 388 254" fill="none" ${st} stroke-width="3.2"/>
      ${eye(362, 236, 10)}
      ${blush(342, 256, 8)}
    </g>`;
  };

  // 파라사우롤로푸스 '파라'
  D.para = (c = { b: '#FFD166', d: '#F0B847', belly: '#FFF1C9', crest: '#EF476F', beak: '#F4A259', s: '#E9A23B' }) => `
    <g class="tail"><path d="M115 200 Q44 200 6 160 Q40 232 122 242 Z" fill="${c.b}" ${st}/></g>
    ${leg(130, 226, 42, 74, c.d)}${leg(216, 236, 36, 64, c.d)}
    <ellipse cx="186" cy="200" rx="96" ry="62" fill="${c.b}" ${st}/>
    <ellipse cx="202" cy="226" rx="60" ry="30" fill="${c.belly}"/>
    <path d="M140 145 q14 22 2 40 M175 140 q14 24 2 42 M110 160 q12 18 2 34" fill="none" stroke="${c.s}" stroke-width="9" stroke-linecap="round"/>
    ${leg(150, 236, 46, 64, c.b)}${leg(236, 240, 38, 60, c.b)}
    <g class="head">
      <path d="M238 178 Q266 122 298 102 L332 122 Q302 152 282 204 Z" fill="${c.b}" ${st}/>
      <path class="crest" d="M302 92 Q252 42 196 34 Q190 52 204 58 Q252 66 290 108 Z" fill="${c.crest}" ${st}/>
      <ellipse cx="324" cy="106" rx="45" ry="30" fill="${c.b}" ${st}/>
      <path d="M354 100 Q396 104 392 122 Q374 134 354 126 Z" fill="${c.beak}" ${st}/>
      ${eye(324, 96, 11)}
      ${blush(312, 120, 8)}
    </g>`;

  // 마이아사우라 엄마
  D.maia = (c = { b: '#95E1D3', d: '#78CDBD', belly: '#E3FBF5', s: '#6CC3B2', beak: '#F4A259' }) => `
    <g class="tail"><path d="M115 200 Q44 200 6 160 Q40 232 122 242 Z" fill="${c.b}" ${st}/></g>
    ${leg(130, 226, 42, 74, c.d)}${leg(216, 236, 36, 64, c.d)}
    <ellipse cx="186" cy="200" rx="96" ry="62" fill="${c.b}" ${st}/>
    <ellipse cx="202" cy="226" rx="60" ry="30" fill="${c.belly}"/>
    ${dots([[150, 165, 9], [180, 150, 6], [120, 185, 7], [205, 170, 5]], c.s)}
    ${leg(150, 236, 46, 64, c.b)}${leg(236, 240, 38, 60, c.b)}
    <g class="head">
      <path d="M238 178 Q266 122 298 102 L332 122 Q302 152 282 204 Z" fill="${c.b}" ${st}/>
      <ellipse cx="324" cy="106" rx="46" ry="32" fill="${c.b}" ${st}/>
      <path d="M306 78 Q318 64 330 76" fill="#FF9AA2" ${st} stroke-width="3"/>
      <path d="M354 98 Q396 102 392 122 Q374 134 354 126 Z" fill="${c.beak}" ${st}/>
      <path d="M296 92 q6 -6 12 0" fill="none" ${st} stroke-width="3"/>
      ${eye(326, 98, 11)}
      ${blush(312, 122, 8)}
    </g>`;

  // 아기 공룡 '콩이' (정면)
  D.kongi = (c = { b: '#FFE066', d: '#F5C842', belly: '#FFF6CC', spike: '#FF9F1C' }) => `
    <g class="tail"><path d="M140 168 Q182 168 186 140 Q190 186 136 190 Z" fill="${c.b}" ${st}/></g>
    <ellipse cx="72" cy="200" rx="20" ry="10" fill="${c.d}" ${st}/>
    <ellipse cx="122" cy="200" rx="20" ry="10" fill="${c.d}" ${st}/>
    <ellipse cx="97" cy="156" rx="56" ry="46" fill="${c.b}" ${st}/>
    <ellipse cx="97" cy="166" rx="34" ry="28" fill="${c.belly}"/>
    <g class="arm"><ellipse cx="48" cy="150" rx="11" ry="16" fill="${c.b}" ${st} transform="rotate(30 48 150)"/></g>
    <ellipse cx="146" cy="150" rx="11" ry="16" fill="${c.b}" ${st} transform="rotate(-30 146 150)"/>
    <g class="head">
      <path d="M70 52 L80 26 L92 48 L104 22 L116 48 L130 28 L134 56 Z" fill="${c.spike}" ${st} stroke-width="3.5"/>
      <ellipse cx="97" cy="88" rx="62" ry="50" fill="${c.b}" ${st}/>
      ${eye(76, 82, 13)}${eye(120, 82, 13)}
      ${blush(62, 106, 10)}${blush(134, 106, 10)}
      <path class="mouth" d="M86 108 Q98 120 110 108" fill="none" ${st} stroke-width="3.5"/>
    </g>`;

  // 그림 정보: 전체 영역(viewBox)과 발 높이(baseline)
  const META = {
    trex: { vb: '0 36 385 270', base: 300 },
    tri: { vb: '0 54 400 252', base: 300 },
    brachio: { vb: '-6 40 392 486', base: 520 },
    stego: { vb: '-12 74 400 232', base: 300 },
    ptera: { vb: '-206 -100 412 170', base: 62 },
    anky: { vb: '-6 156 404 150', base: 300 },
    para: { vb: '0 28 400 278', base: 300 },
    maia: { vb: '0 58 400 248', base: 300 },
    kongi: { vb: '0 16 194 198', base: 210 },
  };

  // 장면 안에 공룡 배치: 발이 feetY에 오도록
  function place(kind, x, feetY, s, opts = {}) {
    const m = META[kind];
    const flip = opts.flip ? ` translate(${opts.flipW ?? 400},0) scale(-1,1)` : '';
    return `<g transform="translate(${x},${feetY - m.base * s}) scale(${s})${flip}">
      <g class="actor k-${kind} ${opts.cls || ''}" data-act="${opts.act || kind}">
        <g class="breath">${D[kind](opts.colors)}</g>
      </g></g>`;
  }

  function mini(kind, cls = '') {
    return `<svg class="mini ${cls}" viewBox="${META[kind].vb}" xmlns="http://www.w3.org/2000/svg">${D[kind]()}</svg>`;
  }

  /* ---------- 배경 소품 ---------- */
  const S = {};
  S.sky = (top, bottom) => {
    const id = uid('sky');
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
      <rect x="-400" y="-200" width="1800" height="900" fill="url(#${id})"/>`;
  };
  S.sun = (x, y, r = 46) => `<g class="sun" data-act="sun"><g class="spin">
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${x - 5}" y="${y - r - 26}" width="10" height="20" rx="5" fill="#FFC93C" transform="rotate(${i * 36} ${x} ${y})"/>`).join('')}
      </g><circle cx="${x}" cy="${y}" r="${r}" fill="#FFD93D" stroke="#F4B400" stroke-width="4"/>
      ${blush(x - 18, y + 10, 8)}${blush(x + 18, y + 10, 8)}
      <circle cx="${x - 14}" cy="${y - 6}" r="4" fill="${O}"/><circle cx="${x + 14}" cy="${y - 6}" r="4" fill="${O}"/>
      <path d="M${x - 10} ${y + 10} Q${x} ${y + 18} ${x + 10} ${y + 10}" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/></g>`;
  S.cloud = (x, y, s = 1, d = 0) => `<g transform="translate(${x},${y}) scale(${s})"><g class="cloud" data-act="cloud" style="animation-delay:-${d}s">
      <circle cx="0" cy="0" r="28" fill="#fff"/><circle cx="32" cy="-12" r="34" fill="#fff"/><circle cx="66" cy="0" r="26" fill="#fff"/><rect x="0" y="0" width="66" height="26" fill="#fff"/></g></g>`;
  S.hills = (c1, c2) => `
      <path d="M-400 330 Q-100 240 150 300 Q380 220 620 290 Q820 230 1400 300 L1400 500 L-400 500 Z" fill="${c1}"/>
      <path d="M-400 360 Q-150 310 120 350 Q400 300 700 345 Q900 315 1400 350 L1400 500 L-400 500 Z" fill="${c2}"/>`;
  S.ground = (c, edge) => `<path d="M-400 392 Q100 376 500 388 Q900 398 1400 386 L1400 700 L-400 700 Z" fill="${c}"/>
      <path d="M-400 392 Q100 376 500 388 Q900 398 1400 386" fill="none" stroke="${edge}" stroke-width="6"/>`;
  S.fern = (x, y, s = 1, c = '#4CAF50', act = 'fern') => `<g transform="translate(${x},${y}) scale(${s})"><g class="fern" data-act="${act}">
      ${[-60, -35, -12, 12, 35, 60].map(a => `<ellipse cx="0" cy="-40" rx="12" ry="44" fill="${c}" stroke="#2E7D32" stroke-width="3" transform="rotate(${a} 0 0)"/>`).join('')}
      </g></g>`;
  S.bush = (x, y, s = 1, act = 'bush') => `<g transform="translate(${x},${y}) scale(${s})"><g class="bush" data-act="${act}">
      <circle cx="-34" cy="-20" r="30" fill="#5DBB63" stroke="#2E7D32" stroke-width="3"/>
      <circle cx="30" cy="-22" r="32" fill="#5DBB63" stroke="#2E7D32" stroke-width="3"/>
      <circle cx="0" cy="-42" r="36" fill="#6CC871" stroke="#2E7D32" stroke-width="3"/>
      <circle cx="-14" cy="-46" r="5" fill="#FF6B6B"/><circle cx="18" cy="-30" r="5" fill="#FF6B6B"/><circle cx="-36" cy="-22" r="5" fill="#FF6B6B"/>
      </g></g>`;
  S.tree = (x, y, h = 300, act = 'tree') => `<g transform="translate(${x},${y})"><g class="tree" data-act="${act}">
      <path d="M-16 0 Q-10 ${-h * 0.5} -8 ${-h} L8 ${-h} Q10 ${-h * 0.5} 16 0 Z" fill="#9C6B3E" stroke="#5D4037" stroke-width="4"/>
      ${[[-60, -h, 52], [0, -h - 40, 60], [60, -h, 52], [-30, -h + 30, 44], [34, -h + 30, 44]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#43A047" stroke="#2E7D32" stroke-width="4"/>`).join('')}
      ${[[-40, -h - 10], [20, -h - 50], [50, -h + 20], [-10, -h + 30]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="10" fill="#66BB6A"/>`).join('')}
      </g></g>`;
  S.palm = (x, y, h = 220, act = 'palm') => `<g transform="translate(${x},${y})"><g class="tree" data-act="${act}">
      <path d="M-10 0 Q0 ${-h * 0.6} 14 ${-h} L26 ${-h} Q16 ${-h * 0.6} 12 0 Z" fill="#B07D48" stroke="#5D4037" stroke-width="4"/>
      ${[-150, -110, -70, -30, 10].map(a => `<ellipse cx="${20}" cy="${-h}" rx="70" ry="16" fill="#4CAF50" stroke="#2E7D32" stroke-width="3" transform="rotate(${a} 20 ${-h}) translate(56 0)"/>`).join('')}
      </g></g>`;
  S.rock = (x, y, s = 1, act = 'rock') => `<g transform="translate(${x},${y}) scale(${s})"><g class="rock" data-act="${act}">
      <path d="M-50 0 Q-56 -40 -20 -52 Q20 -64 46 -34 Q60 -10 50 0 Z" fill="#B0A8A0" stroke="#6D6259" stroke-width="4"/>
      <path d="M-24 -36 Q-8 -46 10 -40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/></g></g>`;
  S.flowers = (list) => list.map(([x, y, c]) => `<g transform="translate(${x},${y})"><g class="flower" data-act="flower">
      <path d="M0 0 V-18" stroke="#2E7D32" stroke-width="3"/>
      ${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-26" r="7" fill="${c}" transform="rotate(${a} 0 -18)"/>`).join('')}
      <circle cx="0" cy="-18" r="5" fill="#FFD93D"/></g></g>`).join('');
  S.volcano = (x, y) => `<g transform="translate(${x},${y})"><g class="volcano" data-act="volcano">
      <path d="M-150 0 L-40 -170 L40 -170 L150 0 Z" fill="#A1887F" stroke="#6D4C41" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-40 -170 L40 -170 L28 -150 L10 -160 L-6 -140 L-22 -158 Z" fill="#FF7043"/>
      <g class="smoke"><circle cx="0" cy="-200" r="22" fill="#E0E0E0"/><circle cx="24" cy="-226" r="28" fill="#EEEEEE"/><circle cx="-10" cy="-256" r="20" fill="#F5F5F5"/></g>
      </g></g>`;
  S.sea = () => `<g class="sea" data-act="sea">
      <rect x="-400" y="330" width="1800" height="400" fill="#4FC3F7"/>
      <g class="wave"><path d="M-400 340 ${Array.from({ length: 30 }, (_, i) => `q 30 -16 60 0`).join(' ')}" fill="none" stroke="#B3E5FC" stroke-width="6" stroke-linecap="round"/></g>
      <g class="wave w2"><path d="M-370 380 ${Array.from({ length: 30 }, (_, i) => `q 30 -14 60 0`).join(' ')}" fill="none" stroke="#81D4FA" stroke-width="5" stroke-linecap="round"/></g>
      <g class="wave"><path d="M-400 420 ${Array.from({ length: 30 }, (_, i) => `q 30 -14 60 0`).join(' ')}" fill="none" stroke="#B3E5FC" stroke-width="5" stroke-linecap="round"/></g>
    </g>`;
  S.fish = (x, y, c = '#FF8A65') => `<g transform="translate(${x},${y})"><g class="fish">
      <path d="M-26 0 Q0 -20 22 0 Q0 20 -26 0 Z" fill="${c}" stroke="${O}" stroke-width="3"/>
      <path d="M-24 0 L-40 -12 L-40 12 Z" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="10" cy="-3" r="3" fill="${O}"/></g></g>`;
  S.egg = (x, y, i, baby = '', c = '#FFF3E0', spot = '#FFB74D') => `<g transform="translate(${x},${y})"><g class="egg" data-act="egg" data-i="${i}">
      <g class="baby" style="opacity:0">${baby}</g>
      <g class="shell">
        <ellipse cx="0" cy="-34" rx="28" ry="36" fill="${c}" stroke="${O}" stroke-width="4"/>
        <circle cx="-10" cy="-46" r="5" fill="${spot}"/><circle cx="10" cy="-26" r="6" fill="${spot}"/><circle cx="8" cy="-54" r="4" fill="${spot}"/>
        <path class="crack" d="M-26 -36 l10 -8 l8 8 l8 -10 l8 8 l9 -6" fill="none" stroke="${O}" stroke-width="3" stroke-linejoin="round" style="opacity:0"/>
      </g></g></g>`;
  S.nest = (x, y) => `<g transform="translate(${x},${y})">
      <ellipse cx="0" cy="0" rx="140" ry="34" fill="#A1887F" stroke="#5D4037" stroke-width="4"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${-120 + i * 30} ${-6 + (i % 2) * 8} q15 -10 30 0" fill="none" stroke="#6D4C41" stroke-width="4" stroke-linecap="round"/>`).join('')}
    </g>`;
  S.nestFront = (x, y) => `<g transform="translate(${x},${y})">
      <path d="M-140 0 Q0 60 140 0 Q120 34 0 38 Q-120 34 -140 0 Z" fill="#8D6E63" stroke="#5D4037" stroke-width="4"/>
      ${Array.from({ length: 8 }, (_, i) => `<path d="M${-110 + i * 30} ${14 + (i % 2) * 6} q15 8 30 0" fill="none" stroke="#5D4037" stroke-width="3.5" stroke-linecap="round"/>`).join('')}
    </g>`;
  S.river = () => `<path d="M-400 400 Q200 380 500 410 Q800 440 1400 405 L1400 440 Q800 470 500 440 Q200 410 -400 430 Z" fill="#81D4FA" opacity=".9"/>`;
  S.stars = (n) => Array.from({ length: n }, (_, i) => {
    const x = 60 + (i * 137) % 900, y = 30 + (i * 71) % 220, r = 3 + (i % 3) * 2;
    return `<g transform="translate(${x},${y})"><g class="star" data-act="star" style="animation-delay:${(i % 5) * 0.4}s">
      <path d="M0 ${-r * 2} L${r * 0.6} ${-r * 0.6} L${r * 2} 0 L${r * 0.6} ${r * 0.6} L0 ${r * 2} L${-r * 0.6} ${r * 0.6} L${-r * 2} 0 L${-r * 0.6} ${-r * 0.6} Z" fill="#FFF59D"/>
      <circle r="${r * 3}" fill="transparent"/></g></g>`;
  }).join('');
  S.moon = (x, y) => `<g class="moon" data-act="moon"><circle cx="${x}" cy="${y}" r="44" fill="#FFF9C4" stroke="#FBC02D" stroke-width="4"/>
      <circle cx="${x + 20}" cy="${y - 10}" r="40" fill="#283593" opacity=".0"/>
      <circle cx="${x - 12}" cy="${y - 4}" r="4" fill="${O}"/><circle cx="${x + 12}" cy="${y - 4}" r="4" fill="${O}"/>
      <path d="M${x - 10} ${y + 12} Q${x} ${y + 18} ${x + 10} ${y + 12}" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
      ${blush(x - 22, y + 10, 7)}${blush(x + 22, y + 10, 7)}</g>`;
  S.bird = (x, y) => `<g transform="translate(${x},${y})"><g class="bird" data-act="bird">
      <ellipse cx="0" cy="0" rx="22" ry="16" fill="#64B5F6" stroke="${O}" stroke-width="3"/>
      <circle cx="16" cy="-10" r="11" fill="#64B5F6" stroke="${O}" stroke-width="3"/>
      <path d="M26 -10 l10 3 l-10 4 Z" fill="#FFB74D" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="18" cy="-12" r="2.5" fill="${O}"/>
      <g class="bwing"><path d="M-6 -4 Q-20 -30 4 -20 Q8 -10 -6 -4 Z" fill="#42A5F5" stroke="${O}" stroke-width="3"/></g></g></g>`;
  S.bigEgg = (x, y) => `<g transform="translate(${x},${y})"><g class="bigegg" data-act="bigegg">
      <g class="egg-bottom"><path d="M-70 -60 Q-74 0 0 4 Q74 0 70 -60 L52 -74 L34 -56 L16 -76 L0 -58 L-18 -78 L-36 -56 L-54 -76 Z" fill="#FFF3E0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-30" cy="-30" r="9" fill="#81C784"/><circle cx="28" cy="-22" r="11" fill="#81C784"/></g>
      <g class="egg-top"><path d="M-70 -60 Q-70 -180 0 -184 Q70 -180 70 -60 L52 -74 L34 -56 L16 -76 L0 -58 L-18 -78 L-36 -56 L-54 -76 Z" fill="#FFF3E0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-26" cy="-130" r="12" fill="#81C784"/><circle cx="24" cy="-150" r="8" fill="#81C784"/><circle cx="34" cy="-104" r="10" fill="#81C784"/>
        <path class="crack" d="M-60 -110 l16 -12 l12 14 l14 -16 l12 14" fill="none" stroke="${O}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" style="opacity:0"/>
      </g></g></g>`;

  window.ART = { D, S, META, place, mini, eye, blush };
})();

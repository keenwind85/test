/* 그림책 스타일 공룡 그리기: 몸 구조(템플릿) + 종별 특징(뿔, 볏, 돛, 가시, 무늬, 색) */
(function () {
  let N = 0;
  const uid = () => 'g' + (++N).toString(36);

  /* ---------- 색 ---------- */
  const PAL = {
    brown: ['#8a6a48', '#4f3a24', '#e3cda5'],
    olive: ['#7b8a4c', '#47522a', '#ddd5a0'],
    rust: ['#a8603a', '#5e3018', '#ecc9a4'],
    sand: ['#c4a067', '#7d5f32', '#f2e2bd'],
    grey: ['#86908e', '#4b5452', '#dddcd0'],
    slate: ['#64798a', '#36444f', '#d3dad6'],
    green: ['#5f9152', '#2f5229', '#d9e5b5'],
    teal: ['#4e8c80', '#27524a', '#d2e6d8'],
    ochre: ['#bb8a3c', '#74501d', '#f1dcaa'],
    red: ['#a14d3e', '#5c2519', '#ecc6aa'],
    black: ['#3b3f48', '#16181d', '#8d93a0'],
    ginger: ['#c06a30', '#7a3c16', '#f4e2c8'],
    gloss: ['#5a3a22', '#24150a', '#8a6a4a'],
    ink: ['#2c2c30', '#0e0e10', '#6a6a72'],
    yellow: ['#e8b923', '#9a6e08', '#fbe69a'],
    orange: ['#e8792a', '#93400c', '#f9c28e'],
    scarlet: ['#d8402e', '#7e1a10', '#f4a090'],
    metal: ['#2f9a6a', '#0f4a32', '#9ee0b8'],
    white: ['#f2f0ea', '#b8b4a8', '#ffffff'],
    sky: ['#4d9fe0', '#1d4f8a', '#cfe6fa'],
    navy: ['#2d4f7a', '#13263f', '#c7d6e6'],
    pink: ['#ef8fa8', '#a8445e', '#fbd9e2'],
    mint: ['#6cc9b0', '#2a7a66', '#d6f3ea'],
    purple: ['#8a5ec0', '#462a6e', '#dccaf0'],
    silver: ['#a9b6c2', '#5a6876', '#eef2f5'],
    lime: ['#8cc63f', '#4a7a14', '#e2f2c4'],
  };
  function hex(c) { c = c.replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); }
  function mix(a, b, t) { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }

  /* ---------- 붓 (그라데이션, 질감, 무늬, 음영) ---------- */
  function painter(col, opt = {}) {
    const [pal, pat, acc0] = col.split(':');
    const [base, dark, belly] = PAL[pal] || PAL.brown;
    const acc = acc0 || dark;
    const id = uid();
    const line = mix(dark, '#000', 0.35);
    const far = mix(base, dark, 0.55), farD = mix(dark, '#000', 0.25), farB = mix(belly, dark, 0.5);
    const counter = pat === 'countershade';
    let patDef = '';
    if (pat === 'stripes') patDef = `<pattern id="${id}p" width="30" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(14)"><path d="M4 0 C 10 20, 2 40, 8 60 L 18 60 C 12 40, 20 20, 14 0 Z" fill="${acc}"/></pattern>`;
    else if (pat === 'bands' || pat === 'tailbands') patDef = `<pattern id="${id}p" width="46" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><rect x="0" width="18" height="60" fill="${acc}"/></pattern>`;
    else if (pat === 'spots') patDef = `<pattern id="${id}p" width="44" height="36" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="5" fill="${acc}"/><circle cx="30" cy="14" r="4" fill="${acc}"/><circle cx="18" cy="28" r="6" fill="${acc}"/><circle cx="40" cy="32" r="3" fill="${acc}"/></pattern>`;
    else if (pat === 'mottle') patDef = `<pattern id="${id}p" width="60" height="48" patternUnits="userSpaceOnUse"><ellipse cx="12" cy="10" rx="11" ry="6" fill="${acc}"/><ellipse cx="42" cy="20" rx="9" ry="7" fill="${acc}"/><ellipse cx="22" cy="36" rx="13" ry="6" fill="${acc}"/><ellipse cx="52" cy="42" rx="6" ry="4" fill="${acc}"/></pattern>`;
    const hasPat = !!patDef;
    const defs = `<defs>
      <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${counter ? mix(dark, '#000', .2) : dark}"/><stop offset="${counter ? .45 : .35}" stop-color="${base}"/><stop offset=".68" stop-color="${base}"/><stop offset="1" stop-color="${belly}"/></linearGradient>
      <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${farD}"/><stop offset=".5" stop-color="${far}"/><stop offset="1" stop-color="${farB}"/></linearGradient>
      <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${base}"/><stop offset=".7" stop-color="${mix(base, dark, .35)}"/><stop offset="1" stop-color="${mix(base, dark, .6)}"/></linearGradient>
      <linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(acc, '#fff', .25)}"/><stop offset=".6" stop-color="${acc}"/><stop offset="1" stop-color="${mix(acc, '#000', .3)}"/></linearGradient>
      <linearGradient id="${id}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6ecd2"/><stop offset="1" stop-color="#c9b48a"/></linearGradient>
      <radialGradient id="${id}s" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>
      <pattern id="${id}t" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0 8 Q5 2 10 8" fill="none" stroke="#000" stroke-opacity=".09" stroke-width="1"/><path d="M-5 4 Q0 -2 5 4 M5 4 Q10 -2 15 4" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1"/></pattern>
      <pattern id="${id}w" width="12" height="9" patternUnits="userSpaceOnUse"><path d="M1 2 L6 7 L11 2" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="1.1"/></pattern>
      ${patDef}
      <linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".7"/><stop offset=".85" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="${id}q" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#${id}m)"/></mask>
    </defs>`;
    const feather = !!opt.feather;
    // 몸 한 부분: 그라데이션 + 질감 + 무늬 + 입체 음영
    function part(d, kind = 'body', extra = '') {
      const isFar = kind === 'far';
      const fill = isFar ? `url(#${id}f)` : kind === 'limb' ? `url(#${id}l)` : kind === 'acc' ? `url(#${id}a)` : kind === 'bone' ? `url(#${id}k)` : `url(#${id}b)`;
      let s = `<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="2.6" stroke-linejoin="round" ${extra}/>`;
      if (kind === 'acc' || kind === 'bone') return s + `<path d="${d}" fill="url(#${id}s)"/>`;
      if (!opt.smooth) s += `<path d="${d}" fill="url(#${id}${feather ? 'w' : 't'})"/>`;
      const showPat = hasPat && !isFar && kind !== 'limb' && (pat !== 'tailbands' || kind === 'tail');
      if (showPat) s += `<path d="${d}" fill="url(#${id}p)" opacity="${pat === 'mottle' ? .35 : .5}" mask="url(#${id}q)"/>`;
      s += `<path d="${d}" fill="url(#${id}s)"/>`;
      return s;
    }
    const eye = (x, y, r = 6, big) => {
      r = big ? r * 1.35 : r;
      return `<g class="eye"><path d="M${x - r * 1.5} ${y + r * 0.1} Q${x} ${y - r * 1.25} ${x + r * 1.5} ${y + r * 0.1} Q${x} ${y + r * 1.15} ${x - r * 1.5} ${y + r * 0.1} Z" fill="#f3e6c4" stroke="${line}" stroke-width="2"/>
        <circle cx="${x + r * 0.15}" cy="${y + r * 0.05}" r="${r * 0.82}" fill="#b9781c"/>
        <circle cx="${x + r * 0.25}" cy="${y + r * 0.05}" r="${r * 0.48}" fill="#1b1209"/>
        <circle cx="${x + r * 0.55}" cy="${y - r * 0.3}" r="${r * 0.26}" fill="#fff"/></g>
        <path d="M${x - r * 1.8} ${y - r * 0.55} Q${x} ${y - r * 1.9} ${x + r * 1.7} ${y - r * 0.8}" fill="none" stroke="${line}" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>`;
    };
    const teeth = (x0, x1, y, h = 7, n) => {
      n = n || Math.max(3, Math.round((x1 - x0) / 11));
      let s = '';
      for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / (n - 1); s += `M${x - 3} ${y} L${x} ${y + h} L${x + 3} ${y} Z `; }
      return `<path d="${s}" fill="#fbf6e6" stroke="${line}" stroke-width="1.2" stroke-linejoin="round"/>`;
    };
    const fuzz = (pts, len = 9) => {
      let s = '';
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
        for (let k = 0; k < 4; k++) { const t = k / 4, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; s += `M${x} ${y + 2} l${-len * 0.5} ${-len} `; }
      }
      return `<path d="${s}" fill="none" stroke="${mix(base, dark, .5)}" stroke-width="3" stroke-linecap="round"/>`;
    };
    return { defs, part, eye, teeth, fuzz, line, base, dark, belly, acc, id, pat };
  }

  /* ---------- 공통 다리 모양 ---------- */
  const bigLeg = `M150 132 C 128 160, 134 204, 166 214 L 160 244 C 150 246, 146 252, 148 260 L 208 260 C 208 252, 198 247, 186 246 L 192 214 C 214 200, 216 160, 198 134 Z`;
  const thinLeg = (lift = 0) => `M188 ${148 - lift} C 176 ${168 - lift}, 180 ${194 - lift}, 196 ${202 - lift * 0.6} L 204 238 C 200 246, 194 252, 194 260 L 228 260 C 226 254, 218 250, 214 244 L 214 ${200 - lift * 0.6} C 222 ${184 - lift}, 218 ${162 - lift}, 208 ${148 - lift} Z`;
  const pillar = (x, top, w = 42, bottom = 260) => { const h = bottom - top; return `M${x} ${top} C ${x - 7} ${top + h * .3}, ${x + 5} ${top + h * .55}, ${x - 1} ${bottom - 16} Q ${x - 7} ${bottom}, ${x + 4} ${bottom} L ${x + w - 2} ${bottom} Q ${x + w + 8} ${bottom}, ${x + w + 3} ${bottom - 16} C ${x + w + 4} ${top + h * .55}, ${x + w + 3} ${top + h * .3}, ${x + w - 2} ${top} Z`; };
  const toes = (x, w, P) => `<path d="M${x + w * .2} 260 v-6 M${x + w * .5} 260 v-7 M${x + w * .8} 260 v-6" stroke="${P.line}" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;

  /* ---------- 1. 큰 육식 공룡 ---------- */
  function thero(P, b) {
    let s = '';
    const HEAD = {
      tyrant: { d: 'M292 54 C 300 36, 344 30, 384 40 C 404 46, 416 58, 414 72 C 412 84, 402 90, 386 92 L 322 98 C 308 98, 296 90, 292 80 Z', jaw: 'M318 92 C 340 102, 384 102, 410 86 C 408 98, 392 112, 352 114 C 330 114, 318 106, 314 98 Z', eye: [338, 58, 6.5], nose: [404, 58], tx: [332, 404, 92] },
      allo: { d: 'M292 58 C 302 42, 342 38, 392 50 C 412 56, 420 66, 418 74 C 414 84, 400 88, 384 88 L 320 94 C 306 94, 296 86, 292 78 Z', jaw: 'M316 88 C 340 98, 384 96, 414 80 C 410 92, 392 104, 352 106 C 330 106, 318 100, 312 92 Z', eye: [334, 60, 6], nose: [410, 62], tx: [330, 410, 87] },
      croc: { d: 'M290 62 C 302 48, 330 46, 362 54 C 392 60, 422 64, 442 68 C 450 72, 448 80, 438 82 L 330 90 C 312 92, 298 84, 290 76 Z', jaw: 'M318 88 C 360 90, 412 84, 440 80 C 434 90, 402 96, 352 100 C 334 100, 322 96, 316 90 Z', eye: [322, 62, 5.5], nose: [420, 66], tx: [334, 438, 86] },
      short: { d: 'M292 56 C 300 40, 336 36, 364 44 C 382 50, 392 62, 390 74 C 388 86, 376 92, 360 92 L 318 96 C 304 96, 294 88, 292 78 Z', jaw: 'M316 92 C 334 100, 368 100, 388 86 C 386 98, 372 108, 346 110 C 328 110, 318 104, 312 96 Z', eye: [330, 60, 6], nose: [382, 58], tx: [330, 384, 92] },
    }[b.head || 'allo'];
    // 돛, 등줄기
    if (b.sail === 'spino') {
      let lines = '';
      for (let i = 0; i < 9; i++) { const x = 128 + i * 20; const top = 108 - 100 * Math.sin(Math.PI * (x - 118) / 186); lines += `M${x} 108 L${x + 2} ${top + 8} `; }
      s += P.part('M118 112 C 136 40, 176 6, 212 4 C 250 6, 286 44, 302 104 Z', 'acc') + `<path d="${lines}" stroke="${P.line}" stroke-width="2" opacity=".35"/>`;
    } else if (b.sail === 'ridge') s += P.part('M116 116 C 150 70, 250 66, 298 104 Z', 'acc');
    // 꼬리
    s += `<g class="tail">${P.part('M128 108 C 92 98, 48 100, 0 116 C 46 128, 92 146, 136 168 Z', 'tail')}</g>`;
    // 먼 쪽 다리
    s += `<g transform="translate(28,-6)">${P.part(bigLeg, 'far')}</g>`;
    s += '@@HEAD@@';
    // 몸통
    s += P.part('M112 120 C 150 88, 236 86, 276 106 C 300 118, 316 140, 308 168 C 298 196, 250 210, 206 206 C 166 202, 130 186, 114 166 C 104 150, 104 132, 112 120 Z');
    s += `<path d="M232 186 C 246 192, 264 190, 280 182 M228 172 C 244 178, 262 176, 278 168" fill="none" stroke="${P.line}" stroke-width="2" opacity=".25"/>`;
    if (b.scutes) { let d = ''; for (let i = 0; i < 12; i++) { const x = 30 + i * 22, y = i < 5 ? 112 - i * 1.5 : 100 - Math.sin((i - 4) / 8 * Math.PI) * 14; d += `M${x - 6} ${y + 4} L${x} ${y - 6} L${x + 6} ${y + 4} Z `; } s += `<path d="${d}" fill="${P.dark}" stroke="${P.line}" stroke-width="1.5"/>`; }
    // 가까운 다리
    s += P.part(bigLeg, 'limb') + `<path d="M196 256 l14 4 M150 256 l-8 4" stroke="${P.line}" stroke-width="3" stroke-linecap="round"/>`;
    // 목 + 머리
    let h = P.part('M260 92 C 274 74, 288 62, 300 56 L 326 84 C 318 102, 308 124, 300 148 L 268 140 Z');
    h += `<g class="jaw">${P.part(HEAD.jaw)}${P.teeth(HEAD.tx[0] + 4, HEAD.tx[1] - 10, HEAD.tx[2] + 9, -6)}</g>`;
    h += P.part(HEAD.d) + P.teeth(HEAD.tx[0], HEAD.tx[1], HEAD.tx[2] - 2, 7);
    h += `<circle cx="${HEAD.nose[0]}" cy="${HEAD.nose[1]}" r="3" fill="${P.line}"/>`;
    const c = b.crest;
    if (c === 'dilo') h += P.part('M312 52 C 326 16, 372 14, 396 44 L 388 50 C 368 30, 336 30, 322 56 Z', 'acc') + P.part('M304 54 C 316 24, 352 22, 372 46 L 364 50 C 350 34, 326 36, 314 58 Z', 'acc');
    if (c === 'cryo') h += P.part('M318 50 C 314 30, 322 18, 330 28 C 334 16, 342 14, 346 26 C 352 16, 360 18, 360 32 C 366 26, 372 30, 366 48 Z', 'acc');
    if (c === 'horns') h += P.part('M320 46 C 312 34, 314 22, 324 18 C 324 28, 330 36, 340 44 Z', 'acc') + P.part('M334 44 C 330 30, 336 20, 348 18 C 344 28, 348 36, 354 44 Z', 'acc');
    if (c === 'nasal') h += P.part('M378 46 C 380 32, 388 24, 396 22 C 394 30, 394 38, 396 48 Z', 'acc') + P.part('M326 50 C 326 42, 332 38, 338 38 C 338 44, 342 48, 346 52 Z', 'acc');
    if (c === 'brow') h += P.part('M326 50 C 326 40, 334 34, 342 34 C 340 40, 344 46, 350 50 Z', 'acc');
    if (c === 'knob') h += P.part('M322 46 C 324 32, 344 30, 348 46 Z', 'acc');
    h += P.eye(...HEAD.eye);
    h += `<path d="M${HEAD.tx[0] - 14} ${HEAD.tx[2] - 4} Q${HEAD.tx[0] - 6} ${HEAD.tx[2] + 4} ${HEAD.tx[0] + 4} ${HEAD.tx[2] + 2}" fill="none" stroke="${P.line}" stroke-width="2.4" stroke-linecap="round"/>`;
    // 팔
    const ARM = {
      tiny: 'M280 148 C 292 150, 298 156, 300 164 L 307 166 L 300 170 L 305 175 L 296 172 C 290 166, 286 162, 278 160 Z',
      small: 'M280 146 C 296 150, 306 162, 310 176 L 318 180 L 310 182 L 314 188 L 304 184 C 296 176, 288 166, 276 160 Z',
      normal: 'M278 144 C 300 150, 314 166, 318 186 L 328 192 L 318 194 L 322 202 L 310 196 C 302 184, 290 170, 274 160 Z',
      big: 'M278 144 C 302 150, 318 170, 322 192 C 334 194, 342 204, 338 216 C 332 208, 326 204, 314 202 C 304 188, 290 172, 274 160 Z',
    }[b.arms || 'normal'];
    s = s.replace('@@HEAD@@', `<g class="head">${h}</g>`) + `<g class="arm">${P.part(ARM, 'limb')}</g>`;
    if (b.fuzz) s += P.fuzz([[6, 114], [40, 106], [80, 102], [118, 104], [150, 94], [190, 88], [230, 90], [262, 94], [282, 72], [300, 58]]);
    return { svg: s, vb: [-8, b.sail === 'spino' ? -4 : 6, b.head === 'croc' ? 466 : 432, b.sail === 'spino' ? 270 : 260] };
  }

  /* ---------- 2. 깃털·작은 수각류 ---------- */
  function small(P, b) {
    const k = b.kind;
    const feathered = !['slender'].includes(k);
    const lift = ['mimic', 'mono'].includes(k) ? 34 : k === 'theri' || k === 'deino' ? 10 : 0;
    const up = (d) => `<g transform="translate(0,${-lift})">${d}</g>`;
    let s = '';
    const longTail = k === 'fuzzy' || k === 'bird';
    // 꼬리
    let tail = P.part(longTail ? 'M150 122 C 100 112, 40 110, -40 118 C 30 128, 100 140, 156 150 Z' : 'M150 122 C 110 112, 60 108, 10 112 C 60 126, 112 140, 156 150 Z', 'tail');
    if (k === 'bird') tail = P.part('M150 118 C 110 96, 30 92, -40 104 C -30 116, -30 128, -40 138 C 30 146, 110 144, 156 150 Z', 'acc') + `<path d="M-30 106 L140 122 M-30 136 L140 140 M10 100 L20 120 M50 98 L56 122 M90 102 L94 124 M10 142 L20 128 M50 144 L56 130" stroke="${P.line}" stroke-width="1.5" opacity=".4"/>` + tail;
    if (['raptor', 'micro', 'ovi', 'caudi', 'guan', 'troodon'].includes(k)) tail += P.part(k === 'caudi' || k === 'ovi' ? 'M22 112 C -2 92, -34 98, -44 112 C -34 126, -4 132, 22 124 Z' : 'M20 110 C 0 102, -24 104, -34 112 C -24 122, 0 124, 20 120 Z', 'acc');
    s += up(`<g class="tail">${tail}</g>`);
    // 먼 다리
    s += `<g transform="translate(18,-4)">${P.part(thinLeg(lift), 'far')}</g>`;
    // 몸통
    const body = k === 'theri' ? 'M136 112 C 150 66, 240 60, 266 100 C 286 132, 276 182, 236 194 C 198 204, 156 190, 142 166 C 130 148, 128 128, 136 112 Z'
      : k === 'deino' ? 'M132 118 C 150 80, 240 76, 266 104 C 282 124, 276 168, 240 180 C 204 192, 158 182, 144 164 C 130 150, 126 132, 132 118 Z'
        : 'M146 120 C 166 100, 226 98, 248 116 C 262 130, 258 158, 236 168 C 210 178, 168 172, 152 158 C 140 148, 138 132, 146 120 Z';
    let bodyS = '';
    if (k === 'deino') bodyS += P.part('M148 108 C 170 30, 230 36, 250 104 Z', 'acc');
    bodyS += P.part(body);
    s += '@@HEAD@@' + up(bodyS);
    // 가까운 다리
    s += P.part(thinLeg(lift), 'limb');
    if (['raptor', 'micro', 'troodon'].includes(k)) s += `<path d="M210 254 C 202 240, 210 232, 220 236 C 214 240, 212 246, 214 254 Z" fill="#efe6cf" stroke="${P.line}" stroke-width="1.5"/>`;
    // 목 + 머리
    let neck = 'M234 118 C 248 102, 258 82, 266 64 L 288 72 C 282 94, 270 118, 252 140 Z';
    let head = 'M262 58 C 268 46, 290 42, 312 48 C 326 52, 336 60, 336 66 C 334 72, 324 74, 310 74 L 282 78 C 270 78, 262 70, 262 58 Z';
    let eye = [288, 56, 5], teeth = [292, 330, 72], beak = false, extra = '';
    if (k === 'mimic' || k === 'theri' || k === 'deino') {
      neck = 'M232 118 C 250 92, 266 56, 274 26 L 296 32 C 290 64, 276 104, 254 140 Z';
      head = k === 'deino' ? 'M268 22 C 274 10, 296 8, 318 16 C 336 22, 348 30, 346 38 C 336 44, 318 42, 300 40 L 284 38 C 272 36, 266 30, 268 22 Z' : 'M270 20 C 276 10, 292 8, 304 14 C 314 18, 322 24, 322 28 C 314 32, 300 32, 290 32 C 278 32, 270 28, 270 20 Z';
      eye = [286, 18, 4.5]; beak = true;
    }
    if (k === 'ovi') { head = 'M264 58 C 266 44, 282 38, 298 40 C 314 44, 324 56, 326 66 C 318 74, 302 76, 290 76 C 274 76, 264 70, 264 58 Z'; eye = [284, 54, 5]; beak = true; extra = P.part('M268 50 C 268 24, 288 14, 300 28 C 304 36, 300 44, 290 48 Z', 'acc'); }
    if (k === 'caudi') { head = 'M262 58 C 266 46, 284 42, 302 46 C 314 50, 322 58, 322 64 C 314 70, 300 72, 288 72 C 272 72, 262 68, 262 58 Z'; eye = [284, 54, 5]; beak = true; }
    if (k === 'bird') { head = 'M264 58 C 268 46, 286 42, 302 48 C 314 52, 322 60, 320 66 C 312 70, 300 70, 288 72 C 274 72, 264 68, 264 58 Z'; eye = [284, 54, 5]; teeth = [290, 314, 68]; }
    if (k === 'mono') { head = 'M262 60 C 266 50, 284 46, 302 52 C 314 56, 322 62, 322 66 C 314 72, 298 72, 286 74 C 272 74, 262 70, 262 60 Z'; eye = [284, 56, 5]; teeth = null; }
    if (k === 'guan') extra = P.part('M276 52 C 284 20, 314 18, 330 44 L 322 48 C 310 32, 292 34, 286 54 Z', 'acc');
    if (k === 'slender' || k === 'fuzzy' || k === 'troodon') head = 'M262 58 C 268 48, 292 46, 318 52 C 332 56, 340 62, 338 68 C 334 74, 322 74, 308 74 L 282 78 C 270 78, 262 70, 262 58 Z';
    let hs = P.part(neck) + extra + P.part(head);
    if (beak) hs += `<path d="${k === 'deino' ? 'M318 16 C 336 22, 348 30, 346 38 C 336 44, 322 42, 312 40 Z' : k === 'ovi' ? 'M308 46 C 318 50, 326 58, 326 66 C 318 72, 308 72, 300 72 Z' : 'M300 14 C 312 18, 322 24, 322 28 C 314 32, 304 32, 298 32 Z'}" fill="#d9c79c" stroke="${P.line}" stroke-width="1.8"/>`;
    else if (teeth) hs += P.teeth(teeth[0], teeth[1], teeth[2], 5);
    hs += P.eye(eye[0], eye[1], eye[2], b.bigeye);
    s = s.replace('@@HEAD@@', up(`<g class="head">${hs}</g>`));
    // 팔 / 날개
    let arm = '';
    if (k === 'micro') {
      arm = `<g class="wing">${P.part('M234 128 C 270 96, 322 84, 366 92 C 344 104, 330 108, 320 116 C 340 116, 330 124, 312 128 C 322 132, 300 138, 288 140 C 270 146, 254 148, 244 150 Z', 'acc')}<path d="M260 132 L340 98 M270 138 L330 112 M252 142 L300 128" stroke="${P.line}" stroke-width="1.4" opacity=".4"/></g>`;
      s += up(P.part('M192 168 C 166 186, 146 212, 136 236 C 162 230, 186 214, 204 190 Z', 'acc'));
    } else if (['raptor', 'ovi', 'caudi', 'guan', 'troodon', 'bird'].includes(k)) {
      arm = `<g class="wing">${P.part('M238 126 C 254 140, 264 160, 262 184 L 254 178 L 252 192 L 244 182 L 238 196 L 232 182 L 222 192 L 222 176 L 212 182 C 218 164, 224 146, 228 132 Z', 'acc')}<path d="M240 140 L248 182 M232 146 L236 188 M226 154 L224 184" stroke="${P.line}" stroke-width="1.4" opacity=".35"/></g>`;
      arm += P.part('M240 134 C 252 144, 260 156, 262 168 L 270 174 L 260 174 L 262 180 L 254 174 C 250 162, 242 152, 232 146 Z');
    } else if (k === 'theri') {
      arm = P.part('M240 118 C 262 138, 276 168, 280 198 C 292 218, 300 236, 304 250 C 294 240, 286 232, 278 226 C 284 240, 286 248, 286 256 C 276 244, 270 234, 266 222 C 258 200, 246 170, 230 150 Z');
    } else if (k === 'deino') {
      arm = P.part('M240 124 C 262 142, 274 168, 278 194 L 296 222 C 286 218, 280 214, 276 210 L 282 230 C 272 222, 268 214, 266 206 C 258 186, 246 162, 230 150 Z');
    } else if (k === 'mono') {
      arm = P.part('M240 136 C 248 140, 252 146, 252 152 L 262 156 L 252 160 C 246 154, 240 150, 234 148 Z');
    } else {
      arm = P.part('M240 134 C 252 144, 258 156, 260 166 L 268 172 L 258 172 L 260 178 L 252 172 C 248 162, 240 152, 232 146 Z');
    }
    s += up(arm);
    if (k === 'fuzzy' || k === 'guan' || k === 'theri' || k === 'deino') s += up(P.fuzz([[-30, 121], [20, 118], [80, 116], [140, 124], [168, 108], [210, 104], [238, 110], [256, 88], [266, 68]], 8));
    const top = k === 'mimic' || k === 'theri' || k === 'deino' ? -36 : 0;
    return { svg: s, vb: [longTail || k === 'bird' ? -48 : -50, top + (lift ? -lift + 30 : 6), longTail ? 420 : 422, 260 - top - (lift ? -lift + 30 : 6) + 2] };
  }

  /* ---------- 3. 목이 긴 공룡 ---------- */
  function sauro(P, b) {
    let s = '';
    const NK = { up: [230, 62], mid: [190, 36], low: [210, 12], long: [280, 30], short: [128, 26], down: [150, -22], pro: [100, 30] }[b.neck || 'mid'];
    const [len, angD] = NK;
    const a = angD * Math.PI / 180;
    const pro = !!b.pro;
    const S = pro ? [262, 124] : [318, 136];
    const u = [Math.cos(a), -Math.sin(a)], p = [Math.sin(a), Math.cos(a)];
    const H = [S[0] + u[0] * len, S[1] + u[1] * len];
    const w0 = pro ? 22 : b.thick ? 40 : 34, w1 = pro ? 10 : 14;
    const pt = (q, k, w) => `${(q[0] + p[0] * k * w).toFixed(1)} ${(q[1] + p[1] * k * w).toFixed(1)}`;
    const mid = [S[0] + u[0] * len * .5, S[1] + u[1] * len * .5];
    const bend = angD > 40 ? 18 : 10;
    const neckD = `M${pt(S, -1, w0)} Q${(mid[0] - p[0] * (w0 * .6 + bend)).toFixed(1)} ${(mid[1] - p[1] * (w0 * .6 + bend)).toFixed(1)} ${pt(H, -1, w1)} L${pt(H, 1, w1)} Q${(mid[0] + p[0] * (w1 + 6 - bend)).toFixed(1)} ${(mid[1] + p[1] * (w1 + 6 - bend)).toFixed(1)} ${pt(S, 1, w0 + 6)} Z`;
    const HEADS = {
      brachio: 'M-14 -6 C -14 -30, 8 -38, 20 -24 C 36 -22, 50 -12, 52 -2 C 52 8, 40 12, 24 12 L -4 12 C -14 12, -16 4, -14 -6 Z',
      diplo: 'M-14 -8 C -6 -18, 20 -18, 40 -10 C 54 -6, 62 0, 60 6 C 52 12, 32 12, 12 12 L -10 12 C -18 8, -18 -2, -14 -8 Z',
      camara: 'M-14 -10 C -8 -26, 18 -28, 32 -18 C 44 -12, 50 0, 48 8 C 44 14, 30 16, 14 16 L -8 14 C -16 10, -18 0, -14 -10 Z',
      titan: 'M-14 -8 C -8 -22, 14 -24, 30 -16 C 44 -10, 52 -2, 50 6 C 46 12, 32 14, 14 14 L -8 12 C -16 8, -18 -2, -14 -8 Z',
      niger: 'M-14 -8 C -4 -16, 20 -16, 36 -12 L 52 -16 C 56 -4, 56 4, 52 12 C 40 12, 20 12, 4 12 L -12 10 C -18 6, -18 -2, -14 -8 Z',
      pro: 'M-10 -8 C -4 -16, 16 -16, 30 -10 C 40 -6, 46 0, 44 6 C 38 10, 24 10, 10 10 L -8 10 C -14 6, -14 -2, -10 -8 Z',
    };
    const hk = b.head || 'camara';
    const tilt = angD > 0 ? -angD * 0.25 : -angD * 0.6 + 8;
    let headS = `<g transform="translate(${H[0].toFixed(1)},${H[1].toFixed(1)}) rotate(${tilt.toFixed(1)})">` + P.part(HEADS[hk]) +
      `<path d="M8 ${hk === 'camara' ? 8 : 6} Q 26 ${hk === 'camara' ? 12 : 9} 42 4" fill="none" stroke="${P.line}" stroke-width="2.2" stroke-linecap="round"/>` +
      `<circle cx="${hk === 'brachio' ? 18 : 30}" cy="${hk === 'brachio' ? -20 : -6}" r="2.6" fill="${P.line}"/>` + P.eye(hk === 'brachio' ? 6 : 8, -4, 4.6) + '</g>';
    let spines = '';
    if (b.spines) {
      for (let i = 0; i < 9; i++) {
        const t = i / 9, q = [S[0] + u[0] * len * t, S[1] + u[1] * len * t];
        const base = [q[0] - p[0] * (w0 + (w1 - w0) * t) * .9, q[1] - p[1] * (w0 + (w1 - w0) * t) * .9];
        const L = 62 * (1 - t * .55);
        spines += `M${(base[0] - 4).toFixed(1)} ${base[1].toFixed(1)} L${(base[0] - p[0] * L - 10).toFixed(1)} ${(base[1] - p[1] * L).toFixed(1)} L${(base[0] + 4).toFixed(1)} ${base[1].toFixed(1)} Z `;
      }
      for (let i = 0; i < 6; i++) { const x = 160 + i * 24, y = 104 - Math.sin(i / 6 * Math.PI) * 14; spines += `M${x - 5} ${y + 6} L${x - 8} ${y - 26 + i * 2} L${x + 5} ${y + 6} Z `; }
    }
    const spineS = spines ? `<path d="${spines}" fill="${P.acc}" stroke="${P.line}" stroke-width="1.6" stroke-linejoin="round"/>` : '';
    const neckOrigin = angD < 0 ? '0% 0%' : '0% 100%';
    // 꼬리
    let tailD = b.tail === 'whip' ? 'M126 146 C 60 150, -10 186, -150 226 C -40 206, 60 188, 132 198 Z' : 'M126 146 C 80 150, 40 170, 0 200 C 44 194, 90 188, 132 198 Z';
    if (pro) tailD = 'M130 128 C 90 124, 40 132, -20 150 C 40 158, 90 162, 140 168 Z';
    let tail = P.part(tailD, 'tail');
    if (b.club) tail += P.part('M-6 196 C -20 184, -4 172, 12 180 C 22 186, 18 202, 4 206 C -6 206, -10 202, -6 196 Z', 'acc');
    s += `<g class="tail">${tail}</g>`;
    if (pro) {
      s += `<g transform="translate(22,-4)">${P.part(bigLeg, 'far')}</g>`;
      s += `<g transform="rotate(-10 150 160)">${P.part('M110 130 C 130 96, 230 92, 270 116 C 290 130, 290 162, 270 180 C 240 204, 170 206, 134 190 C 110 178, 100 152, 110 130 Z')}</g>`;
      s += P.part(bigLeg);
      s += `<g class="neck" style="transform-origin:${neckOrigin}">${P.part(neckD)}${headS}</g>`;
      s += P.part('M258 150 C 270 164, 276 182, 274 200 L 284 206 L 274 208 L 278 216 L 266 210 C 262 194, 256 178, 246 166 Z');
      return { svg: s, vb: [-28, 40, 420, 222] };
    }
    const tilted = angD >= 50, L = b.small ? 22 : 40;
    s = `<g transform="translate(0,${-L})">${s}</g>`;
    s += P.part(pillar(140, 186 - L), 'far') + P.part(pillar(290, (tilted ? 160 : 182) - L), 'far');
    let up = '';
    if (spineS) up += spineS;
    up += `<g class="neck" style="transform-origin:${neckOrigin}">${P.part(neckD)}${headS}</g>`;
    const body = 'M120 150 C 140 92, 290 80, 338 122 C 360 148, 352 196, 306 210 C 246 226, 162 222, 128 200 C 108 186, 108 168, 120 150 Z';
    up += `<g ${tilted ? 'transform="rotate(-7 150 190)"' : ''}>${P.part(body)}</g>`;
    if (b.armor) { let d = ''; [[150, 130], [180, 118], [214, 112], [250, 114], [282, 124], [164, 160], [200, 150], [236, 148], [270, 156], [300, 150], [140, 182], [180, 186]].forEach(([x, y]) => d += `M${x} ${y} m-6 0 a6 5 0 1 0 12 0 a6 5 0 1 0 -12 0 `); up += `<path d="${d}" fill="${P.acc}" stroke="${P.line}" stroke-width="1.5" opacity=".85"/>`; }
    s += `<g transform="translate(0,${-L})">${up}</g>`;
    s += P.part(pillar(160, 190 - L), 'limb') + toes(160, 42, P) + P.part(pillar(312, (tilted ? 168 : 186) - L), 'limb') + toes(312, 42, P);
    const minX = Math.min(b.tail === 'whip' ? -156 : -8, H[0] - 30), maxX = Math.max(370, H[0] + 70), minY = Math.min(70, H[1] - 50) - L, maxY = 262;
    return { svg: s, vb: [minX, minY, maxX - minX, maxY - minY] };
  }

  /* ---------- 4. 뿔 공룡 ---------- */
  function cera(P, b) {
    let s = '';
    let tail = P.part('M112 160 C 70 160, 30 176, 0 196 C 40 196, 80 192, 118 198 Z', 'tail');
    if (b.tailfin) tail = P.part('M112 160 C 90 120, 40 130, 4 186 C 40 170, 80 168, 112 168 Z', 'acc') + tail;
    s += `<g class="tail">${tail}</g>`;
    s += P.part(pillar(122, 196, 40, 258), 'far') + P.part(pillar(262, 198, 38, 258), 'far');
    s += P.part('M100 160 C 110 110, 220 96, 280 120 C 310 134, 318 176, 296 204 C 260 226, 160 228, 118 210 C 96 198, 92 180, 100 160 Z');
    s += P.part(pillar(142, 200, 42, 260), 'limb') + toes(142, 42, P) + P.part(pillar(282, 202, 40, 260), 'limb') + toes(282, 40, P);
    let h = '';
    const fr = b.frill || 'big';
    const bumps = (cx, cy, r, a0, a1, n) => { let d = ''; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; d += `M${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r} m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 `; } return `<path d="${d}" fill="${P.acc}" stroke="${P.line}" stroke-width="1.5"/>`; };
    if (fr === 'big') h += P.part('M290 178 C 246 170, 212 124, 220 80 C 228 42, 280 34, 312 58 C 336 78, 340 118, 326 150 Z', 'acc') + bumps(272, 108, 62, -215, -45, 9);
    if (fr === 'long') h += P.part('M292 180 C 236 172, 184 112, 192 54 C 198 16, 262 8, 296 38 C 324 64, 332 118, 322 152 Z', 'acc') + `<ellipse cx="236" cy="74" rx="13" ry="24" fill="${P.line}" opacity=".3" transform="rotate(-40 236 74)"/><ellipse cx="270" cy="56" rx="11" ry="20" fill="${P.line}" opacity=".3" transform="rotate(-30 270 56)"/>`;
    if (fr === 'spiky' || fr === 'centro') {
      h += P.part('M290 176 C 256 168, 236 134, 242 104 C 250 76, 290 70, 314 90 C 330 106, 332 134, 322 152 Z', 'acc');
      const sp = fr === 'spiky' ? [[-200, 62], [-176, 80], [-152, 92], [-128, 92], [-104, 80], [-82, 62]] : [[-150, 30], [-118, 34]];
      let d = '';
      sp.forEach(([ang, L]) => { const a = ang * Math.PI / 180, cx = 278, cy = 124, r = 44; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; const ex = cx + Math.cos(a) * (r + L), ey = cy + Math.sin(a) * (r + L); const px = -Math.sin(a) * 7, py = Math.cos(a) * 7; d += fr === 'centro' ? `M${x - px} ${y - py} Q${ex - 20} ${ey - 10} ${ex + 14} ${ey + 10} Q${ex - 10} ${ey + 4} ${x + px} ${y + py} Z ` : `M${x - px} ${y - py} L${ex} ${ey} L${x + px} ${y + py} Z `; });
      h += `<path d="${d}" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="2" stroke-linejoin="round"/>`;
    }
    if (fr === 'small') h += P.part('M290 174 C 268 164, 258 138, 266 116 C 274 98, 300 96, 314 110 C 324 122, 326 142, 320 156 Z', 'acc');
    // 먼 쪽 눈 위 뿔
    const B = (b.brow || 0) * 64, Nn = (b.nose || 0) * 72;
    if (B > 4) h += `<path d="M318 122 C 320 ${122 - B * .6}, 330 ${122 - B}, 344 ${120 - B * 1.05} C 338 ${122 - B * .6}, 334 ${122 - B * .2}, 334 124 Z" fill="${mix(P.belly, P.dark, .5)}" stroke="${P.line}" stroke-width="2"/>`;
    h += P.part('M272 150 C 276 120, 310 104, 340 112 C 364 118, 384 140, 392 158 L 400 172 C 396 182, 384 188, 370 186 L 340 196 C 312 200, 284 188, 274 170 Z');
    h += `<path d="M378 150 C 398 152, 410 168, 402 184 C 394 178, 384 176, 372 180 Z" fill="#4a3a2a" stroke="${P.line}" stroke-width="2"/>`;
    h += `<path d="M330 186 Q356 190 376 180" fill="none" stroke="${P.line}" stroke-width="2.2" stroke-linecap="round"/><circle cx="372" cy="146" r="3" fill="${P.line}"/>`;
    if (B > 4) h += `<path d="M326 124 C 328 ${124 - B * .6}, 338 ${124 - B}, 354 ${122 - B * 1.05} C 346 ${124 - B * .6}, 342 ${124 - B * .2}, 342 128 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="2"/>`;
    if (b.curl) h += `<path d="M360 140 C 362 110, 394 98, 408 118 C 398 112, 386 116, 380 140 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="2"/>`;
    else if (Nn > 4) h += `<path d="M362 142 C 364 ${142 - Nn * .55}, 372 ${142 - Nn}, 382 ${140 - Nn * 1.02} C 380 ${142 - Nn * .5}, 382 ${142 - Nn * .2}, 384 144 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="2"/>`;
    if (b.boss) h += `<path d="M346 134 C 348 116, 380 114, 386 132 C 380 140, 356 142, 346 134 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="2"/><path d="M354 128 l4 -4 M364 124 l2 -5 M374 126 l3 -4" stroke="${P.line}" stroke-width="1.6"/>`;
    h += P.eye(334, 138, 5.5);
    s += `<g class="head">${h}</g>`;
    const top = Math.min(fr === 'long' ? 4 : fr === 'big' ? 26 : fr === 'spiky' ? 6 : fr === 'centro' ? 36 : 60, 120 - Math.max(B, Nn) - 8);
    return { svg: s, vb: [-6, top, 420, 264 - top] };
  }

  /* ---------- 5. 골판 공룡 ---------- */
  function stego(P, b) {
    let s = '';
    const backY = (x) => 176 - 74 * Math.sin(Math.PI * (x - 106) / 216);
    const plate = (x, h, sharp) => { const y = backY(x), w = h * (sharp ? .32 : .46); return sharp ? `M${x - w} ${y + 8} L${x} ${y - h} L${x + w} ${y + 8} Z` : `M${x - w} ${y + 8} C ${x - w * .95} ${y - h * .55}, ${x - w * .4} ${y - h}, ${x} ${y - h * 1.05} C ${x + w * .4} ${y - h}, ${x + w * .95} ${y - h * .55}, ${x + w} ${y + 8} Z`; };
    const xs = [118, 144, 170, 196, 222, 248, 274, 298];
    const hs = { big: [30, 48, 62, 68, 62, 50, 38, 26], pointed: [34, 50, 62, 66, 60, 50, 40, 28], small: [18, 26, 32, 34, 32, 28, 22, 16], spiky: [40, 50, 54, 44, 38, 32, 26, 20] }[b.plates || 'big'];
    let back = '', front = '';
    xs.forEach((x, i) => {
      const spikeMode = b.plates === 'spiky' && i < 4;
      const d = spikeMode ? `M${x - 5} ${backY(x) + 6} L${x - 12} ${backY(x) - hs[i]} L${x + 5} ${backY(x) + 6} Z` : plate(x, hs[i], b.plates === 'pointed');
      (i % 2 ? back : front);
      if (i % 2) back += d + ' '; else front += d + ' ';
    });
    s += `<g class="plates"><path d="${back}" fill="${mix(P.acc, '#000', .25)}" stroke="${P.line}" stroke-width="2" stroke-linejoin="round"/></g>`;
    let tail = P.part('M120 168 C 80 172, 40 186, 0 200 C 40 204, 90 204, 126 208 Z', 'tail');
    tail += `<path d="M24 196 L-2 160 L36 192 Z M40 194 L24 154 L52 190 Z M18 204 L-14 216 L28 208 Z M34 206 L14 228 L44 208 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="2" stroke-linejoin="round"/>`;
    s += `<g class="tail">${tail}</g>`;
    s += P.part(pillar(140, 190, 44, 258), 'far') + P.part(pillar(286, 200, 36, 258), 'far');
    s += `<g class="plates"><path d="${front}" fill="url(#${P.id}a)" stroke="${P.line}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
    s += P.part('M110 176 C 120 110, 220 84, 280 120 C 310 140, 330 170, 320 196 C 300 220, 200 226, 140 214 C 112 206, 104 192, 110 176 Z');
    if (b.plates === 'spiky' || b.plates === 'small') s += `<path d="M150 186 L120 200 L156 196 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="2"/>`;
    s += P.part(pillar(160, 194, 46, 260), 'limb') + toes(160, 46, P) + P.part(pillar(300, 202, 38, 260), 'limb') + toes(300, 38, P);
    let h = P.part('M298 162 C 328 170, 348 188, 358 204 L 340 222 C 326 208, 310 198, 294 192 Z');
    h += P.part('M346 196 C 360 188, 384 192, 396 204 C 402 212, 398 220, 384 222 L 356 224 C 344 222, 340 206, 346 196 Z');
    h += `<path d="M386 212 Q 396 214 400 210" stroke="${P.line}" stroke-width="2" fill="none"/>` + P.eye(366, 202, 4.5);
    s += `<g class="head">${h}</g>`;
    return { svg: s, vb: [-18, 60, 424, 204] };
  }

  /* ---------- 6. 갑옷 공룡 ---------- */
  function anky(P, b) {
    let s = '';
    let tail = P.part('M96 204 C 60 206, 30 212, 4 220 C 30 228, 64 230, 100 230 Z', 'tail');
    if (b.club) tail += P.part('M-18 222 C -24 206, -4 200, 10 208 C 22 200, 30 214, 22 226 C 30 236, 12 244, 2 236 C -10 244, -22 236, -18 222 Z', 'acc');
    if (b.spikes === 'side') tail += `<path d="M30 212 L22 196 L42 210 Z M56 208 L50 190 L68 206 Z M80 206 L76 188 L92 204 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="1.6"/>`;
    s += `<g class="tail">${tail}</g>`;
    const legTop = b.slim ? 204 : 214;
    s += P.part(pillar(120, legTop, 40, 258), 'far') + P.part(pillar(270, legTop, 40, 258), 'far');
    const body = b.slim ? 'M84 222 C 90 156, 170 140, 236 142 C 300 146, 340 180, 342 222 C 300 236, 124 236, 84 222 Z' : 'M76 226 C 78 150, 160 124, 230 126 C 302 128, 346 170, 348 226 C 300 240, 120 240, 76 226 Z';
    s += P.part(body);
    let arm = '';
    const rows = b.slim ? [[.82, 10, 9], [.55, 8, 7]] : [[.86, 12, 10], [.62, 11, 9], [.36, 9, 8]];
    rows.forEach(([k, n, r]) => { for (let i = 0; i < n; i++) { const t = Math.PI * (0.08 + 0.84 * i / (n - 1)); const x = 212 + Math.cos(Math.PI - t) * 132 * k, y = 226 - Math.sin(t) * (b.slim ? 82 : 98) * k; arm += `M${x - r} ${y} Q${x} ${y - r * 1.3} ${x + r} ${y} Q${x} ${y + r * .8} ${x - r} ${y} Z `; } });
    s += `<path d="${arm}" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="1.6" opacity=".9"/>`;
    let sp = '';
    for (let i = 0; i < 8; i++) { const x = 96 + i * 32; sp += `M${x} 222 L${x + 6} ${b.spikes === 'side' ? 246 : 236} L${x + 14} 222 Z `; }
    if (b.spikes === 'shoulder') sp += 'M300 168 L350 132 L318 182 Z M290 186 L344 170 L304 196 Z';
    if (b.spikes === 'neck') sp += 'M282 146 L298 96 L300 150 Z M300 156 L330 112 L318 164 Z M262 140 L270 98 L280 142 Z';
    s += `<path d="${sp}" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="2" stroke-linejoin="round"/>`;
    s += P.part(pillar(140, legTop + 4, 44, 260), 'limb') + toes(140, 44, P) + P.part(pillar(290, legTop + 4, 42, 260), 'limb') + toes(290, 42, P);
    let h = P.part('M326 188 C 340 172, 372 170, 390 186 C 400 196, 400 212, 390 220 L 360 226 C 340 226, 324 208, 326 188 Z');
    h += `<path d="M334 182 L326 166 L346 176 Z M338 222 L326 236 L348 224 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="1.8"/>`;
    h += `<path d="M380 210 Q 392 212 396 206" stroke="${P.line}" stroke-width="2" fill="none"/>` + P.eye(364, 194, 4.6);
    s += `<g class="head">${h}</g>`;
    return { svg: s, vb: [b.club ? -30 : -6, b.spikes === 'shoulder' || b.spikes === 'neck' ? 90 : 112, b.club ? 434 : 410, b.spikes === 'shoulder' || b.spikes === 'neck' ? 174 : 152] };
  }

  /* ---------- 7. 오리주둥이·초식 공룡 ---------- */
  function orni(P, b) {
    let s = '';
    const biped = b.stance === 'biped';
    const longT = b.longtail ? (b.longtail === 2 ? 2 : 1) : 0;
    if (b.sail) s += P.part('M118 132 C 140 52, 250 50, 302 114 Z', 'acc');
    let tailD = longT === 2 ? 'M120 140 C 60 130, -40 132, -170 150 C -40 162, 60 170, 126 178 Z' : longT ? 'M120 140 C 70 132, 10 136, -70 152 C 10 164, 80 172, 126 178 Z' : 'M120 140 C 80 136, 40 140, 0 156 C 44 166, 90 172, 126 178 Z';
    let tail = P.part(tailD, 'tail');
    if (b.quills) tail += `<path d="M20 146 l-6 -26 M40 142 l-4 -28 M60 140 l-2 -28 M80 138 l0 -26 M100 138 l2 -22" stroke="${P.dark}" stroke-width="2.4" stroke-linecap="round"/>`;
    s += `<g class="tail">${tail}</g>`;
    s += `<g transform="translate(26,-4)">${P.part(bigLeg, 'far')}</g>`;
    if (!biped) s += P.part('M284 172 C 292 198, 296 228, 296 258 L 312 258 C 312 234, 306 202, 300 176 Z', 'far');
    s += '@@HEAD@@' + P.part('M110 140 C 130 100, 220 96, 280 118 C 304 128, 314 156, 300 180 C 280 206, 200 214, 150 202 C 118 194, 104 168, 110 140 Z');
    s += P.part(bigLeg, 'limb');
    let h = P.part('M268 120 C 290 100, 304 84, 318 74 L 340 96 C 330 112, 316 136, 300 156 Z');
    const HEAD = {
      duck: 'M312 70 C 320 56, 346 52, 370 62 C 386 68, 402 80, 410 92 C 414 100, 408 106, 398 106 L 344 104 C 326 104, 312 92, 312 70 Z',
      beak: 'M312 72 C 320 58, 344 54, 366 62 C 382 68, 396 80, 400 94 C 400 102, 390 106, 380 104 L 340 104 C 324 102, 312 90, 312 72 Z',
      small: 'M312 72 C 318 60, 338 56, 356 62 C 370 66, 382 76, 384 86 C 384 94, 374 96, 364 96 L 336 98 C 322 98, 312 88, 312 72 Z',
      parrot: 'M312 70 C 318 52, 344 48, 362 58 C 376 66, 380 82, 374 94 C 366 104, 350 106, 336 104 C 320 100, 312 88, 312 70 Z',
    };
    const hk = b.head || 'duck';
    const C = b.crest;
    if (C === 'tube') h += P.part('M328 62 C 300 40, 256 28, 224 32 C 218 42, 224 50, 234 50 C 268 50, 298 62, 322 78 Z', 'acc');
    if (C === 'spike') h += P.part('M326 66 C 310 50, 290 38, 270 30 C 286 46, 304 62, 316 76 Z', 'acc');
    h += P.part(HEAD[hk]);
    if (C === 'helmet') h += P.part('M318 70 C 310 36, 340 18, 366 28 C 384 36, 386 58, 370 68 C 352 62, 334 64, 318 70 Z', 'acc');
    if (C === 'hatchet') h += P.part('M326 64 C 326 40, 344 26, 362 32 L 352 46 L 382 48 C 374 60, 356 64, 340 68 Z', 'acc');
    if (C === 'small') h += P.part('M328 60 C 332 48, 346 46, 354 56 Z', 'acc');
    if (C === 'arch' || C === 'bump') h += P.part(C === 'bump' ? 'M348 62 C 356 40, 384 44, 392 74 C 380 66, 364 62, 348 62 Z' : 'M352 62 C 362 50, 380 54, 388 70 C 378 66, 364 64, 352 62 Z', 'acc');
    const tip = { duck: 'M394 84 C 406 86, 416 96, 410 104 L 396 106 Z', beak: 'M386 84 C 396 88, 402 96, 398 102 L 386 104 Z', small: 'M372 78 C 382 80, 386 88, 382 94 L 372 96 Z', parrot: 'M356 76 C 372 74, 384 86, 376 100 C 370 104, 362 102, 356 98 Z' }[hk];
    h += `<path d="${tip}" fill="${hk === 'parrot' ? '#4a3a2a' : '#d9c79c'}" stroke="${P.line}" stroke-width="1.8"/>`;
    h += `<path d="M334 ${hk === 'small' ? 92 : 98} Q ${hk === 'duck' ? 370 : 360} ${hk === 'small' ? 96 : 104} ${hk === 'duck' ? 396 : 382} ${hk === 'small' ? 90 : 98}" fill="none" stroke="${P.line}" stroke-width="2.2" stroke-linecap="round"/>`;
    if (b.fangs) h += `<path d="M352 92 l3 8 l3 -8 Z" fill="#fbf6e6" stroke="${P.line}" stroke-width="1.2"/>`;
    if (hk === 'parrot') h += `<path d="M328 88 L314 96 L330 96 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="1.6"/>`;
    h += P.eye(338, 72, 5.5);
    let arm;
    if (biped) arm = P.part(b.strongarms ? 'M272 150 C 290 160, 298 176, 300 194 L 312 200 L 300 204 L 304 212 L 292 206 C 288 190, 278 176, 262 168 Z' : 'M272 152 C 286 160, 292 172, 294 186 L 302 192 L 292 194 L 294 200 L 286 194 C 282 182, 274 172, 262 166 Z');
    else arm = P.part('M278 168 C 292 196, 298 228, 298 260 L 318 260 C 318 232, 312 198, 304 172 Z') + toes(298, 20, P);
    if (b.thumb && !biped) arm += `<path d="M314 238 L334 216 L322 244 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="1.8"/>`;
    s = s.replace('@@HEAD@@', `<g class="head">${h}</g>`) + arm;
    const minX = longT === 2 ? -176 : longT ? -76 : -6;
    const minY = C === 'helmet' ? 14 : C === 'hatchet' ? 22 : C === 'tube' ? 24 : b.sail ? 46 : 44;
    return { svg: s, vb: [minX, minY, 422 - minX, 264 - minY] };
  }

  /* ---------- 8. 박치기 공룡 ---------- */
  function pachy(P, b) {
    let s = '';
    s += `<g class="tail">${P.part('M120 140 C 80 134, 40 136, 0 148 C 40 158, 90 164, 126 172 Z', 'tail')}</g>`;
    s += `<g transform="translate(22,-4)">${P.part(bigLeg, 'far')}</g>`;
    s += '@@HEAD@@' + P.part('M118 136 C 138 104, 210 98, 246 116 C 266 128, 270 156, 254 176 C 236 196, 180 200, 148 190 C 122 180, 108 160, 118 136 Z');
    s += P.part(bigLeg, 'limb');
    let h = P.part('M234 118 C 248 98, 262 84, 276 76 L 296 98 C 284 112, 270 130, 258 150 Z');
    h += P.part('M268 86 C 266 60, 288 44, 312 46 C 330 48, 342 62, 344 80 C 346 94, 340 104, 326 106 L 290 108 C 274 108, 266 100, 268 86 Z');
    const D = b.dome;
    if (D === 'dome' || D === 'small' || D === 'spiky') h += `<path d="${D === 'small' ? 'M276 70 C 276 50, 296 40, 316 44 C 330 48, 336 58, 336 66 C 318 62, 294 64, 276 70 Z' : 'M270 72 C 266 36, 296 16, 322 26 C 338 32, 344 50, 340 66 C 320 62, 292 64, 270 72 Z'}" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="2.4"/>`;
    let k = '';
    const knobs = D === 'flat' ? [[272, 64], [282, 56], [294, 52], [306, 52], [318, 56], [332, 62], [342, 74], [270, 78]] : [[268, 78], [276, 70], [338, 70], [344, 80], [262, 88]];
    knobs.forEach(([x, y]) => k += `M${x - 4} ${y} a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 `);
    h += `<path d="${k}" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="1.4"/>`;
    if (D === 'spiky' || D === 'flat') h += `<path d="M268 70 L240 46 L274 64 Z M272 62 L252 30 L282 56 Z M282 56 L274 20 L292 50 Z" fill="url(#${P.id}k)" stroke="${P.line}" stroke-width="1.8" stroke-linejoin="round"/>`;
    h += `<path d="M334 96 C 340 98, 346 94, 346 88 L 344 80 C 342 88, 338 92, 332 94 Z" fill="#d9c79c" stroke="${P.line}" stroke-width="1.5"/>`;
    h += `<path d="M308 98 Q 324 102 338 96" fill="none" stroke="${P.line}" stroke-width="2" stroke-linecap="round"/>` + P.eye(310, 78, 5);
    s = s.replace('@@HEAD@@', `<g class="head">${h}</g>`);
    s += P.part('M246 150 C 258 158, 264 170, 266 182 L 274 188 L 264 188 L 266 194 L 258 188 C 254 176, 246 166, 236 160 Z');
    return { svg: s, vb: [-6, D === 'spiky' || D === 'flat' ? 10 : 16, 360, D === 'spiky' || D === 'flat' ? 254 : 248] };
  }

  const TPL = { thero, small, sauro, cera, stego, anky, orni, pachy };

  // 공룡 한 마리 그림 (캐시)
  const cache = {};
  function draw(dino) {
    const b = dino.body;
    const P = painter(dino.col, { feather: b.t === 'small' && b.kind !== 'slender' });
    const r = TPL[b.t](P, b);
    return { svg: P.defs + r.svg, vb: r.vb, t: b.t };
  }
  // 장면에 배치: 발이 feetY에 오도록, 상자 안에 맞춤
  function place(dino, cx, feetY, maxW, maxH, act = 'main') {
    const r = draw(dino);
    const [x, y, w, h] = r.vb;
    const s = Math.min(maxW / w, maxH / (260 - y));
    const tx = cx - (x + w / 2) * s, ty = feetY - 260 * s;
    const shadowW = w * s * 0.42;
    return `<ellipse cx="${cx}" cy="${feetY + 2}" rx="${shadowW}" ry="${Math.max(8, 14 * s)}" fill="#000" opacity=".22" filter="url(#soft)"/>
      <g transform="translate(${tx.toFixed(1)},${ty.toFixed(1)}) scale(${s.toFixed(3)})"><g class="actor t-${r.t}" data-act="${act}"><g class="breath">${r.svg}</g></g></g>`;
  }
  function mini(dino, cls = '') {
    const r = draw(dino);
    return `<svg class="mini ${cls}" viewBox="${r.vb.join(' ')}" xmlns="http://www.w3.org/2000/svg">${r.svg}</svg>`;
  }

  /* ---------- 배경 (서식지별) ---------- */
  const HAB = {
    forest: { sky: ['#9fd0e8', '#e8f2e4'], far: '#9db8b4', mid: '#6f9a6a', ground: ['#7d9a4e', '#5f7a3a'], plants: 'conifer' },
    plains: { sky: ['#8ec9ef', '#f4ecd2'], far: '#b6c4c8', mid: '#a7b86c', ground: ['#a9b25e', '#8a8f44'], plants: 'mixed' },
    desert: { sky: ['#a8d4ee', '#fbe6c4'], far: '#e0b48a', mid: '#d8a06a', ground: ['#e2be86', '#c99a5e'], plants: 'dry' },
    river: { sky: ['#9ccfe6', '#eef4e2'], far: '#a7c0b6', mid: '#7aa274', ground: ['#8aa456', '#6a843e'], plants: 'reeds', water: 1 },
    polar: { sky: ['#b7cfe2', '#eef2f4'], far: '#c8d4dc', mid: '#8a9e9a', ground: ['#a7ae8a', '#87906c'], plants: 'conifer', snow: 1 },
    arid: { sky: ['#f2c79a', '#fbeedd'], far: '#d6a682', mid: '#c48b5c', ground: ['#c99a62', '#a87a46'], plants: 'dry' },
    coast: { sky: ['#8fcbea', '#eef6f2'], far: '#9fc3cc', mid: '#86a874', ground: ['#c8b884', '#a99a68'], plants: 'mixed', sea: 1 },
  };
  function conifer(x, y, h, c) { return `<g transform="translate(${x},${y})"><g class="tree" data-act="tree"><rect x="-5" y="${-h * .3}" width="10" height="${h * .3}" fill="#6b4a2e"/>${[0, 1, 2, 3].map(i => `<path d="M${-h * (.26 - i * .045)} ${-h * (.22 + i * .2)} L0 ${-h * (.5 + i * .17)} L${h * (.26 - i * .045)} ${-h * (.22 + i * .2)} Z" fill="${mix(c, '#000', i * .06)}"/>`).join('')}</g></g>`; }
  function cycad(x, y, s, c) { return `<g transform="translate(${x},${y}) scale(${s})"><g class="fern" data-act="fern"><path d="M-10 0 C -12 -30, -8 -50, -6 -60 L 6 -60 C 8 -50, 12 -30, 10 0 Z" fill="#7a5a36" stroke="#4a3420" stroke-width="2"/><path d="M-8 -50 l16 -6 M-8 -38 l16 -6 M-8 -26 l16 -6 M-8 -14 l16 -6" stroke="#5a4028" stroke-width="2"/>${[-70, -40, -15, 15, 40, 70, -95, 95].map(a => `<path d="M0 -60 Q ${Math.sin(a * Math.PI / 180) * 50} ${-60 - Math.cos(a * Math.PI / 180) * 50} ${Math.sin(a * Math.PI / 180) * 80} ${-60 - Math.cos(a * Math.PI / 180) * 40}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`).join('')}</g></g>`; }
  function fern(x, y, s, c) { return `<g transform="translate(${x},${y}) scale(${s})"><g class="fern" data-act="fern">${[-60, -35, -12, 12, 35, 60].map(a => `<path d="M0 0 Q ${Math.sin(a * Math.PI / 180) * 30} -40 ${Math.sin(a * Math.PI / 180) * 70} ${-50 + Math.abs(a) * .3}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M0 0 Q ${Math.sin(a * Math.PI / 180) * 30} -40 ${Math.sin(a * Math.PI / 180) * 70} ${-50 + Math.abs(a) * .3}" fill="none" stroke="${mix(c, '#fff', .3)}" stroke-width="12" stroke-dasharray="2 5" stroke-linecap="round" opacity=".7"/>`).join('')}</g></g>`; }
  function reeds(x, y, c) { return `<g transform="translate(${x},${y})"><g class="fern" data-act="fern">${[-14, -6, 2, 10, 18].map((d, i) => `<path d="M${d} 0 Q ${d + 4} -40 ${d - 2 + i} ${-70 - i * 8}" stroke="${c}" stroke-width="4" fill="none"/><ellipse cx="${d - 2 + i}" cy="${-74 - i * 8}" rx="3.5" ry="9" fill="#7a5a36"/>`).join('')}</g></g>`; }
  function shrub(x, y, s, c) { return `<g transform="translate(${x},${y}) scale(${s})"><g class="bush" data-act="bush"><ellipse cx="-22" cy="-16" rx="26" ry="20" fill="${mix(c, '#000', .1)}"/><ellipse cx="18" cy="-18" rx="28" ry="22" fill="${c}"/><ellipse cx="-2" cy="-32" rx="26" ry="20" fill="${mix(c, '#fff', .12)}"/>${[[-10, -36], [14, -24], [-26, -18]].map(([a, b2]) => `<circle cx="${a}" cy="${b2}" r="3.5" fill="#f2d16b"/>`).join('')}</g></g>`; }
  function rock(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><g class="rock" data-act="rock"><path d="M-50 0 Q-56 -40 -20 -52 Q20 -64 46 -34 Q60 -10 50 0 Z" fill="#a49a8c" stroke="#6d6259" stroke-width="3"/><path d="M-24 -36 Q-8 -46 10 -40" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/><path d="M10 -6 Q 26 -20 36 -10" fill="none" stroke="#6d6259" stroke-width="2" opacity=".5"/></g></g>`; }

  function scene(hab, seed = 1) {
    const H = HAB[hab] || HAB.plains;
    const id = uid();
    const r = (n) => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 * n; };
    let s = `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H.sky[0]}"/><stop offset="1" stop-color="${H.sky[1]}"/></linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H.ground[0]}"/><stop offset="1" stop-color="${H.ground[1]}"/></linearGradient>
      <filter id="soft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <rect x="-400" y="-200" width="1800" height="900" fill="url(#${id}s)"/>`;
    s += `<g class="sun" data-act="sun"><circle cx="${140 + r(60)}" cy="70" r="40" fill="#fff5c4" opacity=".55"/><circle cx="${140 + r(60) - (r(0))}" cy="70" r="28" fill="#fff8d8"/></g>`;
    s += [[200 + r(80), 60], [560 + r(80), 40], [820, 90]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g class="cloud" data-act="cloud" style="animation-delay:-${i * 4}s"><ellipse cx="0" cy="0" rx="46" ry="14" fill="#fff" opacity=".85"/><ellipse cx="26" cy="-8" rx="30" ry="14" fill="#fff" opacity=".85"/></g></g>`).join('');
    // 먼 산 (안개)
    s += `<path d="M-400 300 L-200 200 L-60 260 L80 170 L240 250 L380 180 L540 240 L700 160 L860 240 L1000 190 L1400 260 L1400 460 L-400 460 Z" fill="${H.far}" opacity=".75"/>`;
    if (hab === 'arid' || hab === 'desert') s += `<path d="M560 330 L590 250 L700 246 L730 330 Z" fill="${mix(H.mid, '#000', .15)}" opacity=".7"/><path d="M590 250 L700 246 L704 262 L586 266 Z" fill="${mix(H.mid, '#fff', .2)}" opacity=".6"/>`;
    s += `<path d="M-400 340 Q -100 286 160 320 Q 420 280 700 318 Q 900 292 1400 322 L1400 460 L-400 460 Z" fill="${H.mid}"/>`;
    if (H.sea) s += `<rect x="-400" y="300" width="1800" height="60" fill="#6fb8d6"/><path d="M-400 304 H1400" stroke="#d8f0f8" stroke-width="3" opacity=".7"/>`;
    // 숲 실루엣
    if (H.plants === 'conifer' || H.plants === 'mixed' || H.plants === 'reeds') for (let i = 0; i < 9; i++) { const x = -120 + i * 140 + r(60); s += `<path d="M${x - 16} 330 L${x} ${250 - r(40)} L${x + 16} 330 Z" fill="${mix(H.mid, '#000', .25)}" opacity=".8"/>`; }
    s += `<path d="M-400 380 Q 100 360 500 374 Q 900 386 1400 370 L1400 700 L-400 700 Z" fill="url(#${id}g)"/>`;
    if (H.snow) s += `<path d="M-100 400 Q 60 386 200 398 Q 120 410 -100 404 Z M640 392 Q 780 380 900 394 Q 800 404 640 398 Z" fill="#f4f6f8" opacity=".9"/><path d="M-400 380 Q 100 360 500 374 Q 900 386 1400 370" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>`;
    if (H.water) s += `<g class="sea" data-act="sea"><path d="M-400 418 Q 200 400 520 420 Q 840 440 1400 412 L1400 470 L-400 470 Z" fill="#6aaed0"/><path d="M-200 432 h120 M300 440 h90 M760 434 h140" stroke="#cfeaf6" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`;
    // 식물
    const pc = mix(H.mid, '#000', .1);
    if (H.plants === 'conifer') s += conifer(80, 392, 230, '#3d6a46') + conifer(900, 388, 260, '#355f40') + cycad(190, 404, .9, '#4f7f3c') + fern(820, 416, 1, '#4c8a3c') + fern(70, 420, .9, '#5c9a48');
    if (H.plants === 'mixed') s += conifer(910, 388, 210, '#46704a') + shrub(90, 410, 1.1, '#6f9a4a') + cycad(820, 410, .8, '#5d8a44') + fern(170, 420, .8, '#5c9a48');
    if (H.plants === 'reeds') s += reeds(80, 420, '#5e8a3a') + reeds(150, 424, '#6a9a44') + reeds(880, 418, '#5e8a3a') + conifer(940, 390, 220, '#3d6a46') + fern(800, 420, .9, '#4c8a3c');
    if (H.plants === 'dry') s += shrub(90, 410, .8, '#9a9a5a') + shrub(900, 408, .9, '#8e9250') + rock(820, 418, .9) + rock(150, 424, .6);
    if (H.plants !== 'dry') s += rock(760, 424, .55);
    return s;
  }

  window.DART = { draw, place, mini, scene, painter, mix, PAL };
})();

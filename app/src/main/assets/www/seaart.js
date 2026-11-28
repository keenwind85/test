/* 그림책 스타일 바다생물 그리기 (옆모습, 오른쪽을 봄) */
(function () {
  const mix = DART.mix;
  let N = 0; const uid = () => 's' + (++N).toString(36);
  const eyeR = (x, y, r = 7, white = true) => `<g class="eye">${white ? `<circle cx="${x}" cy="${y}" r="${r * 1.35}" fill="#f6f2e6" stroke="#222" stroke-width="1.6"/>` : ''}<circle cx="${x + r * .15}" cy="${y}" r="${r}" fill="#15161a"/><circle cx="${x + r * .45}" cy="${y - r * .4}" r="${r * .35}" fill="#fff"/></g>`;
  const fin = (P, d, k = 'acc') => P.part(d, k);
  const smile = (P, d, w = 2.4) => `<path d="${d}" fill="none" stroke="${P.line}" stroke-width="${w}" stroke-linecap="round"/>`;

  /* ---------- 1. 물고기 ---------- */
  function fish(P, b) {
    const k = b.kind;
    let s = '';
    if (k === 'seahorse') {
      s += `<g class="tail">${P.part('M180 200 C 170 240, 190 270, 214 262 C 230 254, 226 236, 212 236 C 202 238, 202 250, 210 250 C 196 252, 188 236, 196 218 Z')}</g>`;
      s += P.part('M150 70 C 140 100, 150 150, 176 196 C 190 214, 214 206, 214 186 C 214 150, 200 110, 196 80 C 192 60, 166 52, 150 70 Z');
      let r = ''; for (let y = 90; y < 200; y += 14) r += `M${150 + (y - 90) * .22} ${y} Q ${178 + (y - 90) * .2} ${y + 4} ${200 + (y - 90) * .12} ${y - 2} `;
      s += `<path d="${r}" stroke="${P.line}" stroke-width="1.6" fill="none" opacity=".45"/>`;
      s += fin(P, 'M150 120 C 130 126, 124 146, 136 160 C 142 150, 148 140, 156 136 Z');
      s += `<g class="head">${P.part('M150 70 C 146 46, 170 34, 190 44 C 204 52, 214 60, 246 62 C 254 64, 254 74, 246 76 C 220 76, 206 80, 196 86 C 180 96, 156 92, 150 70 Z')}${P.part('M160 44 L 166 22 L 176 40 L 184 24 L 188 44 Z', 'acc')}${eyeR(184, 58, 5)}</g>`;
      return { svg: s, vb: [110, 16, 160, 256] };
    }
    if (k === 'mola') {
      s += fin(P, 'M188 70 C 186 30, 196 0, 214 -10 C 224 20, 222 50, 214 76 Z');
      s += fin(P, 'M188 230 C 186 270, 196 300, 214 310 C 224 280, 222 250, 214 224 Z');
      s += P.part('M90 150 C 90 80, 150 40, 230 46 C 300 52, 330 100, 330 150 C 330 200, 300 248, 230 254 C 150 260, 90 220, 90 150 Z');
      s += `<g class="tail">${P.part('M96 92 C 70 100, 66 130, 74 150 C 66 170, 70 200, 96 208 C 88 190, 86 110, 96 92 Z', 'acc')}</g>`;
      s += fin(P, 'M262 150 C 250 130, 234 132, 232 150 C 234 168, 250 170, 262 150 Z');
      s += eyeR(292, 128, 8) + smile(P, 'M318 162 Q 326 168 330 160');
      return { svg: s, vb: [60, -16, 280, 332] };
    }
    if (k === 'moray') {
      s += `<g class="tail">${P.part('M250 130 C 200 120, 160 170, 110 170 C 70 170, 40 140, 4 150 C 30 180, 70 196, 112 196 C 170 196, 210 158, 252 160 Z')}</g>`;
      s += fin(P, 'M240 126 C 200 112, 160 158, 112 160 C 70 160, 40 132, 8 140 C 40 128, 70 150, 110 150 C 160 150, 196 104, 244 118 Z');
      s += `<g class="head">${P.part('M244 118 C 280 106, 330 112, 360 132 C 366 140, 362 148, 350 150 L 318 152 C 340 156, 352 162, 350 168 C 320 172, 280 170, 252 162 Z')}<path d="M320 150 L350 150" stroke="#7a2020" stroke-width="3"/>${eyeR(326, 128, 6)}</g>`;
      return { svg: s, vb: [-6, 92, 380, 116] };
    }
    const D = {
      clown: [100, 320, 66, 'round'], tang: [100, 330, 92, 'fork'], puffer: [120, 320, 82, 'round'], tuna: [50, 360, 70, 'moon'], sail: [40, 350, 56, 'moon'],
      flounder: [60, 340, 46, 'round'], lion: [110, 320, 64, 'round'], flying: [70, 350, 50, 'fork'], angler: [90, 340, 70, 'round'],
    }[k] || [90, 330, 70, 'fork'];
    const [x0, x1, H, tail] = D, cy = 150, mid = (x0 + x1) / 2 + 20;
    const T = x0 + 44;
    // 뒤쪽 지느러미
    if (k === 'sail') s += fin(P, `M${x1 - 70} ${cy - H * .7} C ${x1 - 110} ${cy - 170}, ${x0 + 140} ${cy - 170}, ${x0 + 90} ${cy - H * .5} Z`) + `<path d="M${x1 - 100} ${cy - H * .8} L${x1 - 110} ${cy - 150} M${x1 - 160} ${cy - H * .8} L${x1 - 170} ${cy - 150} M${x1 - 220} ${cy - H * .7} L${x1 - 220} ${cy - 120}" stroke="${P.line}" stroke-width="1.5" opacity=".4"/>`;
    if (k === 'lion') { let r = ''; for (let i = 0; i < 9; i++) { const x = x1 - 80 - i * 18; r += `M${x} ${cy - H * .8} L${x - 20} ${cy - H - 70 + i * 4} `; } s += `<path d="${r}" stroke="${P.line}" stroke-width="6" stroke-linecap="round"/><path d="${r}" stroke="#f3e6d8" stroke-width="3" stroke-linecap="round"/>`; }
    if (k !== 'sail' && k !== 'lion' && k !== 'flounder') s += fin(P, `M${x1 - 80} ${cy - H * .8} C ${x1 - 110} ${cy - H - 30}, ${x0 + 120} ${cy - H - 26}, ${x0 + 70} ${cy - H * .5} Z`);
    if (k !== 'flounder') s += fin(P, `M${x1 - 120} ${cy + H * .75} C ${x1 - 140} ${cy + H + 20}, ${x0 + 110} ${cy + H + 18}, ${x0 + 70} ${cy + H * .5} Z`);
    if (k === 'tuna' || k === 'sail') { let f = ''; for (let i = 0; i < 5; i++) { const x = T + 16 + i * 14; f += `M${x} ${cy - H * .45 + i * 1.5} l-6 -10 l-4 9 Z M${x} ${cy + H * .45 - i * 1.5} l-6 10 l-4 -9 Z `; } s += `<path d="${f}" fill="#f2c43a" stroke="${P.line}" stroke-width="1"/>`; }
    // 꼬리
    const TL = { fork: `M${T} ${cy} L${x0} ${cy - H * .8} C ${x0 + 14} ${cy - H * .2}, ${x0 + 14} ${cy + H * .2}, ${x0} ${cy + H * .8} Z`, round: `M${T} ${cy - H * .2} C ${x0 - 4} ${cy - H * .9}, ${x0 - 14} ${cy + H * .9}, ${T} ${cy + H * .2} Z`, moon: `M${T + 4} ${cy} C ${x0 + 20} ${cy - H * .6}, ${x0} ${cy - H * 1.4}, ${x0 - 14} ${cy - H * 1.5} C ${x0 + 10} ${cy - H * .6}, ${x0 + 10} ${cy + H * .6}, ${x0 - 14} ${cy + H * 1.5} C ${x0} ${cy + H * 1.4}, ${x0 + 20} ${cy + H * .6}, ${T + 4} ${cy} Z` }[tail];
    s += `<g class="tail">${fin(P, TL, k === 'tang' ? 'acc' : k === 'tuna' || k === 'sail' ? 'body' : 'acc')}</g>`;
    // 몸통
    const BD = k === 'puffer' ? `M${x1} ${cy} C ${x1 - 10} ${cy - H * 1.1}, ${x0 + 90} ${cy - H * 1.15}, ${T + 10} ${cy - H * .3} L ${T} ${cy - H * .15} L ${T} ${cy + H * .15} L ${T + 10} ${cy + H * .3} C ${x0 + 90} ${cy + H * 1.15}, ${x1 - 10} ${cy + H * 1.1}, ${x1} ${cy} Z`
      : k === 'angler' ? `M${x1} ${cy - 10} C ${x1 - 20} ${cy - H * 1.2}, ${x0 + 120} ${cy - H}, ${T + 10} ${cy - H * .25} L ${T} ${cy} L ${T + 10} ${cy + H * .25} C ${x0 + 120} ${cy + H * .8}, ${x1 - 20} ${cy + H}, ${x1 + 10} ${cy + 20} Z`
        : `M${x1} ${cy} C ${x1 - 20} ${cy - H * .65}, ${mid} ${cy - H}, ${T + 16} ${cy - H * .35} L ${T} ${cy - H * .15} L ${T} ${cy + H * .15} L ${T + 16} ${cy + H * .35} C ${mid} ${cy + H}, ${x1 - 20} ${cy + H * .65}, ${x1} ${cy} Z`;
    s += `<clipPath id="${P.id}fb"><path d="${BD}"/></clipPath>` + P.part(BD);
    let deco = '';
    if (k === 'clown') deco = [x1 - 60, mid - 10, T + 30].map((x, i) => `<path d="M${x} ${cy - 120} C ${x + 20 - i * 6} ${cy - 30}, ${x + 20 - i * 6} ${cy + 30}, ${x} ${cy + 120}" stroke="#1a1410" stroke-width="${i === 2 ? 20 : 26}" fill="none"/><path d="M${x} ${cy - 120} C ${x + 20 - i * 6} ${cy - 30}, ${x + 20 - i * 6} ${cy + 30}, ${x} ${cy + 120}" stroke="#fffaf0" stroke-width="${i === 2 ? 12 : 18}" fill="none"/>`).join('');
    if (k === 'tang') deco = `<path d="M${x1 - 60} ${cy - 40} C ${mid} ${cy - 70}, ${x0 + 90} ${cy - 40}, ${T} ${cy} C ${x0 + 110} ${cy - 10}, ${mid} ${cy - 30}, ${x1 - 70} ${cy - 10} C ${mid} ${cy + 10}, ${mid - 30} ${cy + 40}, ${mid - 50} ${cy + 40}" stroke="#141a2a" stroke-width="18" fill="none" stroke-linecap="round"/>`;
    if (k === 'lion') deco = Array.from({ length: 11 }, (_, i) => `<path d="M${T + i * 24} ${cy - 90} C ${T + i * 24 + 14} ${cy - 20}, ${T + i * 24 + 14} ${cy + 20}, ${T + i * 24} ${cy + 90}" stroke="#7a1e14" stroke-width="9" fill="none"/>`).join('');
    if (k === 'puffer') deco = `<ellipse cx="${mid}" cy="${cy - 6}" rx="16" ry="14" fill="#1a1410"/><ellipse cx="${mid}" cy="${cy - 6}" rx="22" ry="20" fill="none" stroke="#fff" stroke-width="4"/>` + Array.from({ length: 14 }, (_, i) => `<circle cx="${T + 30 + (i % 7) * 30}" cy="${cy - 50 + Math.floor(i / 7) * 90}" r="2.5" fill="${P.line}"/>`).join('');
    if (k === 'flounder' || k === 'angler') deco = Array.from({ length: 12 }, (_, i) => `<circle cx="${T + 30 + (i * 53) % 220}" cy="${cy - 20 + (i * 37) % 40}" r="${5 + i % 3 * 2}" fill="${P.dark}" opacity=".5"/>`).join('');
    if (k === 'tuna') deco = `<path d="M${x1} ${cy - 4} L${T} ${cy - 6}" stroke="#7ab0d8" stroke-width="5" opacity=".7"/>`;
    s += `<g clip-path="url(#${P.id}fb)">${deco}</g>`;
    if (k === 'flounder') s += `<path d="M${x1} ${cy} C ${x1 - 40} ${cy - H - 16}, ${x0 + 80} ${cy - H - 16}, ${T} ${cy - H * .3}" fill="none" stroke="${P.acc}" stroke-width="12" stroke-dasharray="3 4"/><path d="M${x1 - 10} ${cy + 6} C ${x1 - 40} ${cy + H + 14}, ${x0 + 80} ${cy + H + 14}, ${T} ${cy + H * .3}" fill="none" stroke="${P.acc}" stroke-width="10" stroke-dasharray="3 4"/>`;
    // 가슴지느러미
    if (k === 'flying') s += `<g class="wing">${fin(P, `M${x1 - 90} ${cy} C ${x1 - 140} ${cy - 120}, ${x0 + 60} ${cy - 130}, ${x0 + 30} ${cy - 110} C ${x0 + 90} ${cy - 70}, ${x1 - 140} ${cy - 20}, ${x1 - 90} ${cy + 8} Z`)}<path d="M${x1 - 90} ${cy} L${x0 + 40} ${cy - 112} M${x1 - 90} ${cy} L${x0 + 80} ${cy - 120} M${x1 - 90} ${cy} L${x0 + 130} ${cy - 118}" stroke="${P.line}" stroke-width="1.4" opacity=".4"/></g>`;
    else if (k === 'lion') s += `<g class="wing">${fin(P, `M${x1 - 70} ${cy + 10} C ${x1 - 110} ${cy + 80}, ${x1 - 180} ${cy + 110}, ${x1 - 220} ${cy + 100} C ${x1 - 170} ${cy + 60}, ${x1 - 120} ${cy + 30}, ${x1 - 70} ${cy + 10} Z`)}<path d="M${x1 - 70} ${cy + 10} L${x1 - 200} ${cy + 96} M${x1 - 70} ${cy + 10} L${x1 - 170} ${cy + 104} M${x1 - 70} ${cy + 10} L${x1 - 220} ${cy + 80}" stroke="#7a1e14" stroke-width="3"/></g>`;
    else if (k !== 'flounder') s += `<g class="wing">${fin(P, `M${x1 - 70} ${cy + 6} C ${x1 - 100} ${cy - 6}, ${x1 - 130} ${cy + 20}, ${x1 - 120} ${cy + 40} C ${x1 - 100} ${cy + 36}, ${x1 - 80} ${cy + 24}, ${x1 - 70} ${cy + 14} Z`)}</g>`;
    // 머리 부분
    let h = `<path d="M${x1 - 56} ${cy - H * .5} Q ${x1 - 44} ${cy} ${x1 - 56} ${cy + H * .5}" stroke="${P.line}" stroke-width="2" fill="none" opacity=".45"/>`;
    const ex = x1 - (k === 'angler' ? 70 : 34), ey = cy - H * (k === 'flounder' ? .75 : .25);
    h += eyeR(ex, ey, k === 'puffer' || k === 'clown' ? 9 : 7);
    if (k === 'flounder') h += eyeR(ex - 24, ey - 4, 6);
    if (k === 'sail') h += `<path d="M${x1 - 4} ${cy - 4} L${x1 + 90} ${cy - 8} L${x1 - 4} ${cy + 6} Z" fill="url(#${P.id}b)" stroke="${P.line}" stroke-width="2"/>`;
    if (k === 'angler') h += `<path d="M${x1 + 10} ${cy - 2} C ${x1 - 30} ${cy + 6}, ${x1 - 60} ${cy + 10}, ${x1 - 80} ${cy + 8}" stroke="${P.line}" stroke-width="4" fill="none"/>` + P.teeth(x1 - 70, x1, cy + 2, 8) + `<path d="M${ex} ${ey - 16} C ${ex + 20} ${ey - 80}, ${x1 + 40} ${ey - 80}, ${x1 + 50} ${ey - 30}" stroke="${P.line}" stroke-width="3" fill="none"/><circle class="glow" cx="${x1 + 50}" cy="${ey - 24}" r="10" fill="#fff3a0" stroke="${P.line}" stroke-width="2"/>`;
    else h += smile(P, `M${x1 - 14} ${cy + 4} Q ${x1 - 6} ${cy + 9} ${x1} ${cy + 2}`);
    s += `<g class="head">${h}</g>`;
    if (k === 'puffer') s += `<path d="M${x1 - 30} ${cy + H * .6} C ${mid} ${cy + H * .95}, ${T + 30} ${cy + H * .6}, ${T + 20} ${cy + H * .3}" fill="none" stroke="#fff" stroke-width="10" opacity=".5"/>`;
    const top = k === 'sail' ? cy - 176 : k === 'lion' ? cy - H - 76 : k === 'flying' ? cy - 136 : k === 'tuna' ? cy - H * 1.55 : cy - H - 36;
    const bot = k === 'lion' ? cy + 120 : k === 'tuna' ? cy + H * 1.55 : cy + H + 26;
    return { svg: s, vb: [x0 - 20, top, x1 - x0 + (k === 'sail' ? 116 : k === 'angler' ? 80 : 30), bot - top] };
  }

  /* ---------- 2. 상어 ---------- */
  function shark(P, b) {
    const k = b.kind;
    const big = k === 'whale';
    let s = '';
    const cy = 150;
    s += fin(P, 'M232 112 C 214 70, 200 40, 190 28 C 214 36, 250 70, 272 108 Z', 'body');
    s += fin(P, 'M112 128 C 106 116, 102 106, 100 98 C 110 104, 122 114, 128 124 Z', 'body');
    s += fin(P, 'M120 170 C 116 180, 112 188, 108 196 C 120 190, 128 182, 134 172 Z', 'limb');
    const tl = k === 'zebra' ? -80 : 0;
    s += `<g class="tail">${P.part(`M84 150 C 60 120, 40 90, ${10 + tl} 50 C ${36 + tl * .4} 110, ${40 + tl * .4} 140, ${60 + tl * .2} 160 C 50 176, 40 190, 30 200 C 56 192, 78 178, 92 162 Z`)}</g>`;
    const BD = k === 'whale' ? 'M400 150 C 400 118, 370 106, 330 104 C 260 100, 140 120, 84 146 C 140 170, 260 196, 330 194 C 370 192, 400 180, 400 150 Z'
      : k === 'zebra' ? 'M380 150 C 374 128, 340 118, 300 118 C 220 118, 140 132, 84 146 C 140 160, 220 180, 300 180 C 340 180, 374 172, 380 150 Z'
        : 'M392 152 C 376 124, 340 108, 300 106 C 220 104, 140 124, 84 146 C 140 168, 220 192, 300 190 C 340 188, 372 176, 392 152 Z';
    s += `<clipPath id="${P.id}sb"><path d="${BD}"/></clipPath>` + P.part(BD);
    let deco = `<path d="M100 160 C 200 180, 300 190, 400 162 L 400 220 L 80 220 Z" fill="#f4f1ea" opacity="${k === 'whale' || k === 'zebra' ? 0 : .95}"/>`;
    if (k === 'whale') { for (let i = 0; i < 40; i++) deco += `<circle cx="${100 + (i * 47) % 290}" cy="${112 + (i * 29) % 70}" r="${3 + i % 3}" fill="#f2f0e6"/>`; deco += `<path d="M150 120 V180 M200 112 V186 M250 108 V190" stroke="#f2f0e6" stroke-width="3" opacity=".7"/>`; }
    if (k === 'tiger') for (let i = 0; i < 10; i++) deco += `<path d="M${120 + i * 26} 110 l-8 30" stroke="${P.dark}" stroke-width="7" stroke-linecap="round" opacity=".6"/>`;
    if (k === 'zebra') for (let i = 0; i < 30; i++) deco += `<circle cx="${100 + (i * 41) % 270}" cy="${124 + (i * 23) % 50}" r="${3 + i % 2 * 2}" fill="${P.dark}"/>`;
    s += `<g clip-path="url(#${P.id}sb)">${deco}</g>`;
    if (k === 'zebra') s += `<path d="M110 140 L 370 136 M120 156 L370 160" stroke="${P.line}" stroke-width="2" opacity=".4"/>`;
    s += `<g class="wing">${fin(P, 'M300 176 C 290 200, 270 226, 246 240 C 264 212, 278 194, 284 176 Z', 'limb')}</g>`;
    let h = '';
    for (let i = 0; i < 5; i++) h += `M${300 + i * 9} 132 q 4 20 0 36 `;
    h = `<path d="${h}" stroke="${P.line}" stroke-width="2" fill="none" opacity=".45"/>`;
    if (k === 'hammer') h += P.part('M352 124 C 366 92, 380 76, 390 74 C 398 78, 398 86, 392 94 C 384 110, 380 136, 380 150 C 380 166, 384 190, 392 206 C 398 214, 398 222, 390 226 C 380 224, 366 208, 352 176 Z') + eyeR(390, 86, 4.5, false) + eyeR(390, 214, 4.5, false);
    else h += eyeR(k === 'whale' ? 370 : 352, k === 'whale' ? 136 : 134, 5, false);
    h += smile(P, k === 'whale' ? 'M396 158 L 340 162' : 'M378 162 Q 360 168 344 164', k === 'whale' ? 3 : 2.4);
    s += `<g class="head">${h}</g>`;
    return { svg: s, vb: [k === 'zebra' ? -80 : 0, 20, k === 'zebra' ? 490 : 410, 240] };
  }

  /* ---------- 3. 가오리 (위에서 비스듬히) ---------- */
  function ray(P, b) {
    const manta = b.kind === 'manta';
    let s = '';
    s += `<g class="tail"><path d="M200 210 C 196 260, 190 300, 180 ${manta ? 320 : 360}" stroke="${P.line}" stroke-width="${manta ? 5 : 6}" fill="none" stroke-linecap="round"/>${manta ? '' : `<path d="M196 260 l 10 14 l -14 -4 Z" fill="${P.belly}" stroke="${P.line}" stroke-width="1.5"/>`}</g>`;
    const W = manta ? 'M200 70 C 150 70, 120 100, 10 140 C 80 150, 150 180, 200 214 C 250 180, 320 150, 390 140 C 280 100, 250 70, 200 70 Z' : 'M200 70 C 130 70, 70 110, 70 150 C 70 194, 140 214, 200 216 C 260 214, 330 194, 330 150 C 330 110, 270 70, 200 70 Z';
    s += `<g class="wing">${P.part(W)}</g>`;
    if (manta) s += `<path d="M160 100 C 180 120, 220 120, 240 100 L 240 130 C 220 150, 180 150, 160 130 Z" fill="#f2efe6" opacity=".85"/><path d="M178 72 C 172 54, 176 44, 184 42 C 186 52, 188 62, 192 72 Z M222 72 C 228 54, 224 44, 216 42 C 214 52, 212 62, 208 72 Z" fill="url(#${P.id}b)" stroke="${P.line}" stroke-width="2"/>`;
    s += `<g class="head">${eyeR(176, manta ? 82 : 108, 4.5)}${eyeR(224, manta ? 82 : 108, 4.5)}</g>`;
    return { svg: s, vb: [0, 34, 400, manta ? 292 : 330] };
  }

  /* ---------- 4. 고래와 돌고래 ---------- */
  function whale(P, b) {
    const k = b.kind;
    let s = '';
    const cy = 150;
    s += `<g class="tail">${P.part('M80 148 C 60 144, 40 136, 4 128 C 12 140, 22 146, 30 150 C 22 154, 12 160, 4 172 C 40 164, 60 156, 80 154 Z')}</g>`;
    const BD = {
      blue: 'M410 158 C 410 140, 390 126, 340 122 C 260 118, 150 130, 74 148 C 150 168, 260 186, 340 184 C 392 182, 410 172, 410 158 Z',
      humpback: 'M400 156 C 400 130, 380 116, 330 116 C 260 116, 150 128, 74 148 C 150 170, 250 196, 320 194 C 380 192, 400 180, 400 156 Z',
      sperm: 'M410 120 C 410 100, 390 96, 330 98 C 260 100, 150 126, 74 148 C 150 170, 250 196, 320 196 C 380 196, 410 186, 410 150 Z',
      orca: 'M392 154 C 390 130, 360 118, 320 118 C 250 118, 150 132, 74 148 C 150 166, 250 186, 320 186 C 364 186, 392 174, 392 154 Z',
      dolphin: 'M360 150 C 356 134, 330 124, 300 124 C 240 124, 160 136, 74 148 C 160 164, 240 178, 300 176 C 326 176, 340 170, 350 160 L 392 160 C 396 156, 392 150, 384 150 Z',
      porpoise: 'M370 152 C 368 130, 340 120, 300 120 C 240 120, 160 134, 74 148 C 160 164, 240 182, 300 182 C 344 182, 370 172, 370 152 Z',
    }[k];
    if (k !== 'porpoise') s += fin(P, { blue: 'M150 136 C 140 124, 136 118, 130 116 C 142 118, 156 124, 166 134 Z', humpback: 'M160 132 C 150 120, 150 112, 146 108 C 160 114, 170 122, 176 130 Z', sperm: 'M170 128 C 164 120, 160 116, 156 114 C 168 116, 178 120, 186 126 Z', orca: 'M230 122 C 220 80, 206 40, 196 20 C 224 40, 250 90, 260 120 Z', dolphin: 'M220 128 C 214 104, 200 88, 186 80 C 214 88, 238 106, 246 126 Z' }[k], 'body');
    s += `<clipPath id="${P.id}wb"><path d="${BD}"/></clipPath>` + P.part(BD);
    let deco = '';
    if (k === 'orca') deco = `<path d="M90 160 C 180 170, 300 190, 400 166 L 400 230 L 80 230 Z" fill="#f6f4ee"/><ellipse cx="340" cy="138" rx="24" ry="9" fill="#f6f4ee" transform="rotate(-6 340 138)"/><path d="M190 140 C 210 128, 240 128, 256 136 C 236 142, 210 144, 190 140 Z" fill="#9aa0a8"/>`;
    if (k === 'blue' || k === 'humpback') { deco = `<path d="M${k === 'blue' ? 300 : 290} 172 C 330 186, 380 180, 410 166" stroke="${P.line}" stroke-width="2" fill="none" opacity=".4"/>`; for (let i = 0; i < 6; i++) deco += `<path d="M${296 + i * 18} ${168 + (i % 2) * 2} l 8 18" stroke="${P.line}" stroke-width="1.6" opacity=".35"/>`; }
    if (k === 'blue') for (let i = 0; i < 24; i++) deco += `<circle cx="${100 + (i * 41) % 280}" cy="${130 + (i * 17) % 40}" r="${3 + i % 3}" fill="#c8d8e4" opacity=".5"/>`;
    if (k === 'humpback') for (let i = 0; i < 6; i++) deco += `<circle cx="${344 + (i % 3) * 18}" cy="${128 + Math.floor(i / 3) * 14}" r="4" fill="${P.dark}" opacity=".6"/>`;
    if (k === 'sperm') deco = `<path d="M300 150 C 320 170, 360 180, 410 176" stroke="${P.line}" stroke-width="2" fill="none" opacity=".35"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${120 + i * 26} ${130 + (i % 3) * 8} q 6 4 12 0" stroke="${P.line}" stroke-width="1.4" fill="none" opacity=".35"/>`).join('');
    s += `<g clip-path="url(#${P.id}wb)">${deco}</g>`;
    const fl = k === 'humpback' ? 'M300 176 C 280 210, 250 250, 200 270 C 214 262, 240 230, 262 200 C 268 190, 276 180, 280 172 Z' : 'M310 174 C 300 190, 286 204, 268 214 C 280 200, 288 188, 292 172 Z';
    s += `<g class="wing">${fin(P, fl, k === 'humpback' ? 'acc' : 'limb')}${k === 'humpback' ? Array.from({ length: 5 }, (_, i) => `<circle cx="${296 - i * 20}" cy="${184 + i * 18}" r="4" fill="#f6f4ee" stroke="${P.line}" stroke-width="1.4"/>`).join('') : ''}</g>`;
    const E = { blue: [360, 150], humpback: [350, 156], sperm: [310, 150], orca: [342, 146], dolphin: [312, 146], porpoise: [330, 146] }[k];
    let h = eyeR(E[0], E[1], 4.5, false);
    h += smile(P, { blue: 'M410 160 C 380 164, 350 162, 330 158', humpback: 'M400 162 C 372 166, 346 166, 330 160', sperm: 'M330 186 C 360 186, 384 184, 396 180', orca: 'M392 158 C 376 164, 360 164, 350 160', dolphin: 'M392 158 C 376 162, 360 162, 348 158', porpoise: 'M368 160 C 358 164, 348 164, 340 160' }[k]);
    h += `<path class="spout" d="M${E[0] - 30} ${k === 'sperm' ? 100 : 122} l 0 -4" stroke="${P.line}" stroke-width="3"/>`;
    s += `<g class="head">${h}</g>`;
    return { svg: s, vb: [0, k === 'orca' ? 10 : k === 'dolphin' ? 70 : 80, 420, k === 'humpback' ? 210 : k === 'orca' ? 190 : 130] };
  }

  /* ---------- 5. 물범, 바다사자, 해달 ---------- */
  function pinni(P, b) {
    const k = b.kind;
    let s = '';
    if (k === 'otter') {
      s += `<g class="tail">${P.part('M70 168 C 40 166, 20 160, 6 150 C 24 176, 50 186, 76 182 Z')}</g>`;
      s += P.part('M70 170 C 70 130, 160 120, 260 130 C 300 134, 310 160, 296 176 C 260 196, 120 200, 70 170 Z');
      s += P.fuzz([[80, 144], [140, 128], [200, 126], [260, 130]], 7);
      s += P.part('M100 140 C 90 120, 96 110, 110 110 C 118 116, 118 128, 114 140 Z', 'limb') + P.part('M126 136 C 120 116, 126 106, 140 108 C 146 114, 144 126, 140 136 Z', 'limb');
      s += `<g class="arm"><ellipse cx="220" cy="118" rx="24" ry="14" fill="#e8d8c0" stroke="${P.line}" stroke-width="2.4"/><path d="M204 116 Q 220 106 236 116" stroke="${P.line}" stroke-width="1.5" fill="none"/>${P.part('M200 130 C 200 116, 214 108, 222 116 C 224 124, 216 132, 206 136 Z', 'limb')}${P.part('M240 130 C 244 116, 232 106, 222 112 C 220 122, 226 132, 236 136 Z', 'limb')}</g>`;
      s += `<g class="head">${P.part('M276 136 C 270 104, 300 86, 326 96 C 350 106, 352 140, 334 156 C 316 170, 284 164, 276 136 Z')}<path d="M300 132 C 310 138, 324 138, 334 130 C 340 140, 334 154, 316 156 C 300 154, 294 142, 300 132 Z" fill="#efe2cc"/><ellipse cx="324" cy="132" rx="6" ry="4" fill="#1a1410"/>${eyeR(306, 116, 4.5, false)}${eyeR(330, 112, 4.5, false)}<path d="M324 140 l 26 -4 M324 142 l 26 4 M318 142 l -20 4" stroke="${P.line}" stroke-width="1.4"/></g>`;
      return { svg: s, vb: [0, 80, 360, 130] };
    }
    const sl = k === 'sealion';
    s += `<g class="tail">${P.part('M80 170 C 60 160, 40 150, 14 150 C 24 168, 24 184, 16 200 C 40 196, 62 186, 82 180 Z', 'limb')}</g>`;
    const BD = sl ? 'M80 176 C 90 140, 170 120, 250 124 C 280 110, 300 80, 320 72 L 344 96 C 330 120, 320 150, 300 176 C 260 206, 120 208, 80 176 Z' : 'M76 176 C 80 136, 170 116, 260 122 C 310 126, 340 150, 340 172 C 334 196, 270 206, 180 204 C 120 202, 80 194, 76 176 Z';
    s += `<clipPath id="${P.id}pb"><path d="${BD}"/></clipPath>` + P.part(BD);
    if (b.spots) s += `<g clip-path="url(#${P.id}pb)">${Array.from({ length: 36 }, (_, i) => `<ellipse cx="${90 + (i * 37) % 260}" cy="${128 + (i * 23) % 70}" rx="${4 + i % 3}" ry="3" fill="${P.dark}" opacity=".7"/>`).join('')}</g>`;
    s += `<g class="wing">${P.part(sl ? 'M270 170 C 290 196, 300 220, 300 236 C 280 226, 260 206, 250 180 Z' : 'M262 180 C 272 196, 278 206, 278 216 C 266 212, 254 200, 248 188 Z', 'limb')}</g>`;
    let h = sl ? P.part('M312 80 C 316 60, 350 54, 366 68 C 380 80, 386 92, 380 100 C 370 106, 350 104, 340 104 C 324 102, 310 94, 312 80 Z') + `<path d="M330 66 l -4 -8" stroke="${P.line}" stroke-width="3"/>` + eyeR(344, 74, 5, false) + `<circle cx="378" cy="90" r="3.5" fill="#1a1410"/><path d="M370 96 l 20 -2 M370 98 l 20 4" stroke="${P.line}" stroke-width="1.4"/>`
      : P.part('M300 130 C 308 106, 350 100, 370 118 C 384 130, 386 148, 376 158 C 360 170, 320 168, 304 156 C 296 150, 294 140, 300 130 Z') + eyeR(342, 128, 6, false) + eyeR(362, 126, 5, false) + `<ellipse cx="378" cy="142" rx="5" ry="4" fill="#1a1410"/><path d="M370 148 l 22 -4 M370 150 l 22 4 M366 150 l 18 10" stroke="${P.line}" stroke-width="1.4"/>`;
    s += `<g class="head">${h}</g>`;
    return { svg: s, vb: [0, sl ? 50 : 90, 400, sl ? 200 : 130] };
  }

  /* ---------- 6. 문어, 오징어, 갑오징어, 앵무조개 ---------- */
  function ceph(P, b) {
    const k = b.kind;
    let s = '';
    if (k === 'octopus' || k === 'blueringed') {
      let arms = '';
      for (let i = 0; i < 8; i++) {
        const a = -30 + i * 30, r = 150, x0 = 200 + (i - 3.5) * 14;
        const ex = 200 + Math.sin(a * Math.PI / 180) * r, ey = 170 + Math.cos(a * Math.PI / 180) * r * .7;
        const d = `M${x0 - 10} 150 C ${x0 - 20} 210, ${ex - 30} ${ey - 20}, ${ex} ${ey} C ${ex + 16} ${ey + 4}, ${ex + 14} ${ey - 16}, ${ex + 2} ${ey - 14} C ${ex - 14} ${ey - 30}, ${x0 + 10} 210, ${x0 + 10} 150 Z`;
        arms += P.part(d, i % 2 ? 'body' : 'far');
      }
      s += `<g class="tail">${arms}</g>`;
      s += P.part('M140 150 C 120 60, 180 10, 230 30 C 280 50, 280 120, 262 156 C 240 170, 160 170, 140 150 Z');
      if (k === 'blueringed') s += Array.from({ length: 14 }, (_, i) => `<circle cx="${150 + (i * 37) % 110}" cy="${50 + (i * 29) % 110}" r="7" fill="none" stroke="#2a6ad8" stroke-width="4"/>`).join('');
      else s += Array.from({ length: 10 }, (_, i) => `<circle cx="${160 + (i * 31) % 90}" cy="${50 + (i * 23) % 80}" r="4" fill="${P.dark}" opacity=".4"/>`).join('');
      s += `<g class="head">${eyeR(176, 130, 7)}${eyeR(236, 130, 7)}${smile(P, 'M196 152 Q 206 158 216 152')}</g>`;
      return { svg: s, vb: [40, 6, 330, 300] };
    }
    if (k === 'nautilus') {
      s += `<g class="tail">${Array.from({ length: 10 }, (_, i) => `<path d="M240 ${130 + i * 6} C 280 ${120 + i * 10}, 300 ${110 + i * 14}, 330 ${100 + i * 18}" stroke="${mix(P.base, '#fff', .3)}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
      s += P.part('M200 40 C 280 40, 300 120, 270 190 C 240 250, 140 250, 110 190 C 80 130, 120 40, 200 40 Z', 'bone');
      s += `<g>${Array.from({ length: 7 }, (_, i) => `<path d="M${130 + i * 20} ${60 + i * 4} C ${120 + i * 22} ${120}, ${140 + i * 18} 180, ${150 + i * 16} 230" stroke="#a8541e" stroke-width="10" fill="none" opacity=".8"/>`).join('')}</g>`;
      s += `<circle cx="200" cy="150" r="28" fill="#f2e6d2" stroke="${P.line}" stroke-width="2.4"/><path d="M200 150 m -14 0 a 14 14 0 1 0 28 0 a 10 10 0 1 0 -20 0" fill="none" stroke="${P.line}" stroke-width="2"/>`;
      s += `<g class="head">${P.part('M230 120 C 260 106, 284 116, 290 140 C 286 160, 260 170, 240 166 Z')}${eyeR(258, 140, 6)}</g>`;
      return { svg: s, vb: [90, 30, 260, 230] };
    }
    if (k === 'dragon') {
      s += P.part('M80 150 C 100 130, 240 130, 300 140 C 320 146, 320 156, 300 160 C 240 168, 100 170, 80 150 Z');
      const tufts = [[130, 0], [180, 0], [230, 0]];
      tufts.forEach(([x]) => { [-1, 1].forEach(sd => { for (let j = 0; j < 5; j++) s += `<path d="M${x} ${150 + sd * 10} Q ${x + (j - 2) * 14} ${150 + sd * 50} ${x + (j - 2) * 22} ${150 + sd * 70}" stroke="${j % 2 ? '#2a6ad8' : '#9ecbff'}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }); });
      s += `<path d="M100 150 H290" stroke="#1d4f8a" stroke-width="5" opacity=".7"/>`;
      s += `<g class="head">${eyeR(296, 146, 3, false)}<path d="M308 146 l 14 -10 M308 154 l 14 10" stroke="#1d4f8a" stroke-width="3"/></g>`;
      return { svg: s, vb: [50, 66, 290, 168] };
    }
    const cuttle = k === 'cuttle';
    const big = k === 'giant';
    // 오징어류: 머리가 오른쪽, 다리가 오른쪽으로
    let arms = '';
    for (let i = 0; i < 8; i++) arms += `<path d="M300 ${142 + i * 3} C ${330 + i * 2} ${130 + i * 6}, ${350} ${120 + i * 9}, ${cuttle ? 350 : 380} ${110 + i * 11}" stroke="${P.line}" stroke-width="${cuttle ? 9 : 8}" fill="none" stroke-linecap="round"/><path d="M300 ${142 + i * 3} C ${330 + i * 2} ${130 + i * 6}, ${350} ${120 + i * 9}, ${cuttle ? 350 : 380} ${110 + i * 11}" stroke="${P.base}" stroke-width="${cuttle ? 6 : 5}" fill="none" stroke-linecap="round"/>`;
    if (!cuttle) arms += `<path d="M300 150 C 360 150, 420 140, 470 120 M300 154 C 360 160, 420 180, 470 200" stroke="${P.line}" stroke-width="5" fill="none"/><ellipse cx="474" cy="118" rx="12" ry="7" fill="${P.base}" stroke="${P.line}" stroke-width="2"/><ellipse cx="474" cy="202" rx="12" ry="7" fill="${P.base}" stroke="${P.line}" stroke-width="2"/>`;
    s += `<g class="tail">${arms}</g>`;
    if (cuttle) s += P.part('M80 150 C 80 100, 160 86, 240 90 C 290 94, 310 120, 310 150 C 310 180, 290 206, 240 210 C 160 214, 80 200, 80 150 Z', 'acc');
    const BD = cuttle ? 'M96 150 C 96 112, 160 100, 236 104 C 280 108, 298 128, 298 150 C 298 172, 280 192, 236 196 C 160 200, 96 188, 96 150 Z' : 'M20 150 C 40 128, 120 118, 240 126 C 280 130, 300 140, 304 150 C 300 160, 280 170, 240 174 C 120 182, 40 172, 20 150 Z';
    s += `<clipPath id="${P.id}cb"><path d="${BD}"/></clipPath>` + P.part(BD);
    if (cuttle) s += `<g clip-path="url(#${P.id}cb)">${Array.from({ length: 12 }, (_, i) => `<path d="M${110 + i * 16} 104 C ${116 + i * 16} 130, ${108 + i * 16} 150, ${114 + i * 16} 170" stroke="${P.dark}" stroke-width="6" fill="none" opacity=".45"/>`).join('')}</g>`;
    else s += P.part('M20 150 C 0 120, 10 100, 40 110 C 60 120, 70 140, 70 150 C 70 160, 60 180, 40 190 C 10 200, 0 180, 20 150 Z', 'acc');
    s += `<g class="head">${eyeR(big ? 268 : 262, 146, big ? 13 : 8)}</g>`;
    return { svg: s, vb: [cuttle ? 70 : -4, cuttle ? 70 : 90, cuttle ? 300 : 494, cuttle ? 160 : 130] };
  }

  /* ---------- 7. 게, 가재, 새우 ---------- */
  function crust(P, b) {
    const k = b.kind;
    let s = '';
    if (k === 'lobster' || k === 'krill' || k === 'mantis') {
      const kr = k === 'krill';
      s += antennaPath(P, kr ? 'M330 136 C 380 100, 420 90, 460 100' : 'M330 130 C 400 60, 450 50, 480 70', kr ? 2 : 3) + antennaPath(P, kr ? 'M330 140 C 380 130, 420 140, 450 150' : 'M330 134 C 400 100, 450 110, 480 130', kr ? 2 : 3);
      // 다리
      let L = ''; for (let i = 0; i < 4; i++) L += `<path d="M${230 + i * 22} 168 l ${-6 + i * 2} 34 l 8 10" stroke="${P.line}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      s += L;
      // 꼬리
      let seg = '';
      for (let i = 0; i < 6; i++) { const x = 60 + i * 26; seg += P.part(`M${x} ${142 + i} C ${x + 6} ${126 + i}, ${x + 26} ${124 + i}, ${x + 32} ${136 + i} L ${x + 32} ${172 - i} C ${x + 26} ${180 - i}, ${x + 6} ${180 - i}, ${x} ${170 - i} Z`, k === 'mantis' && i % 2 ? 'acc' : 'body'); }
      s += `<g class="tail">${P.part('M64 150 C 40 128, 20 124, 6 132 C 16 146, 16 160, 6 172 C 20 180, 40 176, 64 160 Z', 'acc')}${seg}</g>`;
      s += P.part('M214 132 C 240 118, 300 118, 336 132 C 344 142, 344 152, 336 160 C 300 174, 240 174, 214 164 Z');
      s += `<g class="head">${eyeR(326, 128, kr ? 8 : 5, false)}<path d="M326 128 l 4 -14" stroke="${P.line}" stroke-width="3"/></g>`;
      if (k === 'lobster') s += `<g class="arm">${P.part('M300 160 C 320 176, 340 196, 360 200 C 390 196, 420 196, 430 210 C 420 226, 390 230, 366 222 C 340 214, 314 196, 296 172 Z')}<path d="M400 208 L 432 206" stroke="${P.line}" stroke-width="3"/>${P.part('M290 168 C 300 200, 320 230, 350 244 C 380 250, 400 256, 404 270 C 384 280, 350 276, 330 262 C 306 244, 290 210, 282 178 Z', 'far')}</g>`;
      if (k === 'mantis') s += `<g class="arm">${P.part('M320 162 C 340 176, 352 188, 350 204 C 342 210, 330 204, 324 196 C 318 186, 312 174, 310 166 Z', 'acc')}</g>`;
      return { svg: s, vb: [0, k === 'lobster' ? 40 : 70, 490, k === 'lobster' ? 250 : 170] };
    }
    if (k === 'hermit') {
      s += P.part('M90 190 C 60 140, 100 60, 190 60 C 260 64, 280 140, 240 200 C 210 240, 120 240, 90 190 Z', 'bone');
      s += `<path d="M190 120 m -50 0 a 50 50 0 1 0 100 0 a 36 36 0 1 0 -72 0 a 22 22 0 1 0 44 0" fill="none" stroke="#a8742e" stroke-width="6"/>`;
      s += `<g class="arm">${P.part('M236 170 C 270 160, 300 170, 310 190 C 300 206, 270 210, 240 200 Z')}${P.part('M232 196 C 262 204, 290 220, 296 240 C 270 246, 244 236, 228 214 Z', 'far')}</g>`;
      s += legsPath(P, [[246, 210, 290, 252], [256, 206, 316, 240]]);
      s += `<g class="head">${eyeR(260, 150, 5, false)}<path d="M256 156 l -2 -18 M268 156 l 4 -18" stroke="${P.line}" stroke-width="3"/>${eyeR(272, 140, 5, false)}</g>`;
      return { svg: s, vb: [50, 50, 290, 220] };
    }
    // 게 (앞에서 본 모습)
    const longLeg = k === 'spider' ? 2.1 : k === 'snow' ? 1.5 : 1;
    let L = '';
    for (let i = 0; i < 4; i++) {
      const y = 160 + i * 10, kx = 120 - i * 6, fx = 60 - i * 20;
      L += legsPath(P, [[160, y, 200 - (200 - kx) * longLeg, y - 30 * longLeg + i * 14, 200 - (200 - fx) * longLeg, 230 + i * 16]], k === 'spider' ? 5 : 7);
    }
    const mir = `<g transform="translate(400,0) scale(-1,1)">${L}</g>`;
    s += L + mir;
    if (k === 'blue') s += `<g>${P.part('M50 240 C 40 250, 44 262, 60 262 C 74 258, 76 246, 66 238 Z', 'acc')}</g><g transform="translate(400,0) scale(-1,1)">${P.part('M50 240 C 40 250, 44 262, 60 262 C 74 258, 76 246, 66 238 Z', 'acc')}</g>`;
    const CB = k === 'blue' ? 'M60 150 C 100 120, 300 120, 340 150 L 300 166 C 280 196, 120 196, 100 166 Z' : k === 'spider' ? 'M170 170 C 160 130, 240 130, 230 170 C 226 196, 174 196, 170 170 Z' : 'M120 170 C 110 120, 290 120, 280 170 C 276 206, 124 206, 120 170 Z';
    s += P.part(CB);
    s += `<g class="head">${eyeR(184, k === 'spider' ? 140 : 134, 5, false)}${eyeR(216, k === 'spider' ? 140 : 134, 5, false)}<path d="M184 140 l 0 -10 M216 140 l 0 -10" stroke="${P.line}" stroke-width="3"/>${smile(P, 'M192 160 Q 200 166 208 160')}</g>`;
    const claw = `${P.part(`M${k === 'spider' ? 180 : 140} 170 C 120 160, 100 140, 96 120 L 86 112 C 70 100, 74 84, 90 84 C 104 84, 112 96, 108 108 L 112 116 C 120 130, 140 146, 156 156 Z`, 'acc')}<path d="M90 84 C 96 96, 100 104, 104 110" stroke="${P.line}" stroke-width="2"/>`;
    s += `<g class="arm">${claw}</g><g transform="translate(400,0) scale(-1,1)"><g class="arm">${claw}</g></g>`;
    return { svg: s, vb: [k === 'spider' ? -180 : k === 'snow' ? -40 : 20, 70, k === 'spider' ? 760 : k === 'snow' ? 480 : 360, k === 'spider' ? 300 : 220] };
  }
  const antennaPath = (P, d, w = 3) => `<path d="${d}" fill="none" stroke="${P.line}" stroke-width="${w}" stroke-linecap="round"/>`;
  const legsPath = (P, list, w = 7) => list.map(([x0, y0, kx, ky, fx, fy]) => { const d = fx === undefined ? `M${x0} ${y0} L${kx} ${ky}` : `M${x0} ${y0} L${kx} ${ky} L${fx} ${fy}`; return `<path d="${d}" fill="none" stroke="${P.line}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mix(P.base, P.dark, .3)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('');

  /* ---------- 8. 해파리, 말미잘, 산호 ---------- */
  function jelly(P, b) {
    const k = b.kind;
    let s = '';
    if (k === 'moon') {
      s += `<g class="tail">${Array.from({ length: 4 }, (_, i) => `<path d="M${170 + i * 20} 160 C ${160 + i * 26} 220, ${190 + i * 14} 260, ${170 + i * 22} 300" stroke="${P.acc}" stroke-width="10" fill="none" opacity=".6" stroke-linecap="round"/>`).join('')}</g>`;
      s += `<path d="M80 160 C 80 60, 320 60, 320 160 C 300 170, 100 170, 80 160 Z" fill="${P.base}" fill-opacity=".55" stroke="${P.line}" stroke-width="2.4"/>`;
      s += [[160, 120], [200, 108], [240, 120], [200, 140]].map(([x, y]) => `<path d="M${x - 14} ${y + 6} C ${x - 14} ${y - 12}, ${x + 14} ${y - 12}, ${x + 14} ${y + 6}" fill="none" stroke="#e98fb0" stroke-width="5"/>`).join('');
      s += `<path d="M90 162 ${Array.from({ length: 22 }, (_, i) => `M${90 + i * 10.5} 162 q 3 20 -2 36`).join(' ')}" stroke="${P.line}" stroke-width="1.2" opacity=".5" fill="none"/>`;
      s += `<ellipse cx="160" cy="96" rx="30" ry="10" fill="#fff" opacity=".4"/>`;
      return { svg: s, vb: [60, 60, 280, 250], float: 1 };
    }
    if (k === 'manowar') {
      s += `<g class="tail">${Array.from({ length: 6 }, (_, i) => `<path d="M${150 + i * 16} 170 C ${140 + i * 20} 230, ${170 + i * 14} 280, ${150 + i * 18} 340" stroke="#4a6ad8" stroke-width="${4 - i % 2}" fill="none" opacity=".8"/>`).join('')}</g>`;
      s += `<path d="M90 160 C 70 120, 120 90, 200 96 C 290 100, 330 130, 310 162 C 280 176, 120 178, 90 160 Z" fill="#9ecbff" fill-opacity=".75" stroke="#3a5ab8" stroke-width="2.4"/><path d="M120 110 C 150 60, 250 60, 290 112" fill="#e8a0d0" fill-opacity=".7" stroke="#b8509a" stroke-width="2.4"/><ellipse cx="170" cy="120" rx="30" ry="9" fill="#fff" opacity=".5"/>`;
      return { svg: s, vb: [60, 50, 290, 300], float: 1 };
    }
    if (k === 'anemone') {
      s += P.part('M140 260 C 136 220, 150 190, 156 170 L 244 170 C 250 190, 264 220, 260 260 Z');
      let t = ''; for (let i = 0; i < 22; i++) { const x = 140 + i * 6, a = (i - 11) * 7; t += `<path d="M${x + 20} 172 Q ${x + 20 + a * .6} 120 ${x + 20 + a * 1.4} ${70 + Math.abs(i - 11) * 4}" stroke="${P.line}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${x + 20} 172 Q ${x + 20 + a * .6} 120 ${x + 20 + a * 1.4} ${70 + Math.abs(i - 11) * 4}" stroke="${i % 2 ? P.acc : mix(P.acc, '#fff', .3)}" stroke-width="8" fill="none" stroke-linecap="round"/>`; }
      s += `<g class="tail">${t}</g>`;
      return { svg: s, vb: [40, 40, 320, 226], bottom: 1 };
    }
    // 사슴뿔산호
    const br = (x, y, a, l, d) => { if (d > 4) return ''; const ex = x + Math.sin(a) * l, ey = y - Math.cos(a) * l; return `<path d="M${x} ${y} L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${P.line}" stroke-width="${18 - d * 3 + 3}" stroke-linecap="round"/><path d="M${x} ${y} L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${P.base}" stroke-width="${18 - d * 3}" stroke-linecap="round"/>` + br(ex, ey, a - .45, l * .78, d + 1) + br(ex, ey, a + .4, l * .74, d + 1); };
    s += `<g class="tail">${br(200, 260, 0, 70, 0)}${br(150, 260, -.5, 50, 1)}${br(250, 260, .5, 50, 1)}</g>`;
    return { svg: s, vb: [40, 20, 320, 250], bottom: 1 };
  }

  /* ---------- 9. 불가사리, 성게, 해삼 ---------- */
  function echino(P, b) {
    const k = b.kind;
    let s = '';
    if (k === 'star') {
      let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 40 : 120; d += `${i ? 'L' : 'M'}${(200 + Math.cos(a) * r).toFixed(1)} ${(150 + Math.sin(a) * r * .75).toFixed(1)} `; }
      s += `<g class="tail">${P.part(d + 'Z')}${Array.from({ length: 30 }, (_, i) => { const a = -Math.PI / 2 + (i % 5) * 2 * Math.PI / 5, r = 20 + Math.floor(i / 5) * 16; return `<circle cx="${(200 + Math.cos(a) * r).toFixed(1)}" cy="${(150 + Math.sin(a) * r * .75).toFixed(1)}" r="4" fill="${P.acc}"/>`; }).join('')}</g>`;
      s += `<g class="head">${eyeR(188, 140, 5)}${eyeR(212, 140, 5)}${smile(P, 'M192 160 Q 200 166 208 160')}</g>`;
      return { svg: s, vb: [70, 50, 260, 200], bottom: 1 };
    }
    if (k === 'urchin') {
      let sp = ''; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, x = 200 + Math.cos(a) * 60, y = 160 + Math.sin(a) * 48; sp += `M${x.toFixed(1)} ${y.toFixed(1)} L${(200 + Math.cos(a) * 130).toFixed(1)} ${(160 + Math.sin(a) * 104 - 10).toFixed(1)} `; }
      s += `<g class="tail"><path d="${sp}" stroke="${P.line}" stroke-width="5" stroke-linecap="round"/><path d="${sp}" stroke="${P.base}" stroke-width="2.5" stroke-linecap="round"/></g>`;
      s += P.part('M136 160 C 136 104, 264 104, 264 160 C 264 206, 136 206, 136 160 Z');
      s += `<g class="head">${eyeR(184, 152, 5)}${eyeR(216, 152, 5)}</g>`;
      return { svg: s, vb: [60, 40, 280, 236], bottom: 1 };
    }
    s += P.part('M60 170 C 60 130, 120 120, 200 122 C 280 124, 340 132, 344 160 C 346 186, 280 200, 200 200 C 120 200, 60 196, 60 170 Z');
    s += `<g class="tail">${Array.from({ length: 16 }, (_, i) => `<path d="M${80 + i * 16} ${130 + (i % 2) * 4} l 6 -22 l 6 22 Z" fill="url(#${P.id}a)" stroke="${P.line}" stroke-width="1.6"/>`).join('')}</g>`;
    s += `<g class="head">${eyeR(316, 152, 5)}<path d="M344 162 ${[0, 1, 2, 3].map(i => `M344 ${160 + i * 4} l 14 ${-8 + i * 5}`).join(' ')}" stroke="${P.line}" stroke-width="2.4"/></g>`;
    return { svg: s, vb: [40, 90, 330, 130], bottom: 1 };
  }

  /* ---------- 10. 바다거북, 펭귄, 바다이구아나 ---------- */
  function reptile(P, b) {
    const k = b.kind;
    let s = '';
    if (k === 'penguin') {
      s += P.part('M150 260 C 130 180, 140 100, 196 70 C 250 90, 262 180, 246 260 Z');
      s += `<path d="M176 250 C 160 190, 168 120, 200 100 C 232 120, 240 190, 224 250 Z" fill="#f6f4ee"/><path d="M200 100 C 214 110, 226 128, 230 150 C 224 120, 214 104, 200 96 Z" fill="#f2b84a" opacity=".9"/>`;
      s += `<g class="arm">${P.part('M150 140 C 130 170, 126 200, 132 226 C 146 210, 154 180, 160 150 Z')}</g>`;
      s += `<g class="head">${P.part('M170 70 C 172 40, 222 36, 230 66 C 232 84, 214 94, 196 92 C 180 90, 170 84, 170 70 Z')}<path d="M216 78 C 222 64, 232 58, 240 60 L 260 70 L 234 80 Z" fill="#2a2a2a" stroke="${P.line}" stroke-width="1.6"/><path d="M232 74 L 256 70" stroke="#e8792a" stroke-width="3"/><path d="M212 84 C 224 92, 230 100, 228 118 C 220 104, 210 96, 200 94 Z" fill="#f2b84a"/>${eyeR(212, 62, 3.5, false)}</g>`;
      s += `<path d="M168 260 l 22 0 M210 260 l 22 0" stroke="#3a3a3a" stroke-width="8" stroke-linecap="round"/>`;
      return { svg: s, vb: [100, 30, 200, 240], stand: 1 };
    }
    if (k === 'iguana') {
      s += `<g class="tail">${P.part('M120 196 C 80 196, 40 210, 4 236 C 50 226, 90 218, 126 214 Z')}</g>`;
      s += legsPath(P, [[150, 210, 130, 240, 114, 250], [250, 210, 268, 238, 284, 250]], 9);
      s += P.part('M110 206 C 120 170, 200 160, 270 170 C 300 176, 310 196, 296 212 C 260 228, 150 230, 110 206 Z');
      let c = ''; for (let i = 0; i < 18; i++) c += `M${120 + i * 11} ${172 - Math.sin(i / 18 * Math.PI) * 8} l 4 -14 l 4 14 `;
      s += `<path d="${c}" fill="${P.belly}" stroke="${P.line}" stroke-width="1.5"/>`;
      s += `<g class="head">${P.part('M276 176 C 286 150, 330 146, 346 166 C 354 178, 350 194, 336 198 L 296 200 C 280 198, 272 190, 276 176 Z')}${Array.from({ length: 6 }, (_, i) => `<circle cx="${296 + i * 8}" cy="${158 - (i % 2) * 3}" r="4" fill="${P.belly}" stroke="${P.line}" stroke-width="1.2"/>`).join('')}${eyeR(322, 172, 4, false)}${smile(P, 'M318 190 Q 332 194 346 186')}</g>`;
      return { svg: s, vb: [0, 130, 360, 128], stand: 1 };
    }
    // 바다거북
    s += `<g class="wing">${P.part('M250 150 C 280 120, 330 90, 380 86 C 360 110, 320 140, 270 164 Z', 'limb')}</g>`;
    s += P.part('M110 170 C 100 150, 80 146, 60 150 C 74 160, 86 172, 104 180 Z', 'limb');
    const SH = 'M90 160 C 100 90, 280 80, 300 150 C 290 176, 110 186, 90 160 Z';
    s += `<clipPath id="${P.id}tb"><path d="${SH}"/></clipPath>` + P.part(SH, 'acc');
    s += k === 'leather' ? `<g clip-path="url(#${P.id}tb)"><path d="M100 140 C 160 120, 240 120, 300 140 M96 120 C 160 100, 240 100, 300 118 M110 156 C 170 150, 240 150, 296 156" stroke="${P.line}" stroke-width="3" fill="none"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${110 + (i * 37) % 180}" cy="${100 + (i * 23) % 60}" r="2.5" fill="#f2f0e6" opacity=".7"/>`).join('')}</g>`
      : `<g clip-path="url(#${P.id}tb)" fill="none" stroke="${P.line}" stroke-width="2.4" opacity=".55"><path d="M150 100 L170 130 L230 130 L250 100 M170 130 L160 168 M230 130 L240 168 M120 120 L150 140 L130 168 M280 120 L250 140 L270 168 M150 140 L170 130 M250 140 L230 130"/></g>`;
    s += `<path d="M90 162 C 140 180, 260 178, 300 154" stroke="${P.belly}" stroke-width="8" fill="none" opacity=".8"/>`;
    s += `<g class="wing">${P.part('M220 168 C 240 200, 270 230, 310 248 C 290 220, 260 190, 236 162 Z', 'limb')}</g>`;
    s += `<g class="head">${P.part('M290 146 C 300 126, 340 124, 356 140 C 364 150, 360 164, 346 168 L 310 170 C 296 168, 288 158, 290 146 Z')}${eyeR(330, 142, 5, false)}${smile(P, 'M338 160 Q 348 164 358 156')}</g>`;
    return { svg: s, vb: [50, 70, 340, 190] };
  }

  const TPL = { fish, shark, ray, whale, pinni, ceph, crust, jelly, echino, reptile };
  function draw(it) {
    const P = DART.painter(it.col, { smooth: !['fish'].includes(it.body.t) });
    const r = TPL[it.body.t](P, it.body);
    return { svg: P.defs + r.svg, vb: r.vb, t: it.body.t, bottom: r.bottom || ['crust', 'echino'].includes(it.body.t) || it.body.kind === 'flounder' || it.body.kind === 'angler', stand: r.stand || it.body.stand, float: r.float };
  }
  function place(it, cx, cy, maxW, maxH, act = 'main') {
    const r = draw(it), [x, y, w, h] = r.vb;
    const s = Math.min(maxW / w, maxH / h);
    if (r.bottom || r.stand) cy = 424 - h * s / 2;
    const tx = cx - (x + w / 2) * s, ty = cy - (y + h / 2) * s;
    const sh = r.bottom || r.stand ? `<ellipse cx="${cx}" cy="${cy + h * s / 2}" rx="${w * s * .4}" ry="10" fill="#000" opacity=".2" filter="url(#ssoft)"/>` : '';
    return sh + `<g transform="translate(${tx.toFixed(1)},${ty.toFixed(1)}) scale(${s.toFixed(3)})"><g class="actor sa-${r.t} ${r.bottom || r.stand ? '' : 'swimmer'}" data-act="${act}"><g class="breath">${r.svg}</g></g></g>`;
  }
  function mini(it, cls = '') { const r = draw(it); return `<svg class="mini ${cls}" viewBox="${r.vb.join(' ')}" xmlns="http://www.w3.org/2000/svg">${r.svg}</svg>`; }

  /* ---------- 바닷속 배경 ---------- */
  const HAB = {
    reef: { w: ['#7fd4ee', '#2a8ab8'], floor: '#e8d6a6', life: 'reef' },
    open: { w: ['#5ab4e6', '#1a5e9a'], floor: null, life: 'open' },
    deep: { w: ['#1a3a6a', '#060e24'], floor: '#2a3448', life: 'deep' },
    kelp: { w: ['#6ac0c8', '#1e5a6a'], floor: '#b8a882', life: 'kelp', surface: 1 },
    coast: { w: ['#8ad0dc', '#3a8aa6'], floor: '#d8c89a', life: 'rocks' },
    polar: { w: ['#bfe4f0', '#3a7aa0'], floor: null, life: 'ice', surface: 1 },
    shore: { above: 1, sky: ['#9ed2f0', '#eaf6fa'], ground: '#4a4a4a', life: 'lava' },
    ice: { above: 1, sky: ['#cfe6f6', '#f2f8fc'], ground: '#eef6fb', life: 'iceland' },
  };
  function scene(hab, seed = 1) {
    const H = HAB[hab] || HAB.reef;
    const id = uid();
    const r = (n) => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 * n; };
    let s = `<defs><filter id="ssoft" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>`;
    if (H.above) {
      s += `<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H.sky[0]}"/><stop offset="1" stop-color="${H.sky[1]}"/></linearGradient></defs><rect x="-400" y="-200" width="1800" height="900" fill="url(#${id}s)"/>`;
      s += `<g class="sun" data-act="sun"><circle cx="160" cy="70" r="34" fill="#fff6c8"/></g>`;
      s += `<g class="water" data-act="water"><rect x="-400" y="300" width="1800" height="400" fill="#3a8ab8"/><path d="M-400 304 H1400" stroke="#dff4f8" stroke-width="4" opacity=".8"/>${Array.from({ length: 8 }, () => `<path d="M${r(1000)} ${320 + r(100)} h${40 + r(60)}" stroke="#bfe4f0" stroke-width="3" stroke-linecap="round" opacity=".7"/>`).join('')}</g>`;
      if (H.life === 'lava') s += `<g class="rock" data-act="rock"><path d="M60 470 C 80 340, 260 300, 520 320 C 800 300, 960 360, 980 470 Z" fill="#3e3e3e" stroke="#222" stroke-width="4"/>${Array.from({ length: 12 }, () => `<circle cx="${100 + r(800)}" cy="${360 + r(80)}" r="${4 + r(6)}" fill="#2a2a2a"/>`).join('')}</g>`;
      if (H.life === 'iceland') s += `<g class="rock" data-act="rock"><path d="M-100 470 L -60 330 L 300 310 L 760 320 L 1080 340 L 1100 470 Z" fill="#f4f9fc" stroke="#a8c8dc" stroke-width="4"/><path d="M-60 330 L 300 310 L 760 320 L 1080 340" stroke="#fff" stroke-width="6" fill="none"/><path d="M200 380 l 60 -20 M600 400 l 80 -14" stroke="#cfe2ee" stroke-width="4"/></g>`;
      return s;
    }
    s += `<linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H.w[0]}"/><stop offset="1" stop-color="${H.w[1]}"/></linearGradient><linearGradient id="${id}ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <rect x="-400" y="-200" width="1800" height="900" fill="url(#${id}w)"/>`;
    if (hab !== 'deep') for (let i = 0; i < 5; i++) { const x = r(1000); s += `<path d="M${x} -10 L${x + 60} -10 L${x - 40 + r(40)} 460 L${x - 120} 460 Z" fill="url(#${id}ray)" opacity=".5"/>`; }
    if (H.surface) s += `<path d="M-400 14 Q 0 0 500 16 Q 900 30 1400 10 L1400 -200 L-400 -200 Z" fill="#dff4f8" opacity=".6"/>`;
    if (H.life === 'ice') s += `<path d="M-100 -10 L 260 -10 L 230 40 L 140 60 L 40 40 Z M640 -10 L 1100 -10 L 1060 50 L 900 70 L 760 40 Z" fill="#f4f9fc" stroke="#a8c8dc" stroke-width="3"/>`;
    if (hab === 'deep') for (let i = 0; i < 30; i++) s += `<g transform="translate(${r(1000)},${r(440)})"><g class="star"><circle r="${1 + r(2.5)}" fill="#bfe8ff" opacity=".8"/></g></g>`;
    // 거품
    s += `<g class="bubbles" data-act="bubbles">${Array.from({ length: 12 }, () => `<circle cx="${r(1000)}" cy="${40 + r(380)}" r="${3 + r(8)}" fill="none" stroke="#e8f8ff" stroke-width="2" opacity=".7"/>`).join('')}</g>`;
    if (H.floor) s += `<g class="sand" data-act="sand"><path d="M-400 410 Q 100 390 500 404 Q 900 416 1400 398 L1400 700 L-400 700 Z" fill="${H.floor}"/>${Array.from({ length: 10 }, () => `<ellipse cx="${r(1000)}" cy="${420 + r(30)}" rx="${3 + r(5)}" ry="2" fill="${mix(H.floor, '#000', .2)}"/>`).join('')}</g>`;
    if (H.life === 'reef') s += [[90, '#f78fb3'], [880, '#ffb347'], [180, '#c3a6f0'], [800, '#ff6b6b']].map(([x, c], i) => `<g transform="translate(${x},${410 + i % 2 * 6})"><g class="coral" data-act="coral">${i % 2 ? `<path d="M0 0 C -10 -40, -40 -60, -36 -100 M0 0 C 0 -50, 10 -80, 0 -120 M0 0 C 20 -40, 40 -60, 44 -90" stroke="${c}" stroke-width="16" stroke-linecap="round" fill="none"/>` : `<ellipse cx="0" cy="-30" rx="56" ry="36" fill="${c}"/>${Array.from({ length: 10 }, (_, j) => `<circle cx="${-40 + j * 9}" cy="${-30 + (j % 2) * 12 - 10}" r="4" fill="${mix(c, '#fff', .35)}"/>`).join('')}`}</g></g>`).join('');
    if (H.life === 'kelp') for (let i = 0; i < 6; i++) { const x = [60, 150, 240, 760, 860, 950][i]; s += `<g transform="translate(${x},420)"><g class="kelp" data-act="kelp"><path d="M0 0 C 30 -100, -30 -200, 10 -420" stroke="#6a8a2a" stroke-width="10" fill="none"/>${Array.from({ length: 6 }, (_, j) => `<ellipse cx="${(j % 2 ? 16 : -16)}" cy="${-60 - j * 60}" rx="22" ry="8" fill="#8aa83a" transform="rotate(${j % 2 ? -30 : 30} ${(j % 2 ? 16 : -16)} ${-60 - j * 60})"/>`).join('')}</g></g>`; }
    if (H.life === 'rocks') s += `<g class="rock" data-act="rock"><path d="M-40 420 C -20 340, 100 320, 180 360 C 220 380, 230 410, 220 440 Z M780 440 C 780 380, 880 350, 960 370 C 1020 390, 1040 420, 1040 440 Z" fill="#7a7468" stroke="#4a463e" stroke-width="3"/></g>` + `<g transform="translate(120,330)"><g class="kelp" data-act="kelp"><path d="M0 0 C 20 -60, -20 -120, 6 -180" stroke="#7a9a3a" stroke-width="8" fill="none"/></g></g>`;
    if (H.life === 'reef' || H.life === 'rocks') s += `<g transform="translate(960,${H.life === 'reef' ? 300 : 260})"><g class="kelp" data-act="kelp"><path d="M0 120 C 20 60, -20 0, 6 -60" stroke="#4e8a3a" stroke-width="7" fill="none"/></g></g>`;
    return s;
  }

  window.SART = { draw, place, mini, scene };
})();

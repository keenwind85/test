/* 그림책 스타일 곤충 그리기 */
(function () {
  const mix = DART.mix;
  let N = 0; const uid = () => 'i' + (++N).toString(36);
  const P0 = (col) => DART.painter(col, { smooth: true });

  /* 다리: 관절 2개, 굵은 테두리 + 안쪽 색 */
  const legLine = (P, pts, w = 7) => {
    const d = 'M' + pts.map(p => p.join(' ')).join(' L');
    return `<path d="${d}" fill="none" stroke="${P.line}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mix(P.base, P.dark, .5)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  const antenna = (P, d, w = 3) => `<path d="${d}" fill="none" stroke="${P.line}" stroke-width="${w}" stroke-linecap="round"/>`;
  const eyeDot = (x, y, r, c = '#1b1209') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .3}" fill="#fff"/>`;
  const gloss = (cx, cy, rx, ry, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".28" transform="rotate(${rot} ${cx} ${cy})"/>`;
  const mirrorY = (s, cy = 150) => `<g transform="translate(0,${cy * 2}) scale(1,-1)">${s}</g>`;

  /* ---------- 1. 딱정벌레 (위에서 본 모습, 머리 오른쪽) ---------- */
  function beetle(P, b) {
    const k = b.kind || 'normal';
    const longLeg = k === 'tiger' ? 1.35 : 1;
    let s = '';
    if (k === 'dung') s += `<g class="ball"><circle cx="14" cy="150" r="58" fill="#7a5a36" stroke="${P.line}" stroke-width="3"/><circle cx="14" cy="150" r="58" fill="url(#${P.id}t)"/>${[[0, 130], [30, 170], [-10, 170], [24, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#5a3e22"/>`).join('')}</g>`;
    // 다리
    let legs = '';
    [[150, 38, 120, 92, 70, 118], [200, 44, 214, 98, 186, 130], [262, 34, 300, 80, 330, 104]].forEach(([x0, y0, kx, ky, fx, fy], i) => {
      const L = (a, c) => [x0 + (a - x0) * longLeg, 150 + (c) * longLeg];
      const pts = [[x0, 150 + y0], L(kx, ky), L(fx, fy)];
      legs += legLine(P, pts, k === 'diving' && i === 0 ? 10 : 7);
      if (k === 'diving' && i === 0) legs += `<path d="M${pts[1][0]} ${pts[1][1]} L${pts[2][0]} ${pts[2][1]}" stroke="${P.belly}" stroke-width="3" stroke-dasharray="2 4" opacity=".7"/>`;
    });
    s += `<g class="legs">${legs}${mirrorY(legs)}</g>`;
    // 날개덮개(딱지날개)
    const EL = {
      normal: 'M90 150 C 90 92, 140 80, 236 86 L 236 214 C 140 220, 90 208, 90 150 Z',
      round: 'M112 150 C 112 70, 250 68, 252 150 C 250 232, 112 230, 112 150 Z',
      long: 'M56 150 C 56 112, 100 104, 236 106 L 236 194 C 100 196, 56 188, 56 150 Z',
      oval: 'M78 150 C 78 84, 160 74, 238 84 L 238 216 C 160 226, 78 216, 78 150 Z',
      tiger: 'M108 150 C 108 112, 150 104, 236 110 L 236 190 C 150 196, 108 188, 108 150 Z',
    };
    const shape = { round: 'round', ladybug: 'round', longhorn: 'long', long: 'long', jewel: 'long', firefly: 'long', diving: 'oval', dung: 'oval', tiger: 'tiger', goliath: 'normal' }[k] || 'normal';
    const elD = EL[shape];
    s += `<clipPath id="${P.id}c"><path d="${elD}"/></clipPath>`;
    s += P.part(elD);
    let deco = '';
    if (b.spots) deco += b.spots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1a1410"/>`).join('');
    if (k === 'jewel') deco += `<path d="M40 128 H240 M40 172 H240" stroke="${P.acc}" stroke-width="12" opacity=".8"/>`;
    if (k === 'goliath') deco += `<path d="M90 120 H236 M90 180 H236" stroke="#f2ead8" stroke-width="10" opacity=".9"/>`;
    if (k === 'firefly') deco += `<rect x="40" y="100" width="40" height="100" fill="url(#${P.id}glow)"/>`;
    s += `<g clip-path="url(#${P.id}c)">${deco}</g>`;
    s += `<path d="M236 150 L${shape === 'round' ? 116 : shape === 'long' ? 60 : 92} 150" stroke="${P.line}" stroke-width="2.5"/>`;
    s += gloss(shape === 'round' ? 170 : 160, 112, shape === 'long' ? 60 : 48, 12, -4);
    if (k === 'firefly') s += `<defs><radialGradient id="${P.id}glow" cx=".3" cy=".5" r=".7"><stop offset="0" stop-color="#fbff9a"/><stop offset="1" stop-color="#d8f060"/></radialGradient></defs><circle class="glow" cx="40" cy="150" r="60" fill="#f6ff8a" opacity=".45" filter="url(#isoft)"/>`;
    // 앞가슴등판
    const PR = shape === 'round' ? 'M240 104 C 270 104, 286 124, 288 150 C 286 176, 270 196, 240 196 Z' : shape === 'long' || shape === 'tiger' ? 'M234 112 C 262 108, 282 124, 286 150 C 282 176, 262 192, 234 188 Z' : 'M236 90 C 266 86, 290 106, 292 150 C 290 194, 266 214, 236 210 Z';
    if (k === 'firefly') s += P.part('M232 104 C 280 98, 314 120, 316 150 C 314 180, 280 202, 232 196 Z', 'acc');
    else s += P.part(PR, k === 'goliath' || k === 'ladybug' ? 'acc' : 'body');
    if (k === 'goliath') s += `<path d="M244 110 L280 130 M244 190 L280 170 M248 150 H286" stroke="#1a1410" stroke-width="7" stroke-linecap="round"/>`;
    if (k === 'ladybug' || shape === 'round') s += `<circle cx="262" cy="126" r="7" fill="#f6efe0"/><circle cx="262" cy="174" r="7" fill="#f6efe0"/>`;
    // 머리
    const hx = shape === 'round' ? 296 : 304;
    let head = '';
    if (k !== 'firefly') head += P.part(`M${hx - 16} 128 C ${hx + 4} 122, ${hx + 22} 134, ${hx + 22} 150 C ${hx + 22} 166, ${hx + 4} 178, ${hx - 16} 172 Z`);
    head += eyeDot(hx + 6, 130, k === 'tiger' ? 8 : 5) + eyeDot(hx + 6, 170, k === 'tiger' ? 8 : 5);
    // 더듬이
    if (k === 'longhorn') head += antenna(P, `M${hx + 10} 136 C 340 90, 300 30, 200 20 C 140 16, 90 30, 60 50`, 5) + antenna(P, `M${hx + 10} 164 C 340 210, 300 270, 200 280 C 140 284, 90 270, 60 250`, 5);
    else if (k === 'rhino' || k === 'hercules' || k === 'goliath' || k === 'dung') head += antenna(P, `M${hx + 14} 138 l 18 -16 m0 0 l4 -6 m-4 6 l8 -2`) + antenna(P, `M${hx + 14} 162 l 18 16 m0 0 l4 6 m-4 -6 l8 2`);
    else head += antenna(P, `M${hx + 14} 138 C ${hx + 40} 120, ${hx + 54} 100, ${hx + 62} 84`) + antenna(P, `M${hx + 14} 162 C ${hx + 40} 180, ${hx + 54} 200, ${hx + 62} 216`);
    // 뿔과 큰턱
    const hornFill = `fill="url(#${P.id}b)" stroke="${P.line}" stroke-width="2.6" stroke-linejoin="round"`;
    if (k === 'rhino') head += `<path d="M${hx + 18} 142 C 350 138, 374 134, 392 116 C 398 128, 394 138, 388 146 C 398 150, 402 158, 396 166 C 382 158, 352 160, ${hx + 18} 158 Z" ${hornFill}/>` + `<path d="M270 140 C 286 136, 296 132, 304 124 C 306 134, 302 142, 298 148 C 304 152, 306 160, 302 166 C 296 158, 286 160, 270 160 Z" ${hornFill}/>`;
    if (k === 'hercules') head += `<path d="M262 140 C 320 132, 380 132, 440 140 C 444 146, 444 154, 440 158 C 400 156, 330 158, 262 160 Z" ${hornFill}/><path d="M300 140 L306 132 M330 138 L336 130 M360 138 L366 130" stroke="${P.line}" stroke-width="3"/>` + `<path d="M${hx + 18} 146 C 340 146, 370 148, 400 152 C 370 156, 340 158, ${hx + 18} 156 Z" ${hornFill} opacity=".9"/>`;
    if (k === 'stag') head += `<path d="M${hx + 14} 138 C 340 116, 376 104, 398 116 C 400 126, 392 128, 382 124 C 366 126, 350 134, ${hx + 18} 148 Z" ${hornFill}/><path d="M352 120 l4 8" stroke="${P.line}" stroke-width="3"/>` + mirrorY(`<path d="M${hx + 14} 138 C 340 116, 376 104, 398 116 C 400 126, 392 128, 382 124 C 366 126, 350 134, ${hx + 18} 148 Z" ${hornFill}/>`);
    if (k === 'tiger') head += `<path d="M${hx + 18} 140 C 336 132, 346 136, 346 146 L ${hx + 20} 150 Z M${hx + 18} 160 C 336 168, 346 164, 346 154 L ${hx + 20} 150 Z" fill="#f2e6c8" stroke="${P.line}" stroke-width="2"/>`;
    s += `<g class="head">${head}</g>`;
    const minX = k === 'dung' ? -48 : shape === 'long' ? 40 : 60, maxX = k === 'hercules' ? 448 : k === 'stag' || k === 'rhino' ? 406 : k === 'longhorn' ? 360 : 380;
    const ext = k === 'longhorn' ? 0 : k === 'tiger' ? -20 : 20;
    return { svg: s, vb: [minX, ext, maxX - minX, 300 - ext * 2], top: 1 };
  }

  /* ---------- 2. 나비와 나방 (위에서 본 모습) ---------- */
  function butterfly(P, b) {
    const k = b.kind;
    const moth = ['silk', 'atlas', 'hawk'].includes(k);
    const FW = { silk: 'M196 126 C 170 98, 120 88, 86 98 C 80 130, 100 150, 196 152 Z', hawk: 'M196 128 C 160 108, 100 98, 48 104 C 56 122, 120 142, 196 150 Z', atlas: 'M196 120 C 160 60, 80 20, 20 30 C 0 40, 10 70, 34 64 C 30 110, 80 150, 196 146 Z' }[k] || 'M196 122 C 170 70, 110 30, 40 40 C 24 70, 40 120, 70 140 C 110 156, 160 150, 196 144 Z';
    const HW = { silk: 'M196 152 C 160 150, 120 160, 116 184 C 124 204, 170 196, 198 168 Z', hawk: 'M196 150 C 170 150, 140 156, 130 170 C 140 182, 176 176, 198 160 Z', atlas: 'M196 148 C 150 150, 70 176, 60 224 C 60 260, 120 280, 160 256 C 180 236, 192 200, 198 166 Z' }[k] || 'M196 150 C 160 156, 100 170, 80 210 C 74 240, 110 262, 140 254 C 170 240, 188 200, 198 164 Z';
    const cid = P.id + 'w';
    let deco = '';
    const V = (c, w = 3) => `<path d="M196 140 L50 50 M196 142 L40 90 M196 144 L60 132 M196 160 L90 210 M196 164 L120 246 M196 166 L160 250" stroke="${c}" stroke-width="${w}" fill="none"/>`;
    if (k === 'swallow' || k === 'machaon') {
      deco += `<path d="M196 150 L196 110 C 170 90, 150 100, 150 130 L196 150 Z" fill="#1a1410"/>`;
      if (k === 'swallow') deco += `<path d="M150 70 L176 128 M126 58 L150 124 M100 50 L122 120" stroke="#1a1410" stroke-width="9"/>`;
      else deco += `<path d="M110 40 L140 110" stroke="#1a1410" stroke-width="12"/>`;
      deco += `<path d="${FW}" fill="none" stroke="#1a1410" stroke-width="26"/><path d="${HW}" fill="none" stroke="#1a1410" stroke-width="28"/>`;
      deco += [[56, 66], [48, 96], [62, 126], [92, 222], [110, 246], [136, 246]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="${P.belly}"/>`).join('');
      deco += `<circle cx="150" cy="236" r="9" fill="#e8792a"/><circle cx="122" cy="232" r="6" fill="#4d7fd0"/><circle cx="104" cy="216" r="6" fill="#4d7fd0"/>`;
    }
    if (k === 'white') deco += `<path d="M40 40 C 60 30, 100 30, 120 46 C 100 60, 70 62, 44 70 Z" fill="#3a3a3a"/><circle cx="118" cy="104" r="9" fill="#3a3a3a"/><circle cx="150" cy="168" r="7" fill="#3a3a3a" opacity=".7"/>`;
    if (k === 'monarch') deco += V('#1a1410', 5) + `<path d="${FW}" fill="none" stroke="#1a1410" stroke-width="22"/><path d="${HW}" fill="none" stroke="#1a1410" stroke-width="20"/>` + [[50, 50], [40, 76], [46, 104], [64, 130], [86, 214], [100, 240], [130, 252]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff"/>`).join('') + `<path d="M60 60 L110 70" stroke="#fff" stroke-width="5" stroke-dasharray="6 6"/>`;
    if (k === 'morpho') deco += `<path d="${FW}" fill="none" stroke="#1a1410" stroke-width="34"/><path d="${HW}" fill="none" stroke="#1a1410" stroke-width="22"/>` + [[52, 58], [44, 90], [66, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('');
    if (k === 'tiger') deco += `<path d="${FW}" fill="#1e1e22"/>` + [[150, 120, 18, 8], [130, 100, 22, 9], [104, 84, 18, 10], [80, 66, 14, 8], [70, 100, 10, 8], [110, 130, 16, 7]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#cfe4ee" opacity=".9" transform="rotate(-30 ${x} ${y})"/>`).join('') + [[160, 190, 18, 8], [130, 214, 16, 9], [112, 236, 10, 7]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#e8dcc8" opacity=".85" transform="rotate(40 ${x} ${y})"/>`).join('') + V('#3a2010', 2);
    if (k === 'atlas') deco += `<path d="M196 130 L40 40 M196 160 L80 250" stroke="#f3e8d8" stroke-width="10" opacity=".8"/><path d="M120 92 L140 112 L118 120 Z M130 196 L150 212 L128 218 Z" fill="#f6f0e0" opacity=".9"/><circle cx="22" cy="44" r="6" fill="#1a1410"/><path d="${FW}" fill="none" stroke="#e8c66a" stroke-width="8" opacity=".6"/>`;
    if (k === 'silk') deco += `<path d="M110 106 Q 140 116 180 112 M126 176 Q 150 180 176 172" stroke="#c8beaa" stroke-width="3" fill="none"/>`;
    if (k === 'hawk') deco += `<path d="M190 138 L60 108" stroke="#3a3026" stroke-width="4" opacity=".6"/><path d="M80 112 L84 122 M110 116 L114 128" stroke="#2a2018" stroke-width="3"/>`;
    const hw = HW, fw = FW;
    let wing = `<clipPath id="${cid}"><path d="${fw}"/><path d="${hw}"/></clipPath>`;
    if (k === 'swallow' || k === 'machaon') wing += P.part('M128 246 C 120 262, 112 280, 116 296 C 126 298, 132 290, 134 276 C 136 264, 138 256, 140 250 Z', 'acc');
    wing += P.part(hw, 'acc') + P.part(fw, 'acc') + `<g clip-path="url(#${cid})">${deco}</g>`;
    let s = `<g class="bwL">${wing}</g><g transform="translate(400,0) scale(-1,1)"><g class="bwL">${wing}</g></g>`;
    // 몸
    const fat = moth ? 1.6 : 1;
    s += `<g class="head">` + P.part(`M${200 - 9 * fat} 128 C ${200 - 10 * fat} 160, ${200 - 7 * fat} 210, 200 ${moth ? 222 : 234} C ${200 + 7 * fat} 210, ${200 + 10 * fat} 160, ${200 + 9 * fat} 128 C ${200 + 8 * fat} 116, ${200 - 8 * fat} 116, ${200 - 9 * fat} 128 Z`) +
      `<path d="M${200 - 6 * fat} 160 H${200 + 6 * fat} M${200 - 6 * fat} 176 H${200 + 6 * fat} M${200 - 5 * fat} 192 H${200 + 5 * fat}" stroke="${P.line}" stroke-width="1.5" opacity=".5"/>` +
      P.part(`M${200 - 9 * fat} 116 C ${200 - 9 * fat} 100, ${200 + 9 * fat} 100, ${200 + 9 * fat} 116 C ${200 + 9 * fat} 124, ${200 - 9 * fat} 124, ${200 - 9 * fat} 116 Z`) + eyeDot(193, 110, 3.5) + eyeDot(207, 110, 3.5);
    if (moth && k !== 'hawk') { s += [-1, 1].map(sd => `<path d="M${200 + sd * 4} 104 Q ${200 + sd * 22} 70 ${200 + sd * 40} 58" stroke="${P.line}" stroke-width="3" fill="none"/>` + Array.from({ length: 6 }, (_, i) => { const t = i / 6, x = 200 + sd * (4 + 36 * t), y = 104 - 46 * t; return `<path d="M${x} ${y} l${sd * 8} 4 M${x} ${y} l${sd * -2} -9" stroke="${P.line}" stroke-width="1.6"/>`; }).join('')).join(''); }
    else s += antenna(P, 'M196 104 C 186 80, 178 60, 172 42') + `<circle cx="172" cy="40" r="4.5" fill="${P.line}"/>` + antenna(P, 'M204 104 C 214 80, 222 60, 228 42') + `<circle cx="228" cy="40" r="4.5" fill="${P.line}"/>`;
    if (k === 'hawk') s += `<path d="M200 102 Q 206 80 200 64" stroke="${P.line}" stroke-width="2" fill="none"/>`;
    s += '</g>';
    return { svg: s, vb: [k === 'atlas' ? -4 : 20, k === 'atlas' ? 14 : k === 'silk' || k === 'hawk' ? 50 : 24, k === 'atlas' ? 408 : 360, k === 'silk' || k === 'hawk' ? 190 : k === 'swallow' || k === 'machaon' ? 282 : 254], top: 1, fly: 1 };
  }

  /* ---------- 3. 잠자리 (위에서 본 모습) ---------- */
  function dragonfly(P, b) {
    const thin = b.kind === 'damsel' || b.kind === 'demoiselle';
    const dark = b.kind === 'demoiselle';
    const wf = dark ? `fill="#2a2620" fill-opacity=".72"` : `fill="#e8f4fa" fill-opacity=".45"`;
    const wingU = (thin ? '<g transform="translate(244,146) scale(.78,.8) translate(-244,-146)">' : '<g>') +
      `<path d="M250 140 C 262 100, 268 50, 258 18 C 246 14, 238 40, 236 70 C 234 100, 238 124, 244 142 Z" ${wf} stroke="${P.line}" stroke-width="1.8"/>` +
      `<path d="M236 142 C 220 110, 200 60, 196 26 C 186 22, 182 40, 190 80 C 198 110, 216 132, 232 146 Z" ${wf} stroke="${P.line}" stroke-width="1.8"/>` +
      `<path d="M248 136 L254 30 M240 120 L246 40 M228 140 L196 40 M220 130 L200 60" stroke="${P.line}" stroke-width=".9" opacity=".45"/>` +
      (dark ? '' : `<rect x="250" y="26" width="7" height="10" fill="${P.line}" opacity=".7"/><rect x="190" y="36" width="7" height="10" fill="${P.line}" opacity=".7" transform="rotate(-20 193 41)"/>`) + '</g>';
    let s = `<g class="dwing">${wingU}</g><g transform="translate(0,300) scale(1,-1)"><g class="dwing">${wingU}</g></g>`;
    const w = thin ? 3.5 : b.kind === 'giant' ? 9 : 7;
    const abd = `M${thin ? 20 : 40} 150 C ${thin ? 20 : 40} ${150 - w * .6}, 120 ${150 - w}, 226 ${150 - w - 2} L 226 ${150 + w + 2} C 120 ${150 + w}, ${thin ? 20 : 40} ${150 + w * .6}, ${thin ? 20 : 40} 150 Z`;
    s += `<g class="tail">${P.part(abd)}`;
    let seg = '';
    for (let x = 60; x < 220; x += 20) seg += `M${x} ${150 - w - 1} V${150 + w + 1} `;
    s += `<path d="${seg}" stroke="${b.bands ? P.acc : P.line}" stroke-width="${b.bands ? 6 : 1.4}" opacity="${b.bands ? .95 : .5}"/>`;
    if (b.tip) s += `<path d="M40 150 H80" stroke="${P.line}" stroke-width="${w * 2}" stroke-linecap="round" opacity=".85"/>`;
    s += '</g>';
    s += P.part(`M220 150 C 220 ${thin ? 140 : 132}, 240 ${thin ? 136 : 128}, 262 ${thin ? 138 : 132} C 270 140, 270 160, 262 ${thin ? 162 : 168} C 240 ${thin ? 164 : 172}, 220 ${thin ? 160 : 168}, 220 150 Z`);
    s += `<g class="head">` + P.part(`M262 ${thin ? 140 : 134} C 274 ${thin ? 130 : 122}, 296 ${thin ? 132 : 124}, 298 150 C 296 ${thin ? 168 : 176}, 274 ${thin ? 170 : 178}, 262 ${thin ? 160 : 166} Z`) +
      `<circle cx="284" cy="${thin ? 138 : 132}" r="${thin ? 9 : 14}" fill="${b.eye || '#7a3020'}" stroke="${P.line}" stroke-width="2"/><circle cx="284" cy="${thin ? 162 : 168}" r="${thin ? 9 : 14}" fill="${b.eye || '#7a3020'}" stroke="${P.line}" stroke-width="2"/>` +
      `<circle cx="288" cy="${thin ? 135 : 127}" r="3.5" fill="#fff" opacity=".7"/><circle cx="288" cy="${thin ? 159 : 163}" r="3.5" fill="#fff" opacity=".7"/></g>`;
    return { svg: s, vb: [thin ? 10 : 30, 8, 300, 284], top: 1, fly: 1 };
  }

  /* ---------- 4. 벌과 개미 (옆모습) ---------- */
  function hymen(P, b) {
    const k = b.kind;
    const ant = ['ant', 'leafcut', 'army'].includes(k);
    let s = '';
    // 다리
    const legs = ant ? [[[232, 168], [208, 214], [184, 248], [168, 252]], [[248, 170], [252, 214], [244, 248], [230, 252]], [[262, 166], [292, 204], [312, 246], [326, 250]]]
      : [[[214, 176], [196, 210], [176, 236]], [[238, 182], [236, 216], [222, 240]], [[260, 178], [278, 206], [290, 232]]];
    let L = ''; legs.forEach(l => L += legLine(P, l, ant ? 5 : 5));
    s += `<g transform="translate(14,-6)" opacity=".75">${L}</g>`;
    // 날개 (뒤쪽)
    if (!ant) s += `<g class="wing">` + `<path d="M244 128 C 220 74, 150 60, 128 84 C 140 108, 206 124, 244 134 Z" fill="#e6f2f8" fill-opacity=".55" stroke="${P.line}" stroke-width="1.8"/><path d="M238 132 C 210 112, 160 110, 150 124 C 166 140, 206 140, 238 138 Z" fill="#e6f2f8" fill-opacity=".5" stroke="${P.line}" stroke-width="1.6"/><path d="M240 130 L150 82 M236 132 L170 100" stroke="${P.line}" stroke-width=".9" opacity=".4"/></g>`;
    // 배
    const waist = k === 'wasp' || ant;
    const AB = ant ? 'M90 170 C 90 130, 150 120, 186 140 C 206 154, 204 190, 180 200 C 140 214, 90 206, 90 170 Z'
      : k === 'wasp' ? 'M80 170 C 90 140, 150 136, 194 156 C 206 164, 206 176, 194 184 C 150 202, 92 200, 80 170 Z'
        : k === 'bumble' ? 'M104 172 C 104 112, 210 108, 222 166 C 222 214, 110 224, 104 172 Z'
          : 'M110 168 C 112 122, 196 118, 214 160 C 220 196, 150 214, 120 196 C 112 190, 110 180, 110 168 Z';
    s += `<clipPath id="${P.id}ab"><path d="${AB}"/></clipPath>` + P.part(AB);
    let bands = '';
    if (k === 'bee') bands = [140, 166, 192].map(x => `<rect x="${x}" y="100" width="11" height="120" fill="#2a1e12" opacity=".85"/>`).join('');
    if (k === 'hornet') bands = [124, 152, 180].map(x => `<rect x="${x}" y="100" width="12" height="120" fill="#4a2a12" opacity=".85"/>`).join('');
    if (k === 'wasp') bands = [96, 124, 152, 178].map(x => `<rect x="${x}" y="100" width="10" height="120" fill="#1e1a14"/>`).join('');
    if (k === 'bumble') bands = `<rect x="80" y="100" width="46" height="130" fill="#e8792a"/>`;
    s += `<g clip-path="url(#${P.id}ab)">${bands}</g>` + gloss(150, 140, 30, 9, -8);
    if (!ant) s += `<path d="M${k === 'wasp' ? 80 : 110} 170 l-12 4 l12 3 Z" fill="${P.line}"/>`;
    if (waist) s += P.part(ant ? 'M184 160 C 196 150, 212 152, 220 162 C 214 172, 198 174, 186 170 Z' : 'M190 160 C 200 156, 210 158, 218 162 C 210 168, 200 168, 190 166 Z');
    if (k === 'bumble') s += P.fuzz([[110, 140], [150, 118], [200, 122], [226, 150]], 7);
    // 가슴
    s += P.part(ant ? 'M214 158 C 222 140, 260 136, 272 150 C 278 164, 266 176, 244 176 C 226 176, 212 170, 214 158 Z' : 'M212 150 C 212 116, 270 108, 284 146 C 290 176, 262 192, 238 188 C 220 186, 212 170, 212 150 Z', k === 'hornet' ? 'acc' : 'body');
    if (k === 'bee' || k === 'bumble') s += P.fuzz([[214, 132], [240, 116], [270, 120], [286, 140]], 6);
    // 머리
    let h = '';
    const hx = ant ? 286 : 300, hy = ant ? 140 : 150, hr = ant ? (k === 'army' ? 24 : 22) : 24;
    h += P.part(`M${hx - hr} ${hy} C ${hx - hr} ${hy - hr * 1.2}, ${hx + hr} ${hy - hr * 1.2}, ${hx + hr} ${hy} C ${hx + hr} ${hy + hr * 1.1}, ${hx - hr} ${hy + hr * 1.1}, ${hx - hr} ${hy} Z`);
    h += ant ? eyeDot(hx + 6, hy - 6, 4) : `<ellipse cx="${hx + 2}" cy="${hy - 4}" rx="9" ry="15" fill="#1b1209"/><ellipse cx="${hx + 5}" cy="${hy - 10}" rx="3" ry="4" fill="#fff" opacity=".6"/>`;
    h += antenna(P, `M${hx + 6} ${hy - hr + 2} L${hx + 14} ${hy - hr - 26} L${hx + 40} ${hy - hr - 30}`, 3.5);
    if (ant) h += `<path d="M${hx + hr - 4} ${hy + 6} C ${hx + hr + (k === 'army' ? 30 : 14)} ${hy}, ${hx + hr + (k === 'army' ? 36 : 18)} ${hy + 14}, ${hx + hr + (k === 'army' ? 22 : 10)} ${hy + 22} C ${hx + hr + 8} ${hy + 14}, ${hx + hr} ${hy + 14}, ${hx + hr - 6} ${hy + 14} Z" fill="${P.dark}" stroke="${P.line}" stroke-width="2"/>`;
    if (k === 'leafcut') h += `<g class="leaf"><path d="M${hx + 10} ${hy + 10} C ${hx + 40} ${hy - 60}, ${hx - 10} ${hy - 110}, ${hx - 60} ${hy - 100} C ${hx - 40} ${hy - 60}, ${hx - 20} ${hy - 20}, ${hx + 10} ${hy + 10} Z" fill="#6aa84f" stroke="#2e6a2a" stroke-width="2.5"/><path d="M${hx + 6} ${hy + 4} Q ${hx - 20} ${hy - 50} ${hx - 54} ${hy - 96}" stroke="#2e6a2a" stroke-width="2" fill="none"/></g>`;
    s += `<g class="head">${h}</g>`;
    // 앞다리
    let F = ''; legs.forEach(l => F += legLine(P, l, 5));
    s += F;
    if (k === 'bee') s += `<ellipse cx="226" cy="230" rx="9" ry="7" fill="#f2c94c" stroke="${P.line}" stroke-width="1.5"/>`;
    const top = k === 'leafcut' ? -10 : ant ? 70 : 56;
    return { svg: s, vb: [70, top, 300, 262 - top], fly: !ant };
  }

  /* ---------- 5. 메뚜기 무리 (옆모습) ---------- */
  function hopper(P, b) {
    const k = b.kind;
    let s = '';
    if (k === 'stick') {
      s += `<g transform="translate(10,-4)" opacity=".7">${legLine(P, [[160, 152], [120, 200], [100, 250]], 3) + legLine(P, [[250, 152], [270, 200], [300, 250]], 3)}</g>`;
      s += P.part('M30 152 C 30 146, 120 144, 330 144 C 340 146, 340 156, 330 158 C 120 158, 30 158, 30 152 Z');
      s += `<g class="head">${P.part('M326 144 C 336 138, 352 142, 354 151 C 352 160, 336 162, 326 158 Z')}${eyeDot(344, 147, 2.5)}${antenna(P, 'M352 146 L 396 120', 2.5)}</g>`;
      s += legLine(P, [[150, 154], [110, 204], [86, 252]], 3) + legLine(P, [[230, 154], [250, 206], [280, 252]], 3) + legLine(P, [[320, 152], [360, 170], [392, 160]], 3);
      return { svg: s, vb: [20, 100, 390, 160] };
    }
    const long = k === 'long';
    const sx = long ? 1.35 : 1;
    // 뒷다리 (먼 쪽)
    s += `<g transform="translate(18,-6)" opacity=".7">${legLine(P, [[200, 168], [150, 120], [176, 240], [196, 246]], 5)}</g>`;
    // 날개 + 배
    const AB = k === 'cricket' || k === 'mole' ? 'M70 166 C 70 132, 140 124, 222 130 L 222 194 C 140 200, 70 196, 70 166 Z' : k === 'katydid' ? 'M90 168 C 90 136, 150 130, 222 132 L 222 190 C 150 196, 90 196, 90 168 Z' : `M${200 - 120 * sx} 164 C ${200 - 120 * sx} 148, 140 140, 222 140 L 222 182 C 140 184, ${200 - 110 * sx} 178, ${200 - 120 * sx} 164 Z`;
    if (k === 'mantis') {
      s += P.part('M70 170 C 70 146, 140 136, 200 142 L 206 186 C 140 196, 70 192, 70 170 Z');
      s += P.part('M206 140 C 160 120, 100 124, 64 156 C 110 154, 160 156, 206 160 Z', 'acc');
      s += P.part('M200 146 C 230 120, 266 90, 292 72 L 302 86 C 276 106, 236 140, 212 168 Z');
      s += `<g class="head">${P.part('M286 72 C 290 52, 330 48, 340 66 C 336 80, 318 96, 302 98 C 292 94, 284 84, 286 72 Z')}<ellipse cx="320" cy="64" rx="8" ry="9" fill="#cfe08a" stroke="${P.line}" stroke-width="2"/>${eyeDot(322, 64, 3)}${antenna(P, 'M326 54 Q 360 20 390 18', 2.5)}</g>`;
      s += `<g class="arm">${P.part('M290 92 C 310 110, 322 130, 318 150 C 310 140, 300 128, 286 112 Z')}${P.part('M318 150 C 300 156, 286 146, 284 132 C 294 140, 306 144, 316 140 Z')}</g>`;
      s += legLine(P, [[196, 170], [160, 210], [150, 250]], 4) + legLine(P, [[214, 166], [240, 210], [256, 250]], 4);
      return { svg: s, vb: [56, 10, 344, 250] };
    }
    if (k === 'katydid' || k === 'cricket' || k === 'mole' || k === 'grass' || long) s += P.part(AB);
    if (k === 'cricket' || k === 'mole') s += `<path d="M72 160 l-34 -8 M72 172 l-34 8" stroke="${P.line}" stroke-width="3"/>`;
    if (k === 'katydid') s += `<path d="M92 176 C 70 184, 50 196, 36 210" stroke="${P.dark}" stroke-width="6" stroke-linecap="round" fill="none"/>`;
    const WG = k === 'cricket' ? 'M222 130 C 170 120, 110 124, 80 140 C 120 150, 180 150, 222 148 Z' : k === 'mole' ? 'M222 132 C 190 124, 160 126, 150 138 C 170 146, 200 146, 222 146 Z' : k === 'katydid' ? 'M222 132 C 190 122, 160 124, 150 136 C 170 144, 200 146, 222 146 Z' : `M228 138 C 180 126, ${200 - 100 * sx} 128, ${200 - 130 * sx} 148 C ${200 - 90 * sx} 150, 180 148, 228 152 Z`;
    s += P.part(WG, 'acc');
    // 앞가슴등판
    s += P.part('M216 130 C 238 120, 268 122, 280 132 L 284 178 C 262 188, 236 188, 216 182 Z');
    if (k === 'mole') s += P.fuzz([[220, 128], [250, 120], [280, 128]], 5);
    // 머리
    let h = long ? P.part('M278 132 C 310 120, 354 110, 380 104 C 372 120, 340 152, 300 180 C 290 184, 280 178, 280 170 Z') + eyeDot(312, 130, 5) + `<path d="M380 104 l18 -18 M376 108 l22 -10" stroke="${P.line}" stroke-width="5" stroke-linecap="round"/>`
      : P.part(k === 'cricket' || k === 'mole' ? 'M278 132 C 304 116, 330 136, 328 160 C 326 184, 300 192, 282 184 Z' : 'M278 130 C 300 120, 320 136, 320 160 C 320 186, 300 194, 284 186 Z') + eyeDot(k === 'cricket' ? 306 : 300, 146, 6);
    if (k === 'cricket' || k === 'katydid') h += antenna(P, 'M312 132 C 360 80, 300 20, 180 30 C 120 36, 70 60, 40 90', 2.5);
    else if (k === 'mole') h += antenna(P, 'M320 140 L 348 128', 3);
    else if (!long) h += antenna(P, 'M306 128 Q 330 100 352 96', 3.5);
    s += `<g class="head">${h}</g>`;
    // 다리
    if (k === 'mole') s += P.part('M286 170 C 310 176, 330 190, 340 206 L 352 200 L 348 214 L 362 214 L 350 224 C 330 220, 300 204, 280 186 Z');
    else s += legLine(P, [[286, 178], [300, 214], [318, 248]], 5);
    s += legLine(P, [[252, 182], [246, 218], [256, 250]], 5);
    // 뒷다리 (큰 넓적다리)
    const fem = long ? 'M214 162 C 180 110, 120 84, 70 90 C 66 104, 120 124, 204 182 Z' : k === 'mole' ? 'M200 170 C 180 150, 150 146, 130 154 C 140 166, 170 178, 196 184 Z' : 'M210 160 C 190 116, 150 100, 118 108 C 112 122, 150 136, 200 180 Z';
    s += `<g class="leg">${P.part(fem, 'limb')}<path d="M${long ? 128 : 160} ${long ? 120 : 130} L${long ? 90 : 140} ${long ? 112 : 124}" stroke="${P.line}" stroke-width="2" opacity=".4"/>` + legLine(P, long ? [[74, 96], [140, 240], [170, 248]] : k === 'mole' ? [[134, 156], [150, 230], [170, 236]] : [[120, 112], [170, 236], [196, 246]], 4) + '</g>';
    return { svg: s, vb: [long ? 10 : 30, k === 'cricket' || k === 'katydid' ? 20 : 74, long ? 400 : 340, k === 'cricket' || k === 'katydid' ? 236 : 182] };
  }

  /* ---------- 6. 매미와 물속 노린재 무리 (위에서 본 모습) ---------- */
  function bug(P, b) {
    const k = b.kind;
    let s = '';
    if (k === 'cicada') {
      const wing = `<path d="M252 136 C 190 104, 90 104, 30 130 C 50 146, 150 150, 252 146 Z" fill="#e8f2f4" fill-opacity=".5" stroke="${P.line}" stroke-width="2"/><path d="M240 138 L40 132 M200 120 L60 126 M200 140 L80 140 M120 112 L100 140" stroke="${P.line}" stroke-width="1" opacity=".5"/>`;
      s += `<g class="dwing">${wing}</g>` + mirrorY(`<g class="dwing">${wing}</g>`);
      s += P.part('M120 150 C 120 128, 170 120, 230 122 L 230 178 C 170 180, 120 172, 120 150 Z');
      s += P.part('M226 118 C 252 112, 274 122, 280 150 C 274 178, 252 188, 226 182 Z', 'acc');
      s += `<path d="M236 136 L262 150 L236 164" fill="none" stroke="${P.line}" stroke-width="3" opacity=".6"/>`;
      s += `<g class="head">${P.part('M276 124 C 300 118, 318 132, 318 150 C 318 168, 300 182, 276 176 Z')}<circle cx="300" cy="122" r="11" fill="#5a4a3a" stroke="${P.line}" stroke-width="2"/><circle cx="300" cy="178" r="11" fill="#5a4a3a" stroke="${P.line}" stroke-width="2"/>${eyeDot(302, 120, 4)}${eyeDot(302, 176, 4)}</g>`;
      return { svg: s, vb: [20, 90, 310, 120], top: 1 };
    }
    if (k === 'strider') {
      s += `<g class="ripple"><ellipse cx="40" cy="60" rx="26" ry="9" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><ellipse cx="40" cy="240" rx="26" ry="9" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><ellipse cx="96" cy="40" rx="22" ry="8" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><ellipse cx="96" cy="260" rx="22" ry="8" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/></g>`;
      const L = legLine(P, [[210, 146], [150, 90], [40, 60]], 4) + legLine(P, [[200, 148], [150, 110], [96, 40]], 4) + legLine(P, [[260, 146], [290, 130], [312, 128]], 4);
      s += L + mirrorY(L);
      s += P.part('M140 150 C 140 140, 200 136, 270 140 C 290 142, 290 158, 270 160 C 200 164, 140 160, 140 150 Z');
      s += `<g class="head">${P.part('M268 142 C 284 138, 302 144, 304 150 C 302 156, 284 162, 268 158 Z')}${eyeDot(288, 141, 3.5)}${eyeDot(288, 159, 3.5)}${antenna(P, 'M300 146 L330 128')}${antenna(P, 'M300 154 L330 172')}</g>`;
      return { svg: s, vb: [10, 20, 330, 260], top: 1 };
    }
    if (k === 'shield') {
      const L = legLine(P, [[170, 130], [140, 92], [120, 80]], 5) + legLine(P, [[210, 128], [214, 86], [200, 70]], 5) + legLine(P, [[248, 128], [280, 92], [300, 84]], 5);
      s += L + mirrorY(L);
      const SH = 'M100 150 C 100 100, 160 92, 230 96 L 280 120 L 280 180 L 230 204 C 160 208, 100 200, 100 150 Z';
      s += `<clipPath id="${P.id}sh"><path d="${SH}"/></clipPath>` + P.part(SH, 'acc') + `<g clip-path="url(#${P.id}sh)">${[112, 136, 164, 188].map(y => `<rect x="90" y="${y - 6}" width="200" height="12" fill="#1a1410"/>`).join('')}</g>` + gloss(170, 116, 40, 8);
      s += `<g class="head">${P.part('M276 132 C 296 128, 312 140, 312 150 C 312 160, 296 172, 276 168 Z', 'acc')}<path d="M280 146 H310 M280 154 H310" stroke="#1a1410" stroke-width="4"/>${antenna(P, 'M306 140 L338 120')}${antenna(P, 'M306 160 L338 180')}</g>`;
      return { svg: s, vb: [80, 56, 270, 188], top: 1 };
    }
    // 물장군, 장구애비
    const scorp = k === 'scorpion';
    const L = legLine(P, [[180, 140], [150, 100], [110, 80]], 6) + legLine(P, [[220, 138], [230, 96], [214, 70]], 6);
    s += L + mirrorY(L);
    if (scorp) s += `<g class="tail"><path d="M60 146 L-60 140 M60 154 L-60 160" stroke="${P.line}" stroke-width="4" stroke-linecap="round"/></g>`;
    const BD = scorp ? 'M60 150 C 60 130, 120 122, 240 126 L 260 140 L 260 160 L 240 174 C 120 178, 60 170, 60 150 Z' : 'M80 150 C 80 96, 160 84, 250 98 L 280 130 L 280 170 L 250 202 C 160 216, 80 204, 80 150 Z';
    s += P.part(BD) + `<path d="M250 ${scorp ? 130 : 104} C 200 ${scorp ? 140 : 130}, 150 ${scorp ? 144 : 140}, ${scorp ? 70 : 90} 150" fill="none" stroke="${P.line}" stroke-width="2" opacity=".4"/>` + mirrorY(`<path d="M250 ${scorp ? 130 : 104} C 200 ${scorp ? 140 : 130}, 150 ${scorp ? 144 : 140}, ${scorp ? 70 : 90} 150" fill="none" stroke="${P.line}" stroke-width="2" opacity=".4"/>`);
    const RF = `<path d="M262 134 C 290 120, 320 104, 340 94 C 346 100, 344 106, 336 110 C 316 118, 292 130, 270 144 Z" fill="url(#${P.id}l)" stroke="${P.line}" stroke-width="2.4"/><path d="M336 110 C 330 96, 340 86, 350 92" fill="none" stroke="${P.line}" stroke-width="3"/>`;
    s += `<g class="arm">${RF}${mirrorY(RF)}</g>`;
    s += `<g class="head">${P.part('M276 136 C 296 130, 314 142, 314 150 C 314 158, 296 170, 276 164 Z')}${eyeDot(298, 136, 5)}${eyeDot(298, 164, 5)}</g>`;
    return { svg: s, vb: [scorp ? -66 : 70, 64, scorp ? 426 : 290, 172], top: 1 };
  }

  /* ---------- 7. 파리와 모기 (옆모습) ---------- */
  function fly(P, b) {
    const k = b.kind;
    let s = '';
    const thin = k === 'mosquito' || k === 'mayfly';
    // 날개
    if (k === 'mayfly') s += `<g class="wing"><path d="M226 130 C 220 70, 200 30, 176 24 C 160 60, 180 110, 214 138 Z" fill="#eef6f2" fill-opacity=".6" stroke="${P.line}" stroke-width="1.8"/><path d="M220 120 L184 34 M210 128 L172 60" stroke="${P.line}" stroke-width=".8" opacity=".5"/></g>`;
    else s += `<g class="wing"><path d="M236 136 C 200 ${thin ? 110 : 92}, 130 ${thin ? 104 : 84}, ${thin ? 90 : 110} ${thin ? 116 : 104} C 130 ${thin ? 128 : 126}, 200 140, 236 144 Z" fill="#e8f2f8" fill-opacity=".55" stroke="${P.line}" stroke-width="1.8"/><path d="M230 138 L120 104 M220 140 L150 120" stroke="${P.line}" stroke-width=".8" opacity=".45"/></g>`;
    // 다리
    const LL = k === 'mosquito' ? [[[230, 160], [200, 200], [150, 250]], [[244, 160], [250, 210], [236, 256]], [[256, 158], [300, 196], [330, 250]]] : [[[220, 168], [204, 200], [190, 222]], [[236, 170], [238, 204], [228, 226]], [[252, 168], [270, 198], [282, 222]]];
    let L = ''; LL.forEach(l => L += legLine(P, l, k === 'mosquito' ? 2.5 : 4));
    if (k === 'mosquito') L += LL.map(l => `<path d="M${l[1][0]} ${l[1][1]} L${l[2][0]} ${l[2][1]}" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 8"/>`).join('');
    s += L;
    // 배
    const AB = thin ? (k === 'mayfly' ? 'M226 150 C 200 140, 140 150, 96 176 C 100 184, 150 168, 226 162 Z' : 'M226 152 C 190 144, 130 146, 96 160 C 130 170, 190 168, 226 162 Z') : k === 'hover' ? 'M226 150 C 200 132, 120 132, 100 154 C 120 176, 200 176, 226 162 Z' : 'M226 148 C 200 122, 130 124, 120 156 C 130 186, 200 184, 226 164 Z';
    s += `<clipPath id="${P.id}fa"><path d="${AB}"/></clipPath>` + P.part(AB);
    if (k === 'mosquito') s += `<g clip-path="url(#${P.id}fa)">${[120, 150, 180, 210].map(x => `<rect x="${x}" y="130" width="6" height="50" fill="#fff" opacity=".9"/>`).join('')}</g>`;
    if (k === 'hover') s += `<g clip-path="url(#${P.id}fa)">${[110, 140, 170, 200].map(x => `<rect x="${x}" y="120" width="14" height="70" fill="#1e1a14"/>`).join('')}</g>`;
    if (k === 'mayfly') s += `<path d="M98 176 C 60 190, 20 200, -20 196 M98 176 C 60 196, 20 214, -16 216" stroke="${P.line}" stroke-width="2.5" fill="none"/>`;
    // 가슴, 머리
    s += P.part(thin ? 'M220 146 C 224 132, 256 130, 262 146 C 264 160, 246 168, 232 166 C 222 164, 218 156, 220 146 Z' : 'M216 146 C 216 122, 262 116, 270 144 C 274 168, 250 180, 232 178 C 220 176, 214 162, 216 146 Z');
    if (k === 'mosquito') s += `<path d="M228 140 Q 244 134 258 142" stroke="#fff" stroke-width="3" fill="none"/>`;
    let h = P.part(`M262 ${thin ? 144 : 138} C 268 ${thin ? 132 : 120}, 290 ${thin ? 130 : 118}, 294 ${thin ? 146 : 144} C 294 ${thin ? 160 : 166}, 276 ${thin ? 166 : 172}, 266 ${thin ? 160 : 164} Z`);
    h += thin ? eyeDot(280, 142, 5) : `<ellipse cx="282" cy="140" rx="12" ry="16" fill="${k === 'house' ? '#a8352a' : '#5a3020'}" stroke="${P.line}" stroke-width="2"/><ellipse cx="285" cy="133" rx="4" ry="5" fill="#fff" opacity=".5"/>`;
    if (k === 'mosquito') h += `<path d="M292 150 L340 172" stroke="${P.line}" stroke-width="3" stroke-linecap="round"/>` + antenna(P, 'M288 136 L310 112', 2.5);
    else if (k === 'mayfly') h += antenna(P, 'M290 138 L306 126', 2);
    else h += `<path d="M292 158 l8 10" stroke="${P.line}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<g class="head">${h}</g>`;
    return { svg: s, vb: [k === 'mayfly' ? -24 : 80, k === 'mayfly' ? 16 : 70, k === 'mayfly' ? 370 : 270, k === 'mayfly' ? 236 : 190], fly: 1 };
  }

  const TPL = { beetle, butterfly, dragonfly, hymen, hopper, bug, fly };
  function draw(it) {
    const P = P0(it.col);
    const r = TPL[it.body.t](P, it.body);
    return { svg: P.defs + r.svg, vb: r.vb, t: it.body.t, fly: r.fly, top: r.top };
  }
  function place(it, cx, cy, maxW, maxH, act = 'main') {
    const r = draw(it), [x, y, w, h] = r.vb;
    const s = Math.min(maxW / w, maxH / h);
    const tx = cx - (x + w / 2) * s, ty = cy - (y + h / 2) * s;
    const shadow = r.fly ? `<ellipse cx="${cx}" cy="${cy + h * s * .5 + 40}" rx="${w * s * .3}" ry="10" fill="#000" opacity=".12" filter="url(#isoft)"/>` : `<ellipse cx="${cx}" cy="${cy + h * s * .46}" rx="${w * s * .42}" ry="${Math.max(8, h * s * .06)}" fill="#000" opacity=".22" filter="url(#isoft)"/>`;
    return shadow + `<g transform="translate(${tx.toFixed(1)},${ty.toFixed(1)}) scale(${s.toFixed(3)})"><g class="actor it-${r.t} ${r.fly ? 'flyer' : ''}" data-act="${act}"><g class="breath">${r.svg}</g></g></g>`;
  }
  function mini(it, cls = '') { const r = draw(it); return `<svg class="mini ${cls}" viewBox="${r.vb.join(' ')}" xmlns="http://www.w3.org/2000/svg"><defs><filter id="isoft"><feGaussianBlur stdDeviation="8"/></filter></defs>${r.svg}</svg>`; }

  /* ---------- 확대경 배경 ---------- */
  const HAB = {
    forest: { sky: ['#cfe6c8', '#86b27a'], bokeh: '#e8f6d8', ground: '#6a4a2e', kind: 'bark' },
    meadow: { sky: ['#bfe3f6', '#eaf6d6'], bokeh: '#fff6c8', ground: '#7fb24e', kind: 'flower' },
    pond: { sky: ['#bfe2ea', '#8cc4c4'], bokeh: '#e6fff6', ground: '#4e8fa6', kind: 'pond' },
    paddy: { sky: ['#cfe8f6', '#eef3c8'], bokeh: '#fffbe0', ground: '#9ab84e', kind: 'paddy' },
    ground: { sky: ['#d9e6c4', '#b8a27a'], bokeh: '#fff2d8', ground: '#8a6a44', kind: 'soil' },
    tropical: { sky: ['#a8dcc4', '#3e8a5e'], bokeh: '#d8ffe8', ground: '#3e6e3a', kind: 'leaf' },
    night: { sky: ['#14244a', '#3a4f7a'], bokeh: '#fdf7a0', ground: '#1e3a2a', kind: 'night' },
  };
  function scene(hab, seed = 1) {
    const H = HAB[hab] || HAB.meadow;
    const id = uid();
    const r = (n) => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 * n; };
    let s = `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H.sky[0]}"/><stop offset="1" stop-color="${H.sky[1]}"/></linearGradient>
      <filter id="isoft" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="${id}b"><feGaussianBlur stdDeviation="14"/></filter></defs>
      <rect x="-400" y="-200" width="1800" height="900" fill="url(#${id}s)"/>`;
    // 흐릿한 빛망울 (확대경 느낌)
    for (let i = 0; i < 14; i++) s += `<circle cx="${r(1000)}" cy="${r(380)}" r="${20 + r(50)}" fill="${H.bokeh}" opacity="${hab === 'night' ? .5 : .35}" filter="url(#${id}b)"/>`;
    if (hab === 'night') { s += `<circle cx="840" cy="80" r="40" fill="#fff8d0"/>`; for (let i = 0; i < 24; i++) s += `<g transform="translate(${r(1000)},${r(260)})"><g class="star"><circle r="${1.5 + r(2)}" fill="#fff"/></g></g>`; for (let i = 0; i < 10; i++) s += `<g transform="translate(${r(1000)},${120 + r(260)})"><g class="glow"><circle r="6" fill="#f6ff8a"/><circle r="16" fill="#f6ff8a" opacity=".3"/></g></g>`; }
    // 흐릿한 풀잎 배경
    for (let i = 0; i < 9; i++) { const x = r(1000); s += `<path d="M${x} 470 Q ${x + 30} 260 ${x + 70 - r(140)} ${120 + r(120)} Q ${x + 10} 280 ${x - 16} 470 Z" fill="${mix(H.ground, '#fff', .25)}" opacity=".45" filter="url(#${id}b)"/>`; }
    if (H.kind === 'bark') s += `<g class="tree" data-act="tree"><path d="M-60 -100 L260 -100 C 240 100, 250 300, 230 560 L -60 560 Z" fill="#7a5a3a"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${-30 + i * 28} -100 C ${-20 + i * 28 + r(20)} 120, ${-30 + i * 26} 300, ${-20 + i * 26} 560" stroke="#4e3420" stroke-width="${4 + r(5)}" fill="none" opacity=".6"/>`).join('')}</g>`;
    if (H.kind === 'flower' || H.kind === 'paddy') s += [[110, 200, '#f78fb3'], [880, 170, '#ffd166'], [790, 300, '#c3a6f0']].map(([x, y, c], i) => `<g transform="translate(${x},${y})"><g class="flower" data-act="flower"><path d="M0 0 Q ${10 - i * 6} 140 ${-6 + i * 4} 280" stroke="#4e8a3a" stroke-width="7" fill="none"/>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-30" rx="18" ry="30" fill="${c}" stroke="${mix(c, '#000', .25)}" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="16" fill="#f5c542" stroke="#b8860b" stroke-width="2"/></g></g>`).join('');
    if (H.kind === 'paddy') for (let i = 0; i < 12; i++) { const x = 30 + i * 85; s += `<path d="M${x} 470 Q ${x + 6} 300 ${x + 20} 150" stroke="#7aa63a" stroke-width="6" fill="none"/><ellipse cx="${x + 22}" cy="150" rx="7" ry="22" fill="#d8c060" transform="rotate(14 ${x + 22} 150)"/>`; }
    if (H.kind === 'pond' || H.kind === 'paddy') s += `<g class="water" data-act="water"><path d="M-400 360 Q 200 340 500 356 Q 800 370 1400 350 L1400 700 L-400 700 Z" fill="${H.kind === 'pond' ? '#4e8fa6' : '#8ab8a8'}" opacity=".9"/><path d="M-100 380 h160 M300 396 h120 M700 384 h180" stroke="#dff4f8" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>`;
    if (H.kind === 'pond') s += `<g class="leaf" data-act="leaf"><ellipse cx="830" cy="400" rx="130" ry="30" fill="#5a9a44" stroke="#2e6a2a" stroke-width="3"/><path d="M830 400 L 960 392" stroke="#4e8a3a" stroke-width="3"/></g><g class="flower" data-act="flower"><g transform="translate(160,370)">${[0, 45, 90, 135, -45, -90, -135].map(a => `<ellipse cx="0" cy="-22" rx="11" ry="26" fill="#f6d0dc" stroke="#d48aa0" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="10" fill="#f5c542"/></g></g>`;
    if (H.kind === 'soil') s += `<path d="M-400 340 Q 200 320 500 336 Q 800 350 1400 330 L1400 700 L-400 700 Z" fill="${H.ground}"/>${Array.from({ length: 16 }, () => `<ellipse cx="${r(1000)}" cy="${350 + r(110)}" rx="${6 + r(14)}" ry="${4 + r(8)}" fill="#a88a64" stroke="#5e4428" stroke-width="2"/>`).join('')}<g class="fern" data-act="fern"><path d="M80 340 Q 90 220 140 160 M100 340 Q 60 240 20 200 M920 340 Q 900 240 860 190" stroke="#6a9a3a" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
    if (H.kind === 'leaf' || H.kind === 'flower' || H.kind === 'bark' || H.kind === 'night') s += `<g class="leaf" data-act="leaf"><path d="M${H.kind === 'bark' ? 160 : 60} 470 C 200 330, 600 300, 960 360 C 900 470, 400 500, ${H.kind === 'bark' ? 160 : 60} 470 Z" fill="${H.kind === 'night' ? '#2e5a3a' : '#6aa84f'}" stroke="${H.kind === 'night' ? '#1a3a24' : '#2e6a2a'}" stroke-width="4"/><path d="M${H.kind === 'bark' ? 180 : 80} 466 C 400 380, 700 360, 950 364" stroke="${H.kind === 'night' ? '#1a3a24' : '#3e7a34'}" stroke-width="4" fill="none"/>${[300, 480, 660, 820].map(x => `<path d="M${x} ${400 - (x - 300) * .06} q 20 -30 60 -40 M${x} ${402 - (x - 300) * .06} q 30 26 70 30" stroke="${H.kind === 'night' ? '#1a3a24' : '#3e7a34'}" stroke-width="2.5" fill="none"/>`).join('')}</g>`;
    return s;
  }

  window.IART = { draw, place, mini, scene };
})();

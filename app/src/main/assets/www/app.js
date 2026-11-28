/* 김레오를 위한 공룡책 - 화면 구성과 상호작용 */
(function () {
  const { S, place: placeOld } = ART;
  const $ = (s, el = document) => el.querySelector(s);
  const stage = $('#stage'), fx = $('#fx');
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const READER = '레오';

  const CATS = window.DINO_CATS, DINOS = window.DINOS;
  const BY = Object.fromEntries(DINOS.map(d => [d.id, d]));
  const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));
  const inCat = (cid) => DINOS.filter(d => d.cat === cid);

  /* ---------- 한국어 조사 ---------- */
  const batchim = (w) => { const m = w.replace(/\s*\(.*\)\s*$/, '').trim(); const c = m.charCodeAt(m.length - 1); return c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 !== 0 : false; };
  const J = (w, a, b) => w + (batchim(w) ? a : b);
  const short = (d) => d.ko.replace(/\s*\(.*\)$/, '');

  /* ---------- 저장 ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('leo.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('leo.' + k, JSON.stringify(v)); } catch (e) { } },
  };
  let stickers = new Set(store.get('stickers', []).filter(id => BY[id]));
  let autoRead = store.get('autoRead', true);

  /* ---------- 읽어주기 ---------- */
  const clean = (t) => t.replace(/<[^>]+>/g, '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{1F1E6}-\u{1F1FF}]/gu, '').replace(/\s+/g, ' ').trim();
  const Speech = {
    speak(text, pitch = 1.05, rate = 0.92) {
      text = clean(text); if (!text) return;
      try { if (window.Android && Android.speak) { Android.speak(text, pitch, rate); return; } } catch (e) { }
      if ('speechSynthesis' in window) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'ko-KR'; u.pitch = Math.min(2, pitch); u.rate = rate; speechSynthesis.speak(u); }
    },
    stop() { try { if (window.Android && Android.stop) { Android.stop(); return; } } catch (e) { } if ('speechSynthesis' in window) speechSynthesis.cancel(); },
  };
  const buzz = () => { try { window.Android && Android.vibrate && Android.vibrate(); } catch (e) { } };

  /* ---------- 효과 ---------- */
  function play(el, cls, ms = 1200) {
    if (!el) return;
    el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls);
    clearTimeout(el['_t_' + cls]); el['_t_' + cls] = setTimeout(() => el.classList.remove(cls), ms);
  }
  const rectOf = (el) => el.getBoundingClientRect();
  function burst(x, y, items, n = 8, { size = 34, spread = 1 } = {}) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'pt'; s.textContent = items[i % items.length];
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', rand(-130, 130) * spread + 'px'); s.style.setProperty('--dy', rand(-190, -50) * spread + 'px');
      s.style.setProperty('--r', rand(-60, 60) + 'deg'); s.style.setProperty('--s', size * rand(0.7, 1.2) + 'px');
      s.style.animationDelay = i * 0.03 + 's';
      fx.appendChild(s); setTimeout(() => s.remove(), 1600);
    }
  }
  function burstAt(el, items, n, opt) { if (!el) return; const r = rectOf(el); burst(r.left + r.width / 2, r.top + r.height / 2, items, n, opt); }
  const anchor = (el) => el.querySelector('.head') || el.querySelector('.neck') || el;
  let bubbleEl = null, bubbleT = 0;
  function bubble(target, text, { pitch = 1.5, rate = 1, speak = true, ms = 3000 } = {}) {
    if (bubbleEl) bubbleEl.remove();
    const r = rectOf(target);
    const b = document.createElement('div'); b.className = 'bubble'; b.textContent = text; fx.appendChild(b);
    const w = b.offsetWidth, h = b.offsetHeight, cx = r.left + r.width * 0.6;
    let left = Math.max(8, Math.min(innerWidth - w - 8, cx - w / 2)), top = r.top - h - 18;
    if (top < 74) { top = Math.max(74, r.top + 6); left = r.right + 14 + w < innerWidth ? r.right + 14 : Math.max(8, r.left - w - 14); b.style.setProperty('--tx', '-999px'); }
    else b.style.setProperty('--tx', Math.max(22, Math.min(w - 22, cx - left)) + 'px');
    b.style.left = left + 'px'; b.style.top = top + 'px';
    bubbleEl = b; clearTimeout(bubbleT);
    bubbleT = setTimeout(() => { b.classList.add('out'); setTimeout(() => b.remove(), 300); if (bubbleEl === b) bubbleEl = null; }, ms);
    if (speak) Speech.speak(text, pitch, rate);
  }
  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; fx.appendChild(d); setTimeout(() => d.remove(), 2500); }
  function shake() { play(stage, 'shake', 520); buzz(); }
  function updateCount() { $('#stickerCount').textContent = `${stickers.size}/${DINOS.length}`; }
  function earn(id) {
    if (stickers.has(id)) return;
    stickers.add(id); store.set('stickers', [...stickers]); updateCount();
    setTimeout(() => {
      toast(`⭐ ${short(BY[id])} 스티커를 모았어요!`); sfx('chime'); play($('#btnBook'), 'a-pop', 600);
      const c = BY[id].cat;
      if (inCat(c).every(d => stickers.has(d.id))) setTimeout(() => { toast(`🏅 ${CAT[c].ko}를 모두 만났어요!`); sfx('fanfare'); }, 2600);
    }, 900);
  }

  /* ---------- 글 만들기 ---------- */
  const fmtW = (w) => w >= 1000 ? `${+(w / 1000).toFixed(1)}톤` : `${w}kg`;
  function sizeText(d) {
    if (d.wt) {
      const w = d.wt; let c;
      if (w <= 5) c = '고양이만큼 가벼웠어요'; else if (w <= 40) c = '강아지만큼 가벼웠어요'; else if (w <= 150) c = '어른 사람만큼 무거웠어요';
      else if (w <= 1200) c = '소만큼 무거웠어요'; else if (w < 4500) c = '하마만큼 무거웠어요';
      else { const n = Math.round(w / 6000); c = n <= 1 ? '코끼리만큼 무거웠어요' : `코끼리 ${n}마리만큼 무거웠어요`; }
      return `몸무게가 ${fmtW(w)}쯤으로 ${c}.`;
    }
    if (d.len) {
      const L = d.len; let c;
      if (L < 1) c = '고양이만큼 작았어요'; else if (L <= 2.5) c = '어른 키만 한 크기였어요';
      else { const n = Math.round(L / 4.5); c = n <= 1 ? '자동차 한 대만큼 길었어요' : `자동차 ${n}대를 줄지어 놓은 만큼 길었어요`; }
      return `몸길이가 ${L}m쯤으로 ${c}.`;
    }
    return '';
  }
  const storyText = (d) => `'${d.meaning}'${batchim(d.meaning.replace(/[()]/g, '')) ? '이라는' : '라는'} 뜻의 이름이에요. ${d.fact} ${sizeText(d)}`;
  const DIETI = { '육식': '🍖', '초식': '🌿', '잡식': '🍽️' };
  function chips(d) {
    const c = [`🕰️ ${d.period}${d.ma ? ' · ' + d.ma : ''}`, `🌍 ${d.found.join(', ')}`, `${DIETI[d.diet] || '❓'} ${d.diet}`];
    if (d.len) c.push(`📏 약 ${d.len}m`);
    if (d.wt) c.push(`⚖️ 약 ${fmtW(d.wt)}`);
    return c;
  }
  const ACTWORD = { thero: '크아앙!', small: '삐익! 나 날쌔지?', sauro: '쿵, 쿵! 내 목 좀 봐!', cera: '내 뿔 멋지지?', stego: '휙휙! 내 꼬리 가시 조심해!', anky: '쿵! 내 꼬리 곤봉이야!', orni: '뿌우~!', pachy: '박치기! 쿵!' };
  function linesFor(d) {
    const nm = short(d);
    const L = [`안녕, ${READER}야! 나는 ${J(nm, '이야', '야')}!`, ACTWORD[d.body.t] || '안녕!'];
    L.push(d.diet === '육식' ? '나는 고기를 먹어!' : d.diet === '초식' ? '나는 식물을 먹어!' : d.diet === '잡식' ? '나는 이것저것 다 먹어!' : '내가 뭘 먹었는지는 아직 몰라!');
    if (d.len) L.push(`내 몸길이는 ${d.len}m나 돼!`);
    L.push(`내 화석은 ${d.found[0]}에서 발견됐어!`);
    return L;
  }

  /* ---------- 공룡 몸짓 ---------- */
  function actDino(el, d, i) {
    const t = d.body.t, head = el.querySelector('.head'), tail = el.querySelector('.tail');
    const big = (d.len || 3) >= 8;
    if (i === 0) { play(el, 'a-jump', 700); sfx(t === 'small' || (d.len && d.len < 3) ? 'peep' : 'smallRoar'); burstAt(head || el, ['💛', '✨'], 6); return; }
    switch (t) {
      case 'thero': play(head, 'a-roar', 1000); play(el.querySelector('.jaw'), 'a-jaw', 1000); sfx(big ? 'roar' : 'smallRoar'); if (big) shake(); burstAt(head, ['💨', '❗'], 5); break;
      case 'small': play(el, 'a-jump', 700); el.querySelectorAll('.wing').forEach(w => play(w, 'a-flap', 900)); sfx('flap'); setTimeout(() => sfx('peep'), 200); burstAt(el, ['🪶', '✨'], 6); break;
      case 'sauro': play(el.querySelector('.neck'), 'a-raise', 1600); sfx('stomp'); setTimeout(shake, 300); burstAt(el.querySelector('.neck'), ['🍃', '🌿'], 6); break;
      case 'cera': play(head, 'a-charge', 900); sfx('smallRoar'); setTimeout(() => { sfx('thump'); burstAt(head, ['💨', '💥'], 5); }, 350); break;
      case 'stego': play(tail, 'a-swish', 900); el.querySelectorAll('.plates').forEach(p => play(p, 'a-pop', 500)); sfx('whoosh'); break;
      case 'anky': play(tail, 'a-swish', 900); sfx('whoosh'); setTimeout(() => { sfx('thump'); shake(); burstAt(tail, ['💥', '💫'], 6); }, 300); break;
      case 'orni': play(head, 'a-lift', 1000); if (d.body.crest && !['small'].includes(d.body.crest)) { sfx('trumpet', i % 8); burstAt(head, ['🎵', '🎶'], 6); } else { sfx('munch'); burstAt(head, ['🌿', '🍃'], 5); } break;
      case 'pachy': play(el, 'a-butt', 900); sfx('whoosh'); setTimeout(() => { sfx('thump'); shake(); burstAt(head, ['💫', '⭐'], 6); }, 400); break;
    }
  }

  /* ---------- 장면 ---------- */
  const W = (inner) => `<svg viewBox="0 0 1000 460" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);

  /* ---------- 페이지 종류 ---------- */
  const PAGES = {
    cover: {
      ground: '#7d9a4e', handTarget: '[data-act=bigegg]', handX: .6, handY: .45,
      read: () => `김레오를 위한 공룡책. ${READER}의 공룡 대탐험! 커다란 알을 톡톡 눌러 보세요.`,
      html: () => ({
        scene: DART.scene('forest', 3) + placeOld('kongi', 500 - 97 * 1.25, 428, 1.25, { act: 'kongi', cls: 'hidden-kongi' }) + S.bigEgg(500, 428),
        panel: `<div class="panel cover-panel"><div class="title">김레오를 위한 공룡책</div>
          <div class="sub" data-sub>레오의 공룡 대탐험 · 공룡 친구 100마리 🦕 알을 톡톡 눌러 보세요!</div>
          <div class="btnrow"><button class="bigbtn" data-nav="map">탐험 시작 ▶</button></div></div>`,
      }),
      acts: {
        bigegg(el, e, ctx) {
          ctx.egg = (ctx.egg || 0) + 1;
          const crack = el.querySelector('.crack');
          if (ctx.egg < 3) {
            play(el, 'a-wobble', 650); sfx('crack'); buzz(); crack.style.opacity = 1; if (ctx.egg === 2) crack.setAttribute('stroke-width', '6');
            burst(e.clientX, e.clientY, ['✨', '💥'], 5);
            $('[data-sub]', ctx.page).textContent = ctx.egg === 1 ? '알이 움직여요! 한 번 더 톡톡! 🥚' : '거의 다 됐어요! 한 번 더!';
          } else if (ctx.egg === 3) {
            el.querySelector('.egg-top').classList.add('off'); sfx('hatch');
            const k = ctx.page.querySelector('.hidden-kongi'); k.classList.add('born');
            setTimeout(() => k.classList.remove('hidden-kongi', 'born'), 850);
            burstAt(el, ['✨', '⭐', '🎉', '💛'], 16);
            setTimeout(() => bubble(anchor(k), `안녕, ${READER}야! 나는 아기 공룡 콩이야. 같이 공룡 친구 100마리를 만나러 가자!`, { pitch: 1.7, ms: 5000 }), 700);
            $('[data-sub]', ctx.page).textContent = '콩이가 태어났어요! 탐험을 시작해 볼까요? 💛';
            ctx.page.querySelector('[data-nav]').classList.add('glow');
          } else { play(el, 'a-wobble', 650); sfx('pop'); }
        },
        kongi(el, e, ctx) {
          ctx.k = (ctx.k || 0) + 1; play(el, 'a-jump', 700); sfx('peep'); burstAt(el, ['💛', '✨'], 6);
          bubble(anchor(el), [`${READER}야, 공룡 좋아해?`, '나랑 공룡 탐험 가자!', '‘탐험 시작’을 눌러 봐!'][ctx.k % 3], { pitch: 1.7 });
        },
      },
    },
    map: {
      ground: '#a9b25e', noHand: true,
      read: () => `${READER}야, 어떤 공룡을 만나러 갈까? 보고 싶은 공룡 무리를 눌러 보세요.`,
      html: () => ({
        scene: DART.scene('plains', 11) + `<rect x="-400" y="-200" width="1800" height="900" fill="#fff" opacity=".25"/>`,
        extra: `<div class="mapgrid">${CATS.map(c => { const all = inCat(c.id), got = all.filter(d => stickers.has(d.id)).length; return `<button class="catcard" data-cat="${c.id}" style="--cc:${c.color}">${DART.mini(BY[c.rep])}<b>${c.emoji} ${c.ko}</b><small>⭐ ${got} / ${all.length}</small></button>`; }).join('')}</div>`,
        panel: `<div class="panel"><div class="badge" style="--accent:#FFE49A">${placeMini()}<div class="nick">탐험 지도</div><div class="name">공룡 100마리</div></div>
          <div class="body"><p class="story">${READER}야, 어떤 공룡을 만나러 갈까? 보고 싶은 공룡 무리를 눌러 보세요!</p>
          <div class="btnrow left"><button class="bigbtn" data-nav="quiz">🎯 공룡 퀴즈</button><button class="bigbtn pink" data-cmd="book">⭐ 공룡 도감</button></div>
          <div class="credit">자료: 런던 자연사박물관 Dino Directory, Paleobiology Database</div></div></div>`,
      }),
    },
    catIntro: {
      read: (p) => `${p.cat.ko}. ${p.cat.intro} 이 무리에는 공룡 ${inCat(p.cat.id).length}마리가 있어요.`,
      html: (p) => {
        const list = inCat(p.cat.id), rep = BY[p.cat.rep], others = list.filter(d => d !== rep).slice(0, 2);
        const hab = rep.hab;
        return {
          ground: '#8a9a50',
          scene: DART.scene(hab, hash(p.cat.id)) + (others[0] ? DART.place(others[0], 210, 410, 330, 200, 'mini0') : '') + (others[1] ? DART.place(others[1], 800, 410, 330, 200, 'mini1') : '') + DART.place(rep, 500, 428, 520, 300),
          panel: `<div class="panel"><div class="badge" style="--accent:${p.cat.color}"><div class="bigemoji">${p.cat.emoji}</div><div class="nick">${p.cat.ko}</div><div class="name">${list.length}마리</div></div>
            <div class="body"><p class="story">${p.cat.intro}</p><p class="story small">이 무리에는 공룡 ${list.length}마리가 있어요. ▶ 화살표를 눌러 한 마리씩 만나 볼까?</p></div>
            <button class="readbtn" data-read aria-label="읽어주기">🔊</button></div>`,
        };
      },
      main: (p) => BY[p.cat.rep],
    },
    dino: {
      read: (p) => { const d = p.dino; return `${short(d)}. ${READER}야, 이 친구는 ${J(short(d), '이야', '야')}. ${storyText(d)}`; },
      html: (p) => {
        const d = p.dino;
        return {
          ground: '#8a9a50',
          scene: DART.scene(d.hab, hash(d.id)) + DART.place(d, 500, 428, 660, 350),
          panel: `<div class="panel"><div class="badge" style="--accent:${CAT[d.cat].color}">${DART.mini(d)}<div class="nick ${short(d).length > 6 ? 'long' : ''}">${short(d)}</div><div class="name">${d.en}</div></div>
            <div class="body"><p class="story">${storyText(d)}</p><div class="chips">${chips(d).map(c => `<span class="chip">${c}</span>`).join('')}</div></div>
            <button class="readbtn" data-read aria-label="읽어주기">🔊</button></div>`,
        };
      },
      main: (p) => p.dino,
    },
    catEnd: {
      noHand: true,
      read: (p) => { const l = inCat(p.cat.id), g = l.filter(d => stickers.has(d.id)).length; return `${p.cat.ko} 탐험 끝! ${READER}는 ${l.length}마리 가운데 ${g}마리를 만났어요.`; },
      html: (p) => {
        const l = inCat(p.cat.id), g = l.filter(d => stickers.has(d.id)).length;
        const i = CATS.indexOf(p.cat), next = CATS[(i + 1) % CATS.length];
        return {
          ground: '#8a9a50',
          scene: DART.scene('plains', hash(p.cat.id) + 5) + `<rect x="-400" y="-200" width="1800" height="900" fill="#fff" opacity=".3"/>`,
          extra: `<div class="endgrid">${l.map(d => `<button class="ecard ${stickers.has(d.id) ? '' : 'locked'}" data-open="${d.id}">${DART.mini(d)}<span>${stickers.has(d.id) ? short(d) : '???'}</span></button>`).join('')}</div>`,
          panel: `<div class="panel end-panel"><p class="story">🏅 ${p.cat.ko} 탐험 끝! ${READER}는 ${l.length}마리 가운데 <b>${g}마리</b>를 만났어요.${g < l.length ? ' 아직 못 만난 친구(???)를 눌러 보세요!' : ' 모두 만났어요, 최고!'}</p>
            <div class="btnrow"><button class="bigbtn" data-catgo="${next.id}">다음: ${next.emoji} ${next.ko} ▶</button><button class="bigbtn alt" data-nav="map">🗺️ 탐험 지도</button></div></div>`,
        };
      },
    },
    quiz: {
      ground: '#a9b25e', noHand: true, noAutoRead: true,
      html: () => ({
        scene: DART.scene('plains', 21),
        extra: `<div class="cards"></div>`,
        panel: `<div class="panel"><div class="badge" style="--accent:#FFD93D"><div class="bigemoji">🎯</div><div class="nick">퀴즈</div><div class="name">레오의 공룡 퀴즈</div></div><div class="body"></div><button class="readbtn" data-read aria-label="문제 읽기">🔊</button></div>`,
      }),
      enter(ctx) { quizStart(ctx); },
      read: (p, ctx) => ctx.q ? ctx.q.q : '',
    },
  };
  function placeMini() { return `<div class="bigemoji">🗺️</div>`; }

  /* ---------- 일반 소품 반응 ---------- */
  const GEN = {
    sun(el) { play(el, 'a-pop', 500); sfx('sparkle'); burstAt(el, ['✨', '☀️', '🌟'], 8); },
    cloud(el) { sfx('pop'); burstAt(el, ['💧', '💧', '☁️'], 6, { spread: 0.6 }); },
    fern(el, e) { play(el, 'a-wobble', 650); sfx('pop'); burst(e.clientX, e.clientY, ['🌿', '🍃'], 5); },
    bush(el, e) { play(el, 'a-wobble', 650); sfx('pop'); burst(e.clientX, e.clientY, ['🍃', '🌼', '🍃'], 6); },
    tree(el, e) { play(el, 'a-wobble', 650); sfx('whoosh'); burst(e.clientX, e.clientY, ['🍃', '🌲', '🍃'], 7); },
    rock(el, e) { play(el, 'a-wobble', 650); sfx('thump'); burst(e.clientX, e.clientY, ['💫'], 3); },
    sea(el, e) { sfx('splash'); burst(e.clientX, e.clientY, ['🐟', '💦', '💦'], 7); },
  };

  /* ---------- 덱(페이지 묶음)과 이동 ---------- */
  let deck = [], idx = -1, cur = null, busy = false, deckName = '';
  function deckFor(name, catId) {
    if (name === 'cover') return [{ type: 'cover' }];
    if (name === 'map') return [{ type: 'map' }];
    if (name === 'quiz') return [{ type: 'quiz' }];
    const c = CAT[catId];
    return [{ type: 'catIntro', cat: c }, ...inCat(catId).map(d => ({ type: 'dino', dino: d })), { type: 'catEnd', cat: c }];
  }
  function openDeck(name, catId, start = 0, dir = 1) {
    deck = deckFor(name, catId); deckName = name === 'cat' ? catId : name; idx = -1;
    show(start, dir);
  }
  function render(p) {
    const T = PAGES[p.type], h = T.html(p);
    const el = document.createElement('div');
    el.className = 'page';
    el.style.setProperty('--ground', h.ground || T.ground || '#8a9a50');
    el.innerHTML = `<div class="scene">${W(h.scene)}${h.extra || ''}</div>${h.panel}`;
    el._ctx = { page: el, p, taps: 0 };
    return el;
  }
  function readPage() {
    const p = deck[idx], T = PAGES[p.type];
    const t = T.read ? T.read(p, cur._ctx) : '';
    if (t) Speech.speak(t, 1.05, 0.92);
  }
  function show(i, dir) {
    if (i < 0 || i >= deck.length || i === idx) return;
    busy = true; setTimeout(() => (busy = false), 450);
    Speech.stop(); removeHand(); if (bubbleEl) { bubbleEl.remove(); bubbleEl = null; }
    const first = !cur;
    const el = render(deck[i]);
    if (cur) {
      sfx('page'); el.classList.add(dir > 0 ? 'in-r' : 'in-l');
      const old = cur; old.classList.add(dir > 0 ? 'out-l' : 'out-r'); setTimeout(() => old.remove(), 560);
    }
    stage.appendChild(el); cur = el; idx = i; updateNav();
    const p = deck[i], T = PAGES[p.type];
    setTimeout(() => {
      if (cur !== el) return;
      el.classList.remove('in-r', 'in-l');
      T.enter && T.enter(el._ctx);
      if (!T.noHand) placeHand();
      if (autoRead && !T.noAutoRead) readPage();
    }, first ? 350 : 600);
  }
  function go(i, dir) { if (busy) return; show(i, dir === undefined ? (i > idx ? 1 : -1) : dir); }
  function updateNav() {
    const inCatDeck = !['cover', 'map', 'quiz'].includes(deckName);
    $('#prev').classList.toggle('hide', !inCatDeck || idx <= 0);
    $('#next').classList.toggle('hide', !inCatDeck || idx >= deck.length - 1);
    const pill = $('#progress');
    if (inCatDeck) { const c = CAT[deckName]; pill.style.display = ''; pill.textContent = `${c.emoji} ${c.ko} · ${idx === 0 ? '시작' : idx === deck.length - 1 ? '끝' : `${idx} / ${deck.length - 2}`}`; }
    else pill.style.display = 'none';
  }

  /* ---------- 손가락 힌트 ---------- */
  let handEl = null;
  function removeHand() { if (handEl) { handEl.remove(); handEl = null; } }
  function placeHand() {
    removeHand();
    if (!cur || cur._ctx.touched) return;
    const T = PAGES[deck[idx].type];
    const t = cur.querySelector(T.handTarget || '[data-act=main]');
    if (!t) return;
    const r = rectOf(t);
    handEl = document.createElement('div'); handEl.className = 'hand'; handEl.textContent = '👆';
    handEl.style.left = r.left + r.width * (T.handX || 0.5) + 'px'; handEl.style.top = r.top + r.height * (T.handY || 0.55) + 'px';
    fx.appendChild(handEl);
  }

  /* ---------- 퀴즈 ---------- */
  const QT = [
    { q: '고기를 먹는 육식 공룡은 누구일까요?', ok: d => d.diet === '육식', no: d => d.diet === '초식' },
    { q: '머리에 뿔과 프릴이 있는 뿔 공룡은 누구일까요?', ok: d => d.body.t === 'cera' && (d.body.brow || d.body.nose || d.body.boss), no: d => !['cera', 'korea'].includes(d.cat) },
    { q: '목이 아주 긴 공룡은 누구일까요?', ok: d => d.cat === 'sauro' && !d.body.pro, no: d => ['carn', 'cera', 'armor', 'pachy'].includes(d.cat) },
    { q: '골판이나 갑옷으로 몸을 지킨 공룡은 누구일까요?', ok: d => d.cat === 'armor', no: d => ['carn', 'feath', 'sauro', 'orni'].includes(d.cat) },
    { q: '몸에 깃털이 있었던 공룡은 누구일까요?', ok: d => d.cat === 'feath' && !['slender', 'mimic'].includes(d.body.kind), no: d => ['sauro', 'cera', 'armor', 'pachy'].includes(d.cat) },
    { q: '머리뼈가 두꺼운 박치기 공룡은 누구일까요?', ok: d => d.cat === 'pachy', no: d => ['sauro', 'cera', 'armor', 'carn'].includes(d.cat) },
    { q: '오리처럼 넓적한 주둥이를 가진 공룡은 누구일까요?', ok: d => d.body.t === 'orni' && d.body.head === 'duck', no: d => ['carn', 'cera', 'armor', 'sauro'].includes(d.cat) },
    { q: '우리나라에서 발견된 공룡은 누구일까요?', ok: d => d.cat === 'korea', no: d => d.cat !== 'korea' && !d.found.includes('중국') },
    { q: '이 중에서 몸길이가 가장 긴 공룡은 누구일까요?', longest: 1 },
  ];
  const QN = 5;
  function makeQ(t) {
    if (t.longest) {
      for (let k = 0; k < 50; k++) {
        const c = shuffle(DINOS.filter(d => d.len)).slice(0, 3).sort((a, b) => b.len - a.len);
        if (c[0].len >= c[1].len * 1.6) return { q: t.q, a: c[0].id, choices: shuffle(c.map(d => d.id)) };
      }
    }
    const a = pick(DINOS.filter(t.ok)), o = shuffle(DINOS.filter(t.no)).slice(0, 2);
    return { q: t.q, a: a.id, choices: shuffle([a.id, ...o.map(d => d.id)]) };
  }
  function quizStart(ctx) { ctx.order = shuffle(QT).slice(0, QN).map(makeQ); ctx.qi = 0; ctx.score = 0; showQ(ctx); }
  function showQ(ctx) {
    const q = ctx.q = ctx.order[ctx.qi];
    ctx.page.querySelector('.cards').innerHTML = q.choices.map((k, j) => `<button class="qcard" data-k="${k}" style="animation-delay:${j * 0.08}s">${DART.mini(BY[k])}<span>${short(BY[k])}</span></button>`).join('');
    ctx.page.querySelector('.body').innerHTML = `<div class="progress">문제 ${ctx.qi + 1} / ${QN} · ⭐ ${ctx.score}</div><p class="story">${q.q}</p>`;
    ctx.locked = false; ctx.tries = 0;
    setTimeout(() => { if (cur === ctx.page) Speech.speak(q.q, 1.1, 0.92); }, 300);
  }
  function quizDone(ctx) {
    ctx.q = null;
    ctx.page.querySelector('.cards').innerHTML = `<div class="qcard right" style="max-width:440px;aspect-ratio:auto;padding:24px 40px"><div style="font-size:min(110px,18vh)">🏆</div><span>공룡 박사 ${READER}! ⭐ ${ctx.score} / ${QN}</span></div>`;
    ctx.page.querySelector('.body').innerHTML = `<p class="story">참 잘했어요, ${READER}야! 이제 공룡 박사가 되었어요!</p>
      <div class="btnrow left"><button class="bigbtn" data-cmd="quiz">🔁 다시 풀기</button><button class="bigbtn alt" data-nav="map">🗺️ 탐험 지도</button></div>`;
    sfx('fanfare'); burst(innerWidth / 2, innerHeight / 2.6, ['🎉', '⭐', '✨', '🦕', '🦖', '💛'], 28, { spread: 1.6 });
    Speech.speak(`참 잘했어요, ${READER}야! 이제 공룡 박사가 되었어요!`, 1.2, 0.95);
  }
  function quizAnswer(card) {
    const ctx = cur._ctx; if (ctx.locked || !ctx.q) return;
    const q = ctx.q, d = BY[card.dataset.k];
    if (card.dataset.k === q.a) {
      ctx.locked = true; card.classList.add('right'); sfx('correct'); buzz();
      if (ctx.tries === 0) ctx.score++;
      burstAt(card, ['🎉', '⭐', '✨', '💛'], 14);
      Speech.speak(`딩동댕! ${J(short(d), '이에요', '예요')}!`, 1.3, 1);
      setTimeout(() => { if (cur !== ctx.page) return; ctx.qi++; ctx.qi < ctx.order.length ? showQ(ctx) : quizDone(ctx); }, 2000);
    } else {
      ctx.tries++; play(card, 'wrong', 600); sfx('wrong');
      Speech.speak(`${J(short(d), '은', '는')} 아니에요. 다시 골라 볼까?`, 1.2, 1);
    }
  }

  /* ---------- 터치 ---------- */
  let down = null, lastSwipe = 0;
  stage.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; unlockAudio(); });
  stage.addEventListener('pointerup', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
    const inCatDeck = !['cover', 'map', 'quiz'].includes(deckName);
    if (inCatDeck && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) { lastSwipe = Date.now(); go(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); return; }
    if (Math.hypot(dx, dy) > 25) return;
    const t = e.target.closest && e.target.closest('[data-act]');
    if (!t || !cur || !cur.contains(t)) return;
    const p = deck[idx], T = PAGES[p.type], ctx = cur._ctx, act = t.dataset.act;
    ctx.touched = true; removeHand();
    if (act === 'main' && T.main) {
      const d = T.main(p), i = ctx.taps++;
      actDino(t, d, i);
      const L = linesFor(d);
      setTimeout(() => bubble(anchor(t), L[i % L.length], { pitch: d.body.t === 'thero' ? 1.0 : d.body.t === 'small' ? 1.6 : 1.3 }), 120);
      earn(d.id); buzz();
    } else if (act.startsWith('mini')) {
      play(t, 'a-jump', 700); sfx('peep');
    } else if (T.acts && T.acts[act]) T.acts[act](t, e, ctx);
    else if (GEN[act]) GEN[act](t, e, ctx);
  });
  stage.addEventListener('click', (e) => {
    if (Date.now() - lastSwipe < 400) return;
    const b = e.target.closest('button'); if (!b) return;
    unlockAudio();
    if (b.hasAttribute('data-read')) { sfx('pop'); play(b, 'a-pop', 500); readPage(); }
    else if (b.dataset.nav) { sfx('pop'); openDeck(b.dataset.nav, null, 0, 1); }
    else if (b.dataset.cat) { sfx('pop'); openDeck('cat', b.dataset.cat, 0, 1); }
    else if (b.dataset.catgo) { sfx('pop'); openDeck('cat', b.dataset.catgo, 0, 1); }
    else if (b.dataset.open) { sfx('pop'); openDino(b.dataset.open); }
    else if (b.dataset.cmd === 'book') openBook();
    else if (b.dataset.cmd === 'quiz') { sfx('pop'); quizStart(cur._ctx); }
    else if (b.classList.contains('qcard') && b.dataset.k) quizAnswer(b);
  });
  function openDino(id) { const d = BY[id]; const list = inCat(d.cat); openDeck('cat', d.cat, list.indexOf(d) + 1, 1); }

  $('#prev').addEventListener('click', () => { unlockAudio(); go(idx - 1, -1); });
  $('#next').addEventListener('click', () => { unlockAudio(); go(idx + 1, 1); });
  $('#btnHome').addEventListener('click', () => { unlockAudio(); openDeck('cover', null, 0, -1); });
  $('#btnMap').addEventListener('click', () => { unlockAudio(); openDeck('map', null, 0, -1); });
  $('#btnBook').addEventListener('click', () => { unlockAudio(); openBook(); });
  const readBtn = $('#btnRead');
  const setReadIcon = () => { readBtn.textContent = autoRead ? '🔊' : '🔇'; };
  readBtn.addEventListener('click', () => {
    unlockAudio(); autoRead = !autoRead; store.set('autoRead', autoRead); setReadIcon(); sfx('pop');
    if (autoRead) { toast('🔊 읽어주기 켰어요'); readPage(); } else { Speech.stop(); toast('🔇 읽어주기 껐어요'); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(idx + 1, 1); if (e.key === 'ArrowLeft') go(idx - 1, -1); });
  window.addEventListener('resize', () => { if (handEl) placeHand(); });

  /* ---------- 공룡 도감 ---------- */
  function openBook(tab) {
    let o = $('.overlay');
    if (!o) { sfx('pop'); o = document.createElement('div'); o.className = 'overlay'; document.body.appendChild(o); Speech.speak(`${READER}의 공룡 도감! 공룡 ${stickers.size}마리를 만났어요.`, 1.15, 0.95); }
    tab = tab || (deck[idx] && deck[idx].dino ? deck[idx].dino.cat : deck[idx] && deck[idx].cat ? deck[idx].cat.id : CATS[0].id);
    const list = inCat(tab);
    o.innerHTML = `<div class="book"><h2>⭐ ${READER}의 공룡 도감 <small>(${stickers.size} / ${DINOS.length})</small></h2>
      <div class="tabs">${CATS.map(c => `<button class="tab ${c.id === tab ? 'on' : ''}" data-tab="${c.id}" style="--cc:${c.color}">${c.emoji} ${c.ko} <small>${inCat(c.id).filter(d => stickers.has(d.id)).length}/${inCat(c.id).length}</small></button>`).join('')}</div>
      <div class="grid">${list.map(d => `<div class="card ${stickers.has(d.id) ? '' : 'locked'}" data-k="${d.id}">${DART.mini(d)}<span>${stickers.has(d.id) ? short(d) : '???'}</span></div>`).join('')}</div>
      <button class="bigbtn" data-close>닫기</button></div>`;
    o.onclick = (e) => {
      const tb = e.target.closest('[data-tab]'); if (tb) { sfx('pop'); openBook(tb.dataset.tab); return; }
      const c = e.target.closest('.card');
      if (c) { o.remove(); sfx('pop'); openDino(c.dataset.k); return; }
      if (e.target.closest('[data-close]') || e.target === o) { o.remove(); sfx('pop'); }
    };
  }

  window.goBack = function () {
    const o = $('.overlay'); if (o) { o.remove(); return true; }
    const inCatDeck = !['cover', 'map', 'quiz'].includes(deckName);
    if (inCatDeck && idx > 0) { go(idx - 1, -1); return true; }
    if (inCatDeck || deckName === 'quiz') { openDeck('map', null, 0, -1); return true; }
    if (deckName === 'map') { openDeck('cover', null, 0, -1); return true; }
    return false;
  };

  setReadIcon(); updateCount();
  const start = () => openDeck('cover');
  if (document.fonts && document.fonts.load) document.fonts.load('20px Jua').then(start, start); else start();
})();

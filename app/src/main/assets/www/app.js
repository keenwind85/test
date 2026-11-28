/* 김레오가 좋아하는 게임들 - 공통 엔진 (시리즈는 packs/*.js 에서 등록) */
(function () {
  const { S, place: placeOld } = ART;
  const $ = (s, el = document) => el.querySelector(s);
  const stage = $('#stage'), fx = $('#fx');
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const READER = '레오';
  const PACKS = window.PACKS;
  const PACK = Object.fromEntries(PACKS.map(p => [p.id, p]));
  const SOON = [{ emoji: '🌱', ko: '식물', title: '식물 대탐험', color: '#7CB518' }];
  let PK = PACKS[0];

  /* ---------- 한국어 조사 ---------- */
  const batchim = (w) => { const m = w.replace(/\s*\(.*\)\s*$/, '').trim(); const c = m.charCodeAt(m.length - 1); return c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 !== 0 : false; };
  const J = (w, a, b) => w + (batchim(w) ? a : b);

  /* ---------- 저장 (시리즈마다 따로) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('leo.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('leo.' + k, JSON.stringify(v)); } catch (e) { } },
  };
  const STK = {};
  PACKS.forEach(p => { STK[p.id] = new Set(store.get('stickers.' + p.id, p.id === 'dino' ? store.get('stickers', []) : []).filter(id => p.items.some(d => d.id === id))); });
  let autoRead = store.get('autoRead', true);
  const got = (p, id) => STK[p.id].has(id);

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
  window.FX = { play, burst, burstAt, shake, J, batchim, bubble, buzz };

  const inCat = (p, cid) => p.items.filter(d => d.cat === cid);
  const byId = (p, id) => p.items.find(d => d.id === id);
  const catOf = (p, cid) => p.cats.find(c => c.id === cid);
  function updateCount() {
    const onHome = ['cover', 'hub'].includes(deckName);
    $('#btnBook').style.display = onHome ? 'none' : '';
    $('#btnMap').style.display = onHome ? 'none' : '';
    $('#stickerCount').textContent = `${STK[PK.id].size}/${PK.items.length}`;
  }
  function earn(p, id) {
    if (got(p, id)) return;
    STK[p.id].add(id); store.set('stickers.' + p.id, [...STK[p.id]]); updateCount();
    setTimeout(() => {
      toast(`⭐ ${p.short(byId(p, id))} 스티커를 모았어요!`); sfx('chime'); play($('#btnBook'), 'a-pop', 600);
      const c = byId(p, id).cat;
      if (inCat(p, c).every(d => got(p, d.id))) setTimeout(() => { toast(`🏅 ${catOf(p, c).ko}를 모두 만났어요!`); sfx('fanfare'); }, 2600);
    }, 900);
  }

  /* ---------- 장면 ---------- */
  const W = (inner) => `<svg viewBox="0 0 1000 460" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);

  /* ---------- 페이지 종류 ---------- */
  const PAGES = {
    cover: {
      ground: '#7d9a4e', handTarget: '[data-act=bigegg]', handX: .6, handY: .45,
      read: () => `김레오가 좋아하는 게임들! 커다란 알을 톡톡 눌러 보세요.`,
      html: () => ({
        scene: DART.scene('forest', 3) + placeOld('kongi', 500 - 97 * 1.25, 428, 1.25, { act: 'kongi', cls: 'hidden-kongi' }) + S.bigEgg(500, 428),
        panel: `<div class="panel cover-panel"><div class="title">김레오가 좋아하는 게임들</div>
          <div class="sub" data-sub>공룡 · 곤충 · 바다생물 친구들을 만나러 가요! 알을 톡톡 눌러 보세요 🥚</div>
          <div class="btnrow"><button class="bigbtn" data-nav="hub">시작하기 ▶</button></div></div>`,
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
            setTimeout(() => bubble(anchor(k), `안녕, ${READER}야! 나는 콩이야. 공룡, 곤충, 바다 친구들을 만나러 같이 가자!`, { pitch: 1.7, ms: 5000 }), 700);
            $('[data-sub]', ctx.page).textContent = '콩이가 태어났어요! 시작해 볼까요? 💛';
            ctx.page.querySelector('[data-nav]').classList.add('glow');
          } else { play(el, 'a-wobble', 650); sfx('pop'); }
        },
        kongi(el, e, ctx) {
          ctx.k = (ctx.k || 0) + 1; play(el, 'a-jump', 700); sfx('peep'); burstAt(el, ['💛', '✨'], 6);
          bubble(anchor(el), [`${READER}야, 뭐 하고 놀까?`, '공룡? 곤충? 바다 친구?', '‘시작하기’를 눌러 봐!'][ctx.k % 3], { pitch: 1.7 });
        },
      },
    },
    hub: {
      ground: '#a9b25e', noHand: true,
      read: () => `${READER}야, 오늘은 뭐 하고 놀까? 보고 싶은 친구들을 골라 보세요!`,
      html: () => ({
        scene: DART.scene('plains', 5) + `<rect x="-400" y="-200" width="1800" height="900" fill="#fff" opacity=".2"/>`,
        extra: `<div class="hubgrid">${PACKS.map(p => `<button class="hubcard" data-pack="${p.id}" style="--cc:${p.color}">${p.mini(byId(p, p.cats[0].rep))}<b>${p.emoji} ${p.title}</b><small>⭐ ${STK[p.id].size} / ${p.items.length}${p.unit}</small></button>`).join('')}
          ${SOON.map(s => `<button class="hubcard soon" data-soon="${s.ko}" style="--cc:${s.color}"><div class="bigemoji">${s.emoji}</div><b>${s.title}</b><small>준비 중이에요</small></button>`).join('')}</div>`,
        panel: `<div class="panel"><div class="badge" style="--accent:#FFE49A"><div class="bigemoji">🎮</div><div class="nick">게임 고르기</div><div class="name">레오가 좋아하는 게임들</div></div>
          <div class="body"><p class="story">${READER}야, 오늘은 뭐 하고 놀까? 보고 싶은 친구들을 골라 보세요!</p>
          <p class="story small">친구를 처음 누르면 스티커를 모을 수 있어요. ⭐</p></div></div>`,
      }),
    },
    map: {
      noHand: true,
      read: () => PK.mapText(READER),
      html: () => ({
        ground: '#a9b25e',
        scene: PK.scene(PK.bg, 11) + `<rect x="-400" y="-200" width="1800" height="900" fill="#fff" opacity=".25"/>`,
        extra: `<div class="mapgrid" style="--n:${PK.cats.length}">${PK.cats.map(c => { const all = inCat(PK, c.id), g = all.filter(d => got(PK, d.id)).length; return `<button class="catcard" data-cat="${c.id}" style="--cc:${c.color}">${PK.mini(byId(PK, c.rep))}<b>${c.emoji} ${c.ko}</b><small>⭐ ${g} / ${all.length}</small></button>`; }).join('')}</div>`,
        panel: `<div class="panel"><div class="badge" style="--accent:#FFE49A"><div class="bigemoji">${PK.emoji}</div><div class="nick">${PK.title}</div><div class="name">${PK.items.length}${PK.unit}</div></div>
          <div class="body"><p class="story">${PK.mapText(READER)}</p>
          <div class="btnrow left"><button class="bigbtn" data-nav="quiz">🎯 퀴즈</button><button class="bigbtn pink" data-cmd="book">⭐ 도감</button><button class="bigbtn alt" data-nav="hub">🎮 다른 게임</button></div>
          <div class="credit">${PK.credit}</div></div></div>`,
      }),
    },
    catIntro: {
      read: (p) => `${p.cat.ko}. ${p.cat.intro} 이 무리에는 친구 ${inCat(PK, p.cat.id).length}${PK.unit}가 있어요.`,
      html: (p) => {
        const list = inCat(PK, p.cat.id);
        return {
          ground: '#8a9a50',
          scene: PK.catScene(p.cat, hash(p.cat.id)),
          panel: `<div class="panel"><div class="badge" style="--accent:${p.cat.color}"><div class="bigemoji">${p.cat.emoji}</div><div class="nick">${p.cat.ko}</div><div class="name">${list.length}${PK.unit}</div></div>
            <div class="body"><p class="story">${p.cat.intro}</p><p class="story small">이 무리에는 친구 ${list.length}${PK.unit}가 있어요. ▶ 화살표를 눌러 하나씩 만나 볼까?</p></div>
            <button class="readbtn" data-read aria-label="읽어주기">🔊</button></div>`,
        };
      },
      main: (p) => byId(PK, p.cat.rep),
    },
    item: {
      read: (p) => PK.read(p.item, READER),
      html: (p) => {
        const d = p.item, nm = PK.short(d);
        return {
          ground: '#8a9a50',
          scene: PK.sceneFor(d, hash(d.id)),
          panel: `<div class="panel"><div class="badge" style="--accent:${catOf(PK, d.cat).color}">${PK.mini(d)}<div class="nick ${nm.length > 6 ? 'long' : ''}">${nm}</div><div class="name">${PK.sub(d)}</div></div>
            <div class="body"><p class="story">${PK.story(d)}</p><div class="chips">${PK.chips(d).map(c => `<span class="chip">${c}</span>`).join('')}</div></div>
            <button class="readbtn" data-read aria-label="읽어주기">🔊</button></div>`,
        };
      },
      main: (p) => p.item,
    },
    catEnd: {
      noHand: true,
      read: (p) => { const l = inCat(PK, p.cat.id), g = l.filter(d => got(PK, d.id)).length; return `${p.cat.ko} 탐험 끝! ${READER}는 ${l.length}${PK.unit} 가운데 ${g}${PK.unit}를 만났어요.`; },
      html: (p) => {
        const l = inCat(PK, p.cat.id), g = l.filter(d => got(PK, d.id)).length;
        const i = PK.cats.indexOf(p.cat), next = PK.cats[(i + 1) % PK.cats.length];
        return {
          ground: '#8a9a50',
          scene: PK.scene(PK.bg, hash(p.cat.id) + 5) + `<rect x="-400" y="-200" width="1800" height="900" fill="#fff" opacity=".3"/>`,
          extra: `<div class="endgrid">${l.map(d => `<button class="ecard ${got(PK, d.id) ? '' : 'locked'}" data-open="${d.id}">${PK.mini(d)}<span>${got(PK, d.id) ? PK.short(d) : '???'}</span></button>`).join('')}</div>`,
          panel: `<div class="panel end-panel"><p class="story">🏅 ${p.cat.ko} 탐험 끝! ${READER}는 ${l.length}${PK.unit} 가운데 <b>${g}${PK.unit}</b>를 만났어요.${g < l.length ? ' 아직 못 만난 친구(???)를 눌러 보세요!' : ' 모두 만났어요, 최고!'}</p>
            <div class="btnrow"><button class="bigbtn" data-catgo="${next.id}">다음: ${next.emoji} ${next.ko} ▶</button><button class="bigbtn alt" data-nav="map">🗺️ 지도</button></div></div>`,
        };
      },
    },
    quiz: {
      noHand: true, noAutoRead: true,
      html: () => ({
        ground: '#a9b25e',
        scene: PK.scene(PK.bg, 21),
        extra: `<div class="cards"></div>`,
        panel: `<div class="panel"><div class="badge" style="--accent:#FFD93D"><div class="bigemoji">🎯</div><div class="nick">퀴즈</div><div class="name">${PK.title} 퀴즈</div></div><div class="body"></div><button class="readbtn" data-read aria-label="문제 읽기">🔊</button></div>`,
      }),
      enter(ctx) { quizStart(ctx); },
      read: (p, ctx) => ctx.q ? ctx.q.q : '',
    },
  };

  /* ---------- 일반 소품 반응 ---------- */
  const GEN = {
    sun(el) { play(el, 'a-pop', 500); sfx('sparkle'); burstAt(el, ['✨', '☀️', '🌟'], 8); },
    cloud(el) { sfx('pop'); burstAt(el, ['💧', '💧', '☁️'], 6, { spread: 0.6 }); },
    fern(el, e) { play(el, 'a-wobble', 650); sfx('pop'); burst(e.clientX, e.clientY, ['🌿', '🍃'], 5); },
    bush(el, e) { play(el, 'a-wobble', 650); sfx('pop'); burst(e.clientX, e.clientY, ['🍃', '🌼', '🍃'], 6); },
    tree(el, e) { play(el, 'a-wobble', 650); sfx('whoosh'); burst(e.clientX, e.clientY, ['🍃', '🌲', '🍃'], 7); },
    rock(el, e) { play(el, 'a-wobble', 650); sfx('thump'); burst(e.clientX, e.clientY, ['💫'], 3); },
    sea(el, e) { sfx('splash'); burst(e.clientX, e.clientY, ['🐟', '💦', '💦'], 7); },
    flower(el, e) { play(el, 'a-wobble', 650); sfx('note', Math.floor(Math.random() * 8)); burst(e.clientX, e.clientY, ['🌸', '🌼', '✨'], 6); },
    leaf(el, e) { play(el, 'a-wobble', 650); sfx('pop'); burst(e.clientX, e.clientY, ['🍃', '💧'], 5); },
    water(el, e) { sfx('splash'); burst(e.clientX, e.clientY, ['💧', '💦', '🫧'], 7); },
    bubbles(el, e) { sfx('pop'); burst(e.clientX, e.clientY, ['🫧', '🫧', '✨'], 8); },
    kelp(el, e) { play(el, 'a-wobble', 650); sfx('whoosh'); burst(e.clientX, e.clientY, ['🫧', '🌿'], 6); },
    coral(el, e) { play(el, 'a-pop', 500); sfx('sparkle'); burst(e.clientX, e.clientY, ['🐠', '🫧', '✨'], 6); },
    sand(el, e) { sfx('thump'); burst(e.clientX, e.clientY, ['🐚', '✨', '🫧'], 5); },
  };
  (window.EXTRA_ACTS || []).forEach(f => Object.assign(GEN, f));

  /* ---------- 덱(페이지 묶음)과 이동 ---------- */
  let deck = [], idx = -1, cur = null, busy = false, deckName = '';
  const isCatDeck = () => !['cover', 'hub', 'map', 'quiz'].includes(deckName);
  function deckFor(name, catId) {
    if (['cover', 'hub', 'map', 'quiz'].includes(name)) return [{ type: name }];
    const c = catOf(PK, catId);
    return [{ type: 'catIntro', cat: c }, ...inCat(PK, catId).map(d => ({ type: 'item', item: d })), { type: 'catEnd', cat: c }];
  }
  function openDeck(name, catId, start = 0, dir = 1) {
    deck = deckFor(name, catId); deckName = name === 'cat' ? catId : name; idx = -1;
    show(start, dir);
  }
  function render(p) {
    const T = PAGES[p.type], h = T.html(p);
    const el = document.createElement('div');
    el.className = 'page pack-' + PK.id;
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
    const c = isCatDeck();
    $('#prev').classList.toggle('hide', !c || idx <= 0);
    $('#next').classList.toggle('hide', !c || idx >= deck.length - 1);
    const pill = $('#progress');
    if (c) { const k = catOf(PK, deckName); pill.style.display = ''; pill.textContent = `${k.emoji} ${k.ko} · ${idx === 0 ? '시작' : idx === deck.length - 1 ? '끝' : `${idx} / ${deck.length - 2}`}`; }
    else if (['map', 'quiz'].includes(deckName)) { pill.style.display = ''; pill.textContent = `${PK.emoji} ${PK.title}`; }
    else pill.style.display = 'none';
    updateCount();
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
  const QN = 5;
  function makeQ(t) {
    if (t.longest) {
      for (let k = 0; k < 60; k++) {
        const c = shuffle(PK.items.filter(t.longest)).slice(0, 3).sort((a, b) => t.longest(b) - t.longest(a));
        if (c.length === 3 && t.longest(c[0]) >= t.longest(c[1]) * 1.6) return { q: t.q, a: c[0].id, choices: shuffle(c.map(d => d.id)) };
      }
      return null;
    }
    const oks = PK.items.filter(t.ok), nos = PK.items.filter(t.no);
    if (!oks.length || nos.length < 2) return null;
    const a = pick(oks), o = shuffle(nos).slice(0, 2);
    return { q: t.q, a: a.id, choices: shuffle([a.id, ...o.map(d => d.id)]) };
  }
  function quizStart(ctx) { ctx.order = shuffle(PK.quiz).map(makeQ).filter(Boolean).slice(0, QN); ctx.qi = 0; ctx.score = 0; showQ(ctx); }
  function showQ(ctx) {
    const q = ctx.q = ctx.order[ctx.qi];
    ctx.page.querySelector('.cards').innerHTML = q.choices.map((k, j) => `<button class="qcard" data-k="${k}" style="animation-delay:${j * 0.08}s">${PK.mini(byId(PK, k))}<span>${PK.short(byId(PK, k))}</span></button>`).join('');
    ctx.page.querySelector('.body').innerHTML = `<div class="progress">문제 ${ctx.qi + 1} / ${ctx.order.length} · ⭐ ${ctx.score}</div><p class="story">${q.q}</p>`;
    ctx.locked = false; ctx.tries = 0;
    setTimeout(() => { if (cur === ctx.page) Speech.speak(q.q, 1.1, 0.92); }, 300);
  }
  function quizDone(ctx) {
    ctx.q = null;
    ctx.page.querySelector('.cards').innerHTML = `<div class="qcard right" style="max-width:440px;aspect-ratio:auto;padding:24px 40px"><div style="font-size:min(110px,18vh)">🏆</div><span>${PK.ko} 박사 ${READER}! ⭐ ${ctx.score} / ${ctx.order.length}</span></div>`;
    ctx.page.querySelector('.body').innerHTML = `<p class="story">참 잘했어요, ${READER}야! 이제 ${PK.ko} 박사가 되었어요!</p>
      <div class="btnrow left"><button class="bigbtn" data-cmd="quiz">🔁 다시 풀기</button><button class="bigbtn alt" data-nav="map">🗺️ 지도</button></div>`;
    sfx('fanfare'); burst(innerWidth / 2, innerHeight / 2.6, ['🎉', '⭐', '✨', PK.emoji, '💛'], 28, { spread: 1.6 });
    Speech.speak(`참 잘했어요, ${READER}야! 이제 ${PK.ko} 박사가 되었어요!`, 1.2, 0.95);
  }
  function quizAnswer(card) {
    const ctx = cur._ctx; if (ctx.locked || !ctx.q) return;
    const q = ctx.q, d = byId(PK, card.dataset.k), nm = PK.short(d);
    if (card.dataset.k === q.a) {
      ctx.locked = true; card.classList.add('right'); sfx('correct'); buzz();
      if (ctx.tries === 0) ctx.score++;
      burstAt(card, ['🎉', '⭐', '✨', '💛'], 14);
      Speech.speak(`딩동댕! ${J(nm, '이에요', '예요')}!`, 1.3, 1);
      setTimeout(() => { if (cur !== ctx.page) return; ctx.qi++; ctx.qi < ctx.order.length ? showQ(ctx) : quizDone(ctx); }, 2000);
    } else {
      ctx.tries++; play(card, 'wrong', 600); sfx('wrong');
      Speech.speak(`${J(nm, '은', '는')} 아니에요. 다시 골라 볼까?`, 1.2, 1);
    }
  }

  /* ---------- 터치 ---------- */
  let down = null, lastSwipe = 0;
  stage.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; unlockAudio(); });
  stage.addEventListener('pointerup', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
    if (isCatDeck() && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) { lastSwipe = Date.now(); go(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); return; }
    if (Math.hypot(dx, dy) > 25) return;
    const t = e.target.closest && e.target.closest('[data-act]');
    if (!t || !cur || !cur.contains(t)) return;
    const p = deck[idx], T = PAGES[p.type], ctx = cur._ctx, act = t.dataset.act;
    ctx.touched = true; removeHand();
    if (act === 'main' && T.main) {
      const d = T.main(p), i = ctx.taps++;
      PK.act(t, d, i);
      const L = PK.lines(d, READER);
      setTimeout(() => bubble(anchor(t), L[i % L.length], { pitch: PK.pitch ? PK.pitch(d) : 1.4 }), 120);
      earn(PK, d.id); buzz();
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
    else if (b.dataset.pack) { sfx('pop'); PK = PACK[b.dataset.pack]; openDeck('map', null, 0, 1); }
    else if (b.dataset.soon) { sfx('wrong'); play(b, 'wrong', 600); Speech.speak(`${b.dataset.soon} 게임은 곧 만들어 줄게, ${READER}야!`, 1.4, 1); }
    else if (b.dataset.nav) { sfx('pop'); openDeck(b.dataset.nav, null, 0, b.dataset.nav === 'hub' ? -1 : 1); }
    else if (b.dataset.cat) { sfx('pop'); openDeck('cat', b.dataset.cat, 0, 1); }
    else if (b.dataset.catgo) { sfx('pop'); openDeck('cat', b.dataset.catgo, 0, 1); }
    else if (b.dataset.open) { sfx('pop'); openItem(b.dataset.open); }
    else if (b.dataset.cmd === 'book') openBook();
    else if (b.dataset.cmd === 'quiz') { sfx('pop'); quizStart(cur._ctx); }
    else if (b.classList.contains('qcard') && b.dataset.k) quizAnswer(b);
  });
  function openItem(id) { const d = byId(PK, id); openDeck('cat', d.cat, inCat(PK, d.cat).indexOf(d) + 1, 1); }

  $('#prev').addEventListener('click', () => { unlockAudio(); go(idx - 1, -1); });
  $('#next').addEventListener('click', () => { unlockAudio(); go(idx + 1, 1); });
  $('#btnHome').addEventListener('click', () => { unlockAudio(); openDeck('hub', null, 0, -1); });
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

  /* ---------- 도감 ---------- */
  function openBook(tab) {
    let o = $('.overlay');
    if (!o) { sfx('pop'); o = document.createElement('div'); o.className = 'overlay'; document.body.appendChild(o); Speech.speak(`${READER}의 ${PK.ko} 도감! 친구 ${STK[PK.id].size}${PK.unit}를 만났어요.`, 1.15, 0.95); }
    const cp = deck[idx];
    tab = tab || (cp && cp.item ? cp.item.cat : cp && cp.cat ? cp.cat.id : PK.cats[0].id);
    const list = inCat(PK, tab);
    o.innerHTML = `<div class="book"><h2>⭐ ${READER}의 ${PK.ko} 도감 <small>(${STK[PK.id].size} / ${PK.items.length})</small></h2>
      <div class="tabs">${PK.cats.map(c => `<button class="tab ${c.id === tab ? 'on' : ''}" data-tab="${c.id}" style="--cc:${c.color}">${c.emoji} ${c.ko} <small>${inCat(PK, c.id).filter(d => got(PK, d.id)).length}/${inCat(PK, c.id).length}</small></button>`).join('')}</div>
      <div class="grid">${list.map(d => `<div class="card ${got(PK, d.id) ? '' : 'locked'}" data-k="${d.id}">${PK.mini(d)}<span>${got(PK, d.id) ? PK.short(d) : '???'}</span></div>`).join('')}</div>
      <button class="bigbtn" data-close>닫기</button></div>`;
    o.onclick = (e) => {
      const tb = e.target.closest('[data-tab]'); if (tb) { sfx('pop'); openBook(tb.dataset.tab); return; }
      const c = e.target.closest('.card');
      if (c) { o.remove(); sfx('pop'); openItem(c.dataset.k); return; }
      if (e.target.closest('[data-close]') || e.target === o) { o.remove(); sfx('pop'); }
    };
  }

  window.goBack = function () {
    const o = $('.overlay'); if (o) { o.remove(); return true; }
    if (isCatDeck() && idx > 0) { go(idx - 1, -1); return true; }
    if (isCatDeck() || deckName === 'quiz') { openDeck('map', null, 0, -1); return true; }
    if (deckName === 'map') { openDeck('hub', null, 0, -1); return true; }
    if (deckName === 'hub') { openDeck('cover', null, 0, -1); return true; }
    return false;
  };

  setReadIcon();
  const start = () => openDeck('cover');
  if (document.fonts && document.fonts.load) document.fonts.load('20px Jua').then(start, start); else start();
})();

/* 콩이와 공룡 친구들 - 페이지, 이야기, 상호작용 */
(function () {
  const { S, D, place, mini } = ART;
  const $ = (s, el = document) => el.querySelector(s);
  const stage = $('#stage'), fx = $('#fx');
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- 저장 (실패해도 동작) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('dino.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('dino.' + k, JSON.stringify(v)); } catch (e) { } },
  };

  const STICKERS = [
    { id: 'kongi', nick: '콩이' }, { id: 'trex', nick: '티노' }, { id: 'tri', nick: '트리' },
    { id: 'brachio', nick: '브라키' }, { id: 'stego', nick: '스테고' }, { id: 'ptera', nick: '프테라' },
    { id: 'anky', nick: '안키' }, { id: 'para', nick: '파라' }, { id: 'maia', nick: '마이아' },
  ];
  const NICK = Object.fromEntries(STICKERS.map(s => [s.id, s.nick]));
  let stickers = new Set(store.get('stickers', []).filter(id => NICK[id]));
  let autoRead = store.get('autoRead', true);

  /* ---------- 읽어주기 (안드로이드 TTS, 없으면 브라우저 음성) ---------- */
  const clean = (t) => t.replace(/<[^>]+>/g, '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();
  const Speech = {
    speak(text, pitch = 1.05, rate = 0.92) {
      text = clean(text); if (!text) return;
      try { if (window.Android && Android.speak) { Android.speak(text, pitch, rate); return; } } catch (e) { }
      if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'ko-KR'; u.pitch = Math.min(2, pitch); u.rate = rate;
        speechSynthesis.speak(u);
      }
    },
    stop() {
      try { if (window.Android && Android.stop) { Android.stop(); return; } } catch (e) { }
      if ('speechSynthesis' in window) speechSynthesis.cancel();
    },
  };
  const buzz = () => { try { window.Android && Android.vibrate && Android.vibrate(); } catch (e) { } };

  /* ---------- 효과 도우미 ---------- */
  function play(el, cls, ms = 1200) {
    if (!el) return;
    el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls);
    clearTimeout(el['_t_' + cls]);
    el['_t_' + cls] = setTimeout(() => el.classList.remove(cls), ms);
  }
  const rectOf = (el) => el.getBoundingClientRect();
  function burst(x, y, items, n = 8, { size = 34, spread = 1 } = {}) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'pt'; s.textContent = items[i % items.length];
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', rand(-130, 130) * spread + 'px');
      s.style.setProperty('--dy', rand(-190, -50) * spread + 'px');
      s.style.setProperty('--r', rand(-60, 60) + 'deg');
      s.style.setProperty('--s', size * rand(0.7, 1.2) + 'px');
      s.style.animationDelay = i * 0.03 + 's';
      fx.appendChild(s);
      setTimeout(() => s.remove(), 1600);
    }
  }
  function burstAt(el, items, n, opt) { const r = rectOf(el); burst(r.left + r.width / 2, r.top + r.height / 2, items, n, opt); }
  const anchor = (el) => el.querySelector('.head') || el.querySelector('.neck') || el;

  let bubbleEl = null, bubbleT = 0;
  function bubble(target, text, { pitch = 1.5, rate = 1, speak = true, ms = 2800 } = {}) {
    if (bubbleEl) bubbleEl.remove();
    const r = rectOf(target);
    const b = document.createElement('div');
    b.className = 'bubble'; b.textContent = text;
    fx.appendChild(b);
    const w = b.offsetWidth, h = b.offsetHeight;
    const cx = r.left + r.width * 0.6;
    let left = Math.max(8, Math.min(innerWidth - w - 8, cx - w / 2));
    let top = r.top - h - 18;
    if (top < 74) { // 위에 자리가 없으면 옆에
      top = Math.max(74, r.top + 6);
      left = r.right + 14 + w < innerWidth ? r.right + 14 : Math.max(8, r.left - w - 14);
      b.style.setProperty('--tx', '-999px');
    } else {
      b.style.setProperty('--tx', Math.max(22, Math.min(w - 22, cx - left)) + 'px');
    }
    b.style.left = left + 'px'; b.style.top = top + 'px';
    bubbleEl = b; clearTimeout(bubbleT);
    bubbleT = setTimeout(() => { b.classList.add('out'); setTimeout(() => b.remove(), 300); if (bubbleEl === b) bubbleEl = null; }, ms);
    if (speak) Speech.speak(text, pitch, rate);
  }
  function toast(t) {
    const d = document.createElement('div'); d.className = 'toast'; d.textContent = t;
    fx.appendChild(d); setTimeout(() => d.remove(), 2500);
  }
  function shake() { play(stage, 'shake', 520); buzz(); }

  function updateCount() { $('#stickerCount').textContent = `${stickers.size}/${STICKERS.length}`; }
  function earn(id) {
    if (stickers.has(id)) return;
    stickers.add(id); store.set('stickers', [...stickers]); updateCount();
    setTimeout(() => {
      toast(`⭐ ${NICK[id]} 스티커를 모았어요!`); sfx('chime'); play($('#btnBook'), 'a-pop', 600);
      if (stickers.size === STICKERS.length) setTimeout(() => { toast('🎉 스티커를 모두 모았어요!'); sfx('fanfare'); burst(innerWidth / 2, innerHeight / 3, ['🎉', '⭐', '🦕', '🦖', '💛'], 24); }, 2600);
    }, 900);
  }

  /* ---------- 손가락 힌트 ---------- */
  let handEl = null;
  function removeHand() { if (handEl) { handEl.remove(); handEl = null; } }
  function placeHand() {
    removeHand();
    const p = P[idx], ctx = cur && cur._ctx;
    if (!ctx || ctx.touched) return;
    const t = cur.querySelector(p.handTarget || '[data-act=main]');
    if (!t) return;
    const r = rectOf(t);
    handEl = document.createElement('div'); handEl.className = 'hand'; handEl.textContent = '👆';
    handEl.style.left = r.left + r.width * (p.handX || 0.55) + 'px';
    handEl.style.top = r.top + r.height * (p.handY || 0.5) + 'px';
    fx.appendChild(handEl);
  }

  /* ---------- 장면 ---------- */
  const W = (inner) => `<svg viewBox="0 0 1000 460" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const dayBase = (top, bottom, hill1, hill2, ground, edge) =>
    S.sky(top, bottom) + S.cloud(260, 70, 1, 0) + S.cloud(560, 110, 0.75, 6) + S.cloud(780, 50, 0.9, 11) + S.hills(hill1, hill2) + S.ground(ground, edge);

  const storyPanel = (p) => `<div class="panel">
    <div class="badge" style="--accent:${p.accent}">${mini(p.kind)}<div class="nick">${p.nick}</div><div class="name">${p.name}</div></div>
    <div class="body">
      <p class="story">${p.text}</p>
      <div class="chips">${p.chips.map(c => `<span class="chip">${c}</span>`).join('')}</div>
      <div class="hintline">👆 ${p.hint}</div>
    </div>
    <button class="readbtn" data-read aria-label="읽어주기">🔊</button></div>`;

  const babyColors = [
    { b: '#B8F2E6', d: '#95E1D3', belly: '#F0FFFB', spike: '#FF9AA2' },
    { b: '#FFC8DD', d: '#F7A8C4', belly: '#FFF0F6', spike: '#A0C4FF' },
    { b: '#BDE0FE', d: '#A2D2FF', belly: '#F0F8FF', spike: '#FFD166' },
  ];
  const babySvg = (i) => `<g transform="translate(${-97 * 0.36},${-212 * 0.36}) scale(0.36)"><g class="k-kongi">${D.kongi(babyColors[i])}</g></g>`;

  /* ---------- 이야기 페이지들 ---------- */
  const P = [
    {
      key: 'cover', ground: '#8BC34A', handTarget: '[data-act=bigegg]', handX: 0.6, handY: 0.45,
      readText: '콩이와 공룡 친구들. 커다란 알을 톡톡 눌러 보세요!',
      scene: () => dayBase('#8FDCF5', '#E8FAFF', '#A5D6A7', '#81C784', '#8BC34A', '#7CB342') + S.sun(120, 80) +
        S.volcano(850, 392) + S.palm(130, 430, 200) + S.fern(250, 448, 0.9) + S.fern(760, 452, 1) +
        S.flowers([[330, 452, '#FF8FA3'], [680, 454, '#B39DDB'], [900, 450, '#FFB74D']]) +
        place('kongi', 500 - 97 * 1.25, 448, 1.25, { act: 'main', cls: 'hidden-kongi' }) + S.bigEgg(500, 448),
      panel: () => `<div class="panel cover-panel"><div class="title">콩이와 공룡 친구들</div>
        <div class="sub" data-sub>커다란 알을 톡톡 눌러 보세요! 🥚</div>
        <div class="btnrow"><button class="bigbtn" data-go="1">이야기 시작 ▶</button></div></div>`,
      pitch: 1.7,
      lines: ['안녕! 나는 아기 공룡 콩이야!', '공룡 친구들을 만나러 가자!', '오른쪽 화살표를 누르면 출발이야!'],
      onMain(el) { play(el, 'a-jump', 700); sfx('peep'); burstAt(el, ['💛', '✨'], 6); },
      acts: {
        bigegg(el, e, ctx) {
          ctx.egg = (ctx.egg || 0) + 1;
          const crack = el.querySelector('.crack');
          if (ctx.egg < 3) {
            play(el, 'a-wobble', 650); sfx('crack'); buzz();
            crack.style.opacity = 1; if (ctx.egg === 2) crack.setAttribute('stroke-width', '6');
            burst(e.clientX, e.clientY, ['✨', '💥'], 5);
            $('[data-sub]', ctx.page).textContent = ctx.egg === 1 ? '알이 움직여요! 한 번 더 톡톡! 🥚' : '거의 다 됐어요! 한 번 더!';
          } else if (ctx.egg === 3) {
            el.querySelector('.egg-top').classList.add('off'); sfx('hatch');
            const k = ctx.page.querySelector('.hidden-kongi');
            k.classList.add('born');
            setTimeout(() => k.classList.remove('hidden-kongi', 'born'), 850);
            burstAt(el, ['✨', '⭐', '🎉', '💛'], 16);
            earn('kongi');
            setTimeout(() => bubble(anchor(k), '안녕! 나는 아기 공룡 콩이야! 같이 공룡 친구들을 만나러 가자!', { pitch: 1.7, ms: 4500 }), 700);
            $('[data-sub]', ctx.page).textContent = '콩이가 태어났어요! 콩이를 눌러 보세요 💛';
            ctx.page.querySelector('[data-go]').classList.add('glow');
            $('#next').classList.add('glow');
          } else { play(el, 'a-wobble', 650); sfx('pop'); }
        },
      },
    },
    {
      key: 'trex', kind: 'trex', nick: '티노', name: '티라노사우루스', accent: '#B9E8A0', ground: '#8BC34A',
      text: "콩이가 처음 만난 친구는 티라노사우루스 '티노'예요. 티노는 바나나만큼 커다란 이빨과 아주 짧은 팔을 가졌어요. 냄새를 아주 잘 맡아서 멀리 있는 먹이도 척척 찾아냈대요.",
      chips: ['🕰️ 백악기 후기 · 약 6800만 년 전', '🍖 고기를 먹었어요', '📏 몸길이 약 12m'],
      hint: '티노를 눌러 보세요!',
      scene: () => dayBase('#A8E6FF', '#FFF6D8', '#A5D6A7', '#81C784', '#8BC34A', '#7CB342') + S.sun(640, 62) +
        S.volcano(190, 390) + S.palm(890, 440, 230) + S.bush(110, 452, 1) + S.rock(760, 452, 0.8) +
        S.flowers([[680, 452, '#FF8FA3'], [720, 456, '#FFD166']]) +
        place('trex', 290, 448, 1.12, { act: 'main' }),
      pitch: 0.95,
      lines: ['크아앙! 나는 티노야!', '내 팔 좀 봐! 짧지만 귀엽지?', '킁킁! 맛있는 냄새가 나는걸?', '쿵쿵! 나는 힘이 아주 세!'],
      onMain(el, i) {
        const head = el.querySelector('.head');
        [() => { play(head, 'a-roar', 1000); sfx('roar'); shake(); burstAt(head, ['💨', '❗'], 5); },
         () => { play(el.querySelector('.arm'), 'a-wave', 1000); sfx('boing'); burstAt(el.querySelector('.arm'), ['💚', '✨'], 6); },
         () => { play(head, 'a-nod', 900); sfx('pop'); burstAt(head, ['🍖', '💨'], 5); },
         () => { play(el, 'a-jump', 700); sfx('stomp'); setTimeout(shake, 300); }][i % 4]();
      },
    },
    {
      key: 'tri', kind: 'tri', nick: '트리', name: '트리케라톱스', accent: '#FFD3A5', ground: '#9CCC65',
      text: "풀밭에서 트리케라톱스 '트리'를 만났어요. 트리는 머리에 뿔이 세 개, 목 뒤에는 방패 같은 커다란 프릴이 있어요. 단단한 부리로 질긴 식물도 똑똑 끊어 먹었답니다.",
      chips: ['🕰️ 백악기 후기 · 약 6800만 년 전', '🌿 식물을 먹었어요', '📏 몸길이 약 9m'],
      hint: '트리를 누르거나, 풀을 눌러 먹이를 줘 보세요!',
      scene: () => dayBase('#B3E5FC', '#F1F8E9', '#C5E1A5', '#AED581', '#9CCC65', '#8BC34A') + S.sun(130, 75) +
        S.tree(120, 440, 200) + S.fern(720, 452, 1.1, '#66BB6A', 'feed') + S.fern(830, 456, 0.95, '#81C784', 'feed') + S.fern(920, 450, 1.05, '#66BB6A', 'feed') +
        S.flowers([[640, 456, '#FF8FA3'], [880, 458, '#B39DDB']]) +
        place('tri', 240, 448, 1.1, { act: 'main' }),
      pitch: 1.35,
      lines: ['안녕! 나는 트리야!', '뿔이 하나, 둘, 셋! 멋지지?', '내 프릴은 커다란 방패 같아!', '옆에 있는 풀을 눌러서 나한테 줄래?'],
      onMain(el, i) {
        const head = el.querySelector('.head');
        [() => { play(head, 'a-nod', 900); sfx('smallRoar'); },
         () => { play(head, 'a-pop', 500); sfx('note', 0); setTimeout(() => sfx('note', 2), 250); setTimeout(() => sfx('note', 4), 500); burstAt(head, ['1️⃣', '2️⃣', '3️⃣'], 3); },
         () => { play(el, 'a-jump', 700); sfx('boing'); burstAt(head, ['🛡️', '✨'], 5); },
         () => { play(head, 'a-nod', 900); sfx('pop'); burstAt(head, ['🌿'], 4); }][i % 4]();
      },
      acts: {
        feed(el, e, ctx) {
          if (el.classList.contains('a-eaten')) return;
          play(el, 'a-eaten', 2800); burstAt(el, ['🌿', '🍃'], 6);
          const m = ctx.page.querySelector('[data-act=main]');
          play(m.querySelector('.head'), 'a-munch', 800); sfx('munch');
          ctx.fed = (ctx.fed || 0) + 1;
          const full = ctx.fed % 3 === 0;
          bubble(anchor(m), full ? '배불러~ 고마워! 💚' : pick(['냠냠! 맛있다!', '아삭아삭! 더 줄래?', '음~ 맛있어!']), { pitch: 1.35 });
          if (full) setTimeout(() => burstAt(m, ['💚', '💛', '💕'], 12), 400);
          earn('tri');
        },
      },
    },
    {
      key: 'brachio', kind: 'brachio', nick: '브라키', name: '브라키오사우루스', accent: '#B5E2F2', ground: '#8BC34A',
      text: "와, 하늘까지 닿을 것 같은 긴 목! 브라키오사우루스 '브라키'예요. 브라키는 앞다리가 뒷다리보다 길어서 높은 나무 꼭대기의 잎도 쉽게 먹었어요. 하루 종일 먹고 또 먹었대요.",
      chips: ['🕰️ 쥐라기 후기 · 약 1억 5000만 년 전', '🌿 높은 나뭇잎을 먹었어요', '📏 몸길이 약 25m'],
      hint: '브라키와 나무를 눌러 보세요!',
      scene: () => S.sky('#90CAF9', '#E3F2FD') + S.cloud(120, 60, 0.9, 3) + S.cloud(860, 200, 0.7, 8) + S.hills('#A5D6A7', '#81C784') + S.ground('#8BC34A', '#7CB342') +
        S.tree(700, 445, 290) + S.tree(900, 440, 180) + S.fern(130, 452, 1) + S.rock(560, 456, 0.6) +
        place('brachio', 250, 448, 0.8, { act: 'main' }),
      handX: 0.45, handY: 0.65,
      pitch: 1.1,
      lines: ['안녕~ 나는 키다리 브라키야!', '높은 나뭇잎이 제일 맛있어. 냠냠!', '내 목은 아주아주 길지?', '쿵, 쿵! 걸을 때 땅이 울려!'],
      onMain(el, i) {
        const neck = el.querySelector('.neck');
        [() => { play(neck, 'a-nod', 900); sfx('smallRoar'); },
         () => { play(neck, 'a-stretch', 1600); sfx('munch'); const t = el.closest('svg').querySelector('[data-act=tree]'); t && burstAt(t, ['🍃', '🍃', '🌿'], 8); },
         () => { play(neck, 'a-stretch', 1600); sfx('boing'); burstAt(neck, ['✨', '📏'], 5); },
         () => { play(el, 'a-jump', 700); sfx('stomp'); setTimeout(shake, 300); }][i % 4]();
      },
      acts: {
        tree(el, e, ctx) {
          GEN.tree(el, e);
          const m = ctx.page.querySelector('[data-act=main]');
          play(m.querySelector('.neck'), 'a-stretch', 1600);
          setTimeout(() => { sfx('munch'); bubble(anchor(m), '냠! 나뭇잎 고마워!', { pitch: 1.1 }); }, 500);
          earn('brachio');
        },
      },
    },
    {
      key: 'stego', kind: 'stego', nick: '스테고', name: '스테고사우루스', accent: '#D9CBFA', ground: '#AED581',
      text: "등에 뾰족한 판이 줄지어 있는 스테고사우루스 '스테고'예요. 꼬리 끝의 날카로운 가시 네 개로 무서운 공룡에게서 몸을 지켰어요. 몸은 커다랗지만 머리는 아주 작았대요.",
      chips: ['🕰️ 쥐라기 후기 · 약 1억 5000만 년 전', '🌿 낮은 풀을 먹었어요', '📏 몸길이 약 9m'],
      hint: '스테고를 누르면 등판 색이 바뀌어요!',
      scene: () => dayBase('#B2EBF2', '#FFFDE7', '#DCEDC8', '#C5E1A5', '#AED581', '#9CCC65') + S.sun(130, 72) +
        S.rock(110, 452, 1) + S.rock(860, 450, 0.7) + S.fern(760, 454, 0.9) + S.bush(940, 456, 0.8) +
        S.flowers([[200, 456, '#FF8FA3'], [240, 452, '#FFD166'], [700, 456, '#B39DDB']]) +
        place('stego', 290, 448, 1.15, { act: 'main' }),
      pitch: 1.3,
      lines: ['안녕! 나는 스테고야! 등판 색깔이 바뀌지?', '휙휙! 내 꼬리 가시는 아주 뾰족해!', '머리는 작아도 나는 씩씩해!', '또 눌러 봐! 또 바뀔 거야!'],
      onMain(el, i, ctx) {
        const plates = el.querySelector('.plates');
        ctx.hue = (ctx.hue || 0) + 72;
        plates.style.filter = `hue-rotate(${ctx.hue}deg)`;
        play(plates, 'a-pop', 500); sfx('sparkle'); burstAt(plates, ['✨', '🌈'], 6);
        [() => { },
         () => { play(el.querySelector('.tail'), 'a-swish', 900); sfx('whoosh'); },
         () => { play(el.querySelector('.head'), 'a-nod', 900); },
         () => { play(el, 'a-jump', 700); sfx('boing'); }][i % 4]();
      },
    },
    {
      key: 'ptera', kind: 'ptera', nick: '프테라', name: '프테라노돈 (익룡)', accent: '#FBC9DD', ground: '#4FC3F7',
      text: "하늘을 봐요! 커다란 날개를 펼친 프테라노돈 '프테라'예요. 프테라는 사실 공룡이 아니라 공룡의 사촌인 '익룡'이에요. 바다 위를 날다가 이빨 없는 긴 부리로 물고기를 잡아먹었어요.",
      chips: ['🕰️ 백악기 후기 · 약 8500만 년 전', '🐟 물고기를 먹었어요', '📏 날개를 펴면 약 6m'],
      hint: '프테라와 바다를 눌러 보세요!',
      scene: () => S.sky('#81D4FA', '#E1F5FE') + S.sun(130, 70) + S.cloud(330, 60, 0.9, 2) + S.cloud(700, 40, 0.7, 9) +
        `<path d="M760 340 L800 220 Q840 196 900 214 L960 250 L1100 340 Z" fill="#BCAAA4" stroke="#6D4C41" stroke-width="4" stroke-linejoin="round"/>
         <path d="M800 222 Q840 196 900 214 L960 250 Q900 236 860 232 Q830 228 800 222 Z" fill="#8BC34A"/>` +
        S.sea() + S.fish(260, 420) + S.fish(640, 440, '#FFD54F') +
        place('ptera', 860, 175, 0.38, { act: 'friend', flip: true, flipW: 0 }) +
        place('ptera', 470, 250, 1.1, { act: 'main' }),
      handX: 0.5, handY: 0.55,
      pitch: 1.6,
      lines: ['안녕! 나는 하늘을 나는 프테라야!', '슝~ 바람을 타고 날아 볼까?', '나는 공룡의 사촌, 익룡이야!', '물고기 잡으러 바다로 풍덩!'],
      onMain(el, i) {
        [() => { play(el, 'a-jump', 700); sfx('smallRoar'); burstAt(el, ['💗', '✨'], 6); },
         () => { play(el, 'a-fly', 2600); sfx('whoosh'); setTimeout(() => sfx('flap'), 900); },
         () => { play(el.querySelector('.head'), 'a-nod', 900); sfx('pop'); },
         () => { play(el, 'a-dive', 1800); sfx('whoosh'); setTimeout(() => { sfx('splash'); const r = rectOf(el); burst(r.left + r.width / 2, r.bottom, ['🐟', '💦', '💦'], 8); }, 800); }][i % 4]();
      },
      acts: {
        friend(el) { play(el, 'a-jump', 700); sfx('peep'); bubble(el, '끼룩! 나도 프테라 친구야!', { pitch: 1.9 }); },
      },
    },
    {
      key: 'anky', kind: 'anky', nick: '안키', name: '안킬로사우루스', accent: '#F1DBAE', ground: '#C0CA33',
      text: "쿵쿵! 온몸에 단단한 갑옷을 입은 안킬로사우루스 '안키'가 걸어와요. 안키의 꼬리 끝에는 무거운 곤봉이 달려 있어요. 갑옷과 꼬리 곤봉 덕분에 무서운 공룡도 안키를 함부로 건드리지 못했대요.",
      chips: ['🕰️ 백악기 후기 · 약 6800만 년 전', '🌿 낮은 풀을 먹었어요', '📏 몸길이 약 7m'],
      hint: '안키를 눌러 꼬리 곤봉을 휘둘러 보세요!',
      scene: () => dayBase('#FFE0B2', '#FFF8E1', '#E6EE9C', '#DCE775', '#C0CA33', '#AFB42B') + S.sun(640, 66) +
        S.volcano(180, 380) + S.rock(880, 452, 1) + S.bush(100, 456, 0.85) + S.fern(780, 456, 0.8) +
        place('anky', 260, 450, 1.2, { act: 'main' }),
      pitch: 1.15,
      lines: ['안녕! 나는 튼튼한 안키야!', '쿵! 내 꼬리 곤봉 어때?', '내 갑옷은 아주아주 단단해!', '휘익~ 쿵! 한 번 더!'],
      onMain(el, i) {
        const tail = el.querySelector('.tail');
        [() => { play(el.querySelector('.head'), 'a-nod', 900); sfx('smallRoar'); },
         () => { play(tail, 'a-swish', 900); sfx('whoosh'); setTimeout(() => { sfx('thump'); shake(); burstAt(tail, ['💥', '💫'], 6); }, 300); },
         () => { play(el, 'a-pop', 500); sfx('crack'); burstAt(el, ['🛡️', '✨'], 6); },
         () => { play(tail, 'a-swish', 900); sfx('whoosh'); setTimeout(() => { sfx('thump'); shake(); burstAt(tail, ['💥', '💫'], 6); }, 300); }][i % 4]();
      },
      acts: {
        rock(el, e, ctx) { GEN.rock(el, e); const m = ctx.page.querySelector('[data-act=main]'); bubble(anchor(m), '바위보다 내 갑옷이 더 단단해!', { pitch: 1.15 }); },
      },
    },
    {
      key: 'para', kind: 'para', nick: '파라', name: '파라사우롤로푸스', accent: '#FFE49A', ground: '#9CCC65',
      text: "뿌우~ 어디선가 나팔 소리가 들려요. 파라사우롤로푸스 '파라'예요! 머리 위의 긴 볏은 속이 비어 있어서, 나팔처럼 소리를 내 친구들을 불렀을 거래요. 파라는 친구들과 무리 지어 살았어요.",
      chips: ['🕰️ 백악기 후기 · 약 7600만 년 전', '🌿 식물을 먹었어요', '📏 몸길이 약 9m'],
      hint: '파라를 여러 번 누르면 노래를 해요!',
      scene: () => dayBase('#B2DFDB', '#F1F8E9', '#C5E1A5', '#AED581', '#9CCC65', '#8BC34A') + S.sun(140, 80) +
        place('para', 700, 388, 0.5, { act: 'friend', flip: true }) +
        S.tree(940, 440, 220) + S.fern(640, 454, 1) + S.fern(110, 452, 1.1) +
        S.flowers([[560, 456, '#FF8FA3'], [600, 452, '#FFD166']]) +
        place('para', 260, 448, 1.12, { act: 'main' }),
      pitch: 1.4,
      lines: ['뿌우~ 나는 파라야!', '내 볏으로 나팔을 불 수 있어!', '친구들아, 이리 모여라~', '한 번 더 눌러 봐, 노래할게!'],
      song: [0, 2, 4, 7, 4, 2, 0, 4],
      onMain(el, i, ctx) {
        const p = P.find(x => x.key === 'para');
        play(el.querySelector('.head'), 'a-lift', 1000);
        sfx('trumpet', p.song[i % p.song.length]);
        burstAt(el.querySelector('.crest'), ['🎵', '🎶', '🎵'], 6);
        if (i % 4 === 2) setTimeout(() => { const f = ctx.page.querySelector('[data-act=friend]'); play(f.querySelector('.head'), 'a-lift', 1000); sfx('trumpet', 7); burstAt(f, ['🎶'], 4); }, 700);
      },
      acts: {
        friend(el) { play(el.querySelector('.head'), 'a-lift', 1000); sfx('trumpet', 5); burstAt(el, ['🎵', '🎶'], 5); bubble(el, '뿌우~ 나도 왔어!', { pitch: 1.6 }); },
      },
    },
    {
      key: 'maia', kind: 'maia', nick: '마이아', name: '마이아사우라', accent: '#C1F0E6', ground: '#9CCC65',
      text: "강가의 둥지에서 마이아사우라 엄마가 알을 지키고 있어요. '마이아사우라'는 '착한 엄마 도마뱀'이라는 뜻이에요. 엄마 공룡은 아기들이 태어나면 정성껏 돌봐 주었대요.",
      chips: ['🕰️ 백악기 후기 · 약 7700만 년 전', '🌿 식물을 먹었어요', '📏 몸길이 약 9m'],
      hint: '알을 두 번씩 눌러 아기 공룡을 깨워 보세요!',
      handTarget: '[data-act=egg]', handX: 0.5, handY: 0.4,
      scene: () => dayBase('#FFECB3', '#E1F5FE', '#C5E1A5', '#AED581', '#9CCC65', '#8BC34A') + S.sun(420, 62) + S.river() +
        S.palm(60, 440, 200) + S.fern(930, 452, 0.9) +
        S.nest(690, 430) + S.egg(630, 432, 0, babySvg(0)) + S.egg(690, 438, 1, babySvg(1)) + S.egg(750, 432, 2, babySvg(2)) + S.nestFront(690, 432) +
        place('maia', 150, 448, 1.05, { act: 'main' }),
      pitch: 1.3,
      lines: ['나는 착한 엄마 마이아야!', '우리 아기들을 꼭 지켜 줄게!', '알을 눌러서 아기들을 깨워 줄래?', '맛있는 열매를 가져다줄게!'],
      onMain(el, i) {
        [() => { play(el.querySelector('.head'), 'a-nod', 900); sfx('smallRoar'); burstAt(el.querySelector('.head'), ['💕'], 5); },
         () => { play(el, 'a-jump', 700); sfx('boing'); burstAt(el, ['💗', '💕'], 8); },
         () => { play(el.querySelector('.head'), 'a-nod', 900); sfx('pop'); },
         () => { play(el.querySelector('.head'), 'a-munch', 800); sfx('munch'); burstAt(el.querySelector('.head'), ['🍒', '🫐', '🍓'], 6); }][i % 4]();
      },
      acts: {
        egg(el, e, ctx) {
          const i = +el.dataset.i;
          ctx.eggs = ctx.eggs || [0, 0, 0];
          const b = el.querySelector('.baby');
          if (ctx.eggs[i] === 0) {
            ctx.eggs[i] = 1;
            el.querySelector('.crack').style.opacity = 1;
            play(el, 'a-wobble', 650); sfx('crack'); buzz();
            burst(e.clientX, e.clientY, ['✨'], 4);
          } else if (ctx.eggs[i] === 1) {
            ctx.eggs[i] = 2;
            el.querySelector('.shell').classList.add('gone');
            b.classList.add('born');
            setTimeout(() => { b.style.opacity = 1; b.classList.remove('born'); }, 700);
            sfx('hatch'); burstAt(el, ['💛', '✨', '🎉'], 10);
            setTimeout(() => bubble(b, ['뿌잉! 엄마!', '안녕! 반가워!', '삐약삐약!'][i], { pitch: 1.9 }), 350);
            if (ctx.eggs.every(v => v === 2)) {
              setTimeout(() => {
                const m = ctx.page.querySelector('[data-act=main]');
                play(m, 'a-jump', 700);
                bubble(anchor(m), '우리 아기들, 사랑해! 💕', { pitch: 1.3 });
                burstAt(m, ['💕', '💗', '💖'], 14); sfx('chime');
                earn('maia');
              }, 2400);
            }
          } else {
            play(b, 'a-jump', 700); sfx('peep'); burstAt(b, ['💛'], 4);
          }
        },
      },
    },
    {
      key: 'end', ground: '#33691E', noBadge: true,
      readText: '아주 먼 옛날, 커다란 운석이 떨어지면서 많은 공룡이 사라졌어요. 하지만 공룡 이야기는 끝나지 않았어요! 지금 하늘을 나는 새들이 바로 공룡의 후손이거든요. 콩이와 친구들, 다음에 또 만나요!',
      scene: () => S.sky('#1A237E', '#7986CB') + S.stars(26) + S.moon(660, 86) +
        S.hills('#3949AB', '#303F9F') + S.ground('#33691E', '#2E5E17') +
        S.palm(110, 440, 190) + S.fern(800, 452, 1, '#2E7D32') + S.fern(900, 456, 0.85, '#388E3C') +
        S.bird(250, 170) + place('kongi', 500 - 97 * 1.2, 448, 1.2, { act: 'main' }),
      panel: (p) => `<div class="panel end-panel">
        <p class="story">${p.readText}</p>
        <div class="btnrow">
          <button class="bigbtn" data-go="${P.length - 1}">🎯 공룡 퀴즈</button>
          <button class="bigbtn pink" data-cmd="book">⭐ 스티커북</button>
          <button class="bigbtn alt" data-go="0">🔁 처음부터</button>
        </div></div>`,
      pitch: 1.7,
      lines: ['오늘 정말 즐거웠어!', '새들은 공룡의 후손이래! 신기하지?', '잘 자, 내 친구! 또 놀자!'],
      onMain(el) { play(el, 'a-jump', 700); sfx('peep'); burstAt(el, ['💛', '⭐', '🌙'], 8); },
    },
  ];

  /* ---------- 퀴즈 ---------- */
  const QUIZ = [
    { q: '뿔이 세 개 달린 공룡은 누구일까요?', a: 'tri' },
    { q: '목이 아주 길어서 높은 나뭇잎을 먹은 공룡은 누구일까요?', a: 'brachio' },
    { q: '꼬리에 곤봉이 달린 갑옷 공룡은 누구일까요?', a: 'anky' },
    { q: '하늘을 날았던 공룡의 사촌, 익룡은 누구일까요?', a: 'ptera' },
    { q: '짧은 팔과 커다란 이빨을 가진 공룡은 누구일까요?', a: 'trex' },
    { q: '머리 볏으로 나팔 소리를 낸 공룡은 누구일까요?', a: 'para' },
    { q: '등에 뾰족한 판이 줄지어 있는 공룡은 누구일까요?', a: 'stego' },
    { q: '아기들을 정성껏 돌본 착한 엄마 공룡은 누구일까요?', a: 'maia' },
  ];
  const KINDS = QUIZ.map(q => q.a);
  const QN = 5;

  function showQ(ctx) {
    const q = ctx.order[ctx.qi];
    const choices = shuffle([q.a, ...shuffle(KINDS.filter(k => k !== q.a)).slice(0, 2)]);
    ctx.page.querySelector('.cards').innerHTML = choices.map((k, j) =>
      `<button class="qcard" data-k="${k}" style="animation-delay:${j * 0.08}s">${mini(k)}<span>${NICK[k]}</span></button>`).join('');
    ctx.page.querySelector('.body').innerHTML = `<div class="progress">문제 ${ctx.qi + 1} / ${QN} · ⭐ ${ctx.score}</div><p class="story">${q.q}</p>`;
    ctx.locked = false; ctx.tries = 0;
    setTimeout(() => { if (cur === ctx.page) Speech.speak(q.q, 1.1, 0.9); }, 300);
  }
  function quizDone(ctx) {
    ctx.page.querySelector('.cards').innerHTML =
      `<div class="qcard right" style="max-width:440px;aspect-ratio:auto;padding:24px 40px"><div style="font-size:min(110px,18vh)">🏆</div><span>퀴즈 박사! ⭐ ${ctx.score} / ${QN}</span></div>`;
    ctx.page.querySelector('.body').innerHTML = `<p class="story">참 잘했어요! 이제 공룡 박사가 되었어요!</p>
      <div class="btnrow" style="justify-content:flex-start"><button class="bigbtn" data-cmd="quiz">🔁 다시 풀기</button><button class="bigbtn alt" data-go="0">🏠 처음부터</button></div>`;
    sfx('fanfare'); burst(innerWidth / 2, innerHeight / 2.6, ['🎉', '⭐', '✨', '🦕', '🦖', '💛'], 28, { spread: 1.6 });
    Speech.speak('참 잘했어요! 이제 공룡 박사가 되었어요!', 1.2, 0.95);
  }
  function quizAnswer(card) {
    const ctx = cur._ctx;
    if (ctx.locked) return;
    const q = ctx.order[ctx.qi];
    if (card.dataset.k === q.a) {
      ctx.locked = true;
      card.classList.add('right'); sfx('correct'); buzz();
      if (ctx.tries === 0) ctx.score++;
      burstAt(card, ['🎉', '⭐', '✨', '💛'], 14);
      Speech.speak(pick(['딩동댕! 정답이에요!', '맞았어요! 최고!', '와, 정말 잘했어요!']), 1.3, 1);
      setTimeout(() => { if (cur !== ctx.page) return; ctx.qi++; ctx.qi < ctx.order.length ? showQ(ctx) : quizDone(ctx); }, 1800);
    } else {
      ctx.tries++;
      play(card, 'wrong', 600); sfx('wrong');
      Speech.speak('음, 다시 한번 골라 볼까?', 1.2, 1);
    }
  }
  P.push({
    key: 'quiz', ground: '#9CCC65', noAutoRead: true,
    scene: () => dayBase('#FFE29A', '#FFF8E1', '#C5E1A5', '#AED581', '#9CCC65', '#8BC34A') + S.sun(120, 70) +
      S.flowers([[80, 452, '#FF8FA3'], [120, 456, '#FFD166'], [930, 452, '#B39DDB']]),
    html: () => `<div class="cards"></div>`,
    panel: () => `<div class="panel"><div class="badge" style="--accent:#FFD93D">${mini('kongi')}<div class="nick">퀴즈</div><div class="name">콩이의 공룡 퀴즈</div></div>
      <div class="body"></div><button class="readbtn" data-read aria-label="문제 읽기">🔊</button></div>`,
    enter(ctx) { ctx.order = shuffle(QUIZ).slice(0, QN); ctx.qi = 0; ctx.score = 0; showQ(ctx); },
    getRead(ctx) { return ctx.qi < ctx.order.length ? ctx.order[ctx.qi].q : '참 잘했어요!'; },
    noHand: true,
  });

  /* ---------- 일반 소품 반응 ---------- */
  const GEN = {
    sun(el) { play(el, 'a-spinme', 1000); sfx('sparkle'); burstAt(el, ['✨', '☀️', '🌟'], 8); bubble(el, '반짝반짝! 좋은 날씨야!', { pitch: 1.6 }); },
    cloud(el) { sfx('pop'); burstAt(el, ['💧', '💧', '☁️'], 6, { spread: 0.6 }); },
    fern(el, e) { play(el, 'a-wobble', 650); sfx('pop'); burst(e.clientX, e.clientY, ['🌿', '🍃'], 5); },
    flower(el, e) { play(el, 'a-wobble', 650); sfx('note', Math.floor(Math.random() * 8)); burst(e.clientX, e.clientY, ['🌸', '🌼', '🦋'], 5); },
    bush(el, e) { play(el, 'a-wobble', 650); sfx('pop'); burst(e.clientX, e.clientY, ['🍃', '🍒', '🍃'], 6); },
    tree(el, e) { play(el, 'a-wobble', 650); sfx('whoosh'); burst(e.clientX, e.clientY, ['🍃', '🍂', '🍃'], 8); },
    palm(el, e) { play(el, 'a-wobble', 650); sfx('boing'); burst(e.clientX, e.clientY, ['🥥', '🍃'], 5); },
    rock(el, e) { play(el, 'a-wobble', 650); sfx('thump'); burst(e.clientX, e.clientY, ['💫'], 3); },
    volcano(el) { const s = el.querySelector('.smoke'); play(s, 'a-puff', 1200); sfx('thump'); burstAt(s, ['💨', '☁️'], 6); },
    star(el) { play(el, 'a-spinme', 1000); sfx('sparkle'); burstAt(el, ['✨', '⭐'], 5, { size: 26 }); },
    moon(el) { play(el, 'a-pop', 500); sfx('chime'); bubble(el, '잘 자, 꿈나라에서 만나!', { pitch: 1.3 }); burstAt(el, ['🌙', '✨', '💤'], 6); },
    bird(el) { play(el, 'a-jump', 700); sfx('peep'); bubble(el, '짹짹! 나도 공룡의 후손이야!', { pitch: 1.9 }); },
    sea(el, e) { sfx('splash'); burst(e.clientX, e.clientY, ['🐟', '💦', '🐠', '💦'], 8); },
  };

  /* ---------- 페이지 이동 ---------- */
  let idx = -1, cur = null, busy = false;
  function render(i) {
    const p = P[i];
    const el = document.createElement('div');
    el.className = 'page';
    el.style.setProperty('--ground', p.ground);
    el.innerHTML = `<div class="scene">${W(p.scene())}${p.html ? p.html() : ''}</div>${p.panel ? p.panel(p) : storyPanel(p)}`;
    el._ctx = { page: el, p, taps: 0 };
    return el;
  }
  function readPage() {
    const p = P[idx];
    const t = p.getRead ? p.getRead(cur._ctx) : (p.readText || p.text);
    Speech.speak(t, 1.05, 0.9);
  }
  function go(i, dir) {
    if (i < 0 || i >= P.length || i === idx || busy) return;
    busy = true; setTimeout(() => (busy = false), 450);
    Speech.stop(); removeHand();
    if (bubbleEl) { bubbleEl.remove(); bubbleEl = null; }
    $('#next').classList.remove('glow');
    if (dir === undefined) dir = i > idx ? 1 : -1;
    const first = !cur;
    const el = render(i);
    if (cur) {
      sfx('page');
      el.classList.add(dir > 0 ? 'in-r' : 'in-l');
      const old = cur; old.classList.add(dir > 0 ? 'out-l' : 'out-r');
      setTimeout(() => old.remove(), 560);
    }
    stage.appendChild(el); cur = el; idx = i; updateNav();
    const p = P[i];
    setTimeout(() => {
      if (cur !== el) return;
      el.classList.remove('in-r', 'in-l');
      p.enter && p.enter(el._ctx);
      if (!p.noHand) placeHand();
      if (autoRead && !p.noAutoRead) readPage();
    }, first ? 350 : 600);
  }
  function updateNav() {
    $('#prev').classList.toggle('hide', idx <= 0);
    $('#next').classList.toggle('hide', idx >= P.length - 1);
    const dots = $('#dots');
    if (!dots.children.length) dots.innerHTML = P.map(() => '<i></i>').join('');
    [...dots.children].forEach((d, j) => d.classList.toggle('on', j === idx));
  }

  /* ---------- 터치 처리 ---------- */
  let down = null, lastSwipe = 0;
  stage.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; unlockAudio(); });
  stage.addEventListener('pointerup', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) { lastSwipe = Date.now(); go(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); return; }
    if (Math.hypot(dx, dy) > 25) return;
    const t = e.target.closest && e.target.closest('[data-act]');
    if (!t || !cur || !cur.contains(t)) return;
    const p = P[idx], ctx = cur._ctx, act = t.dataset.act;
    ctx.touched = true; removeHand();
    if (act === 'main') {
      const i = ctx.taps++;
      p.onMain && p.onMain(t, i, ctx);
      const line = p.lines[i % p.lines.length];
      setTimeout(() => bubble(anchor(t), line, { pitch: p.pitch || 1.5 }), 120);
      if (p.kind) earn(p.kind);
      buzz();
    } else if (p.acts && p.acts[act]) p.acts[act](t, e, ctx);
    else if (GEN[act]) GEN[act](t, e, ctx);
  });
  stage.addEventListener('click', (e) => {
    if (Date.now() - lastSwipe < 400) return;
    const b = e.target.closest('button');
    if (!b) return;
    unlockAudio();
    if (b.hasAttribute('data-read')) { sfx('pop'); play(b, 'a-pop', 500); readPage(); }
    else if (b.dataset.go !== undefined) { sfx('pop'); go(+b.dataset.go); }
    else if (b.dataset.cmd === 'book') openBook();
    else if (b.dataset.cmd === 'quiz') { sfx('pop'); P[idx].enter(cur._ctx); }
    else if (b.classList.contains('qcard') && b.dataset.k) quizAnswer(b);
  });

  $('#prev').addEventListener('click', () => { unlockAudio(); go(idx - 1, -1); });
  $('#next').addEventListener('click', () => { unlockAudio(); go(idx + 1, 1); });
  $('#btnHome').addEventListener('click', () => { unlockAudio(); go(0, -1); });
  $('#btnBook').addEventListener('click', () => { unlockAudio(); openBook(); });
  const readBtn = $('#btnRead');
  const setReadIcon = () => { readBtn.textContent = autoRead ? '🔊' : '🔇'; };
  readBtn.addEventListener('click', () => {
    unlockAudio(); autoRead = !autoRead; store.set('autoRead', autoRead); setReadIcon(); sfx('pop');
    if (autoRead) { toast('🔊 읽어주기 켰어요'); readPage(); } else { Speech.stop(); toast('🔇 읽어주기 껐어요'); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(idx + 1, 1);
    if (e.key === 'ArrowLeft') go(idx - 1, -1);
  });
  window.addEventListener('resize', () => { if (handEl) placeHand(); });

  /* ---------- 스티커북 ---------- */
  function openBook() {
    if ($('.overlay')) return;
    sfx('pop');
    const o = document.createElement('div');
    o.className = 'overlay';
    o.innerHTML = `<div class="book"><h2>⭐ 나의 공룡 스티커북 (${stickers.size}/${STICKERS.length})</h2>
      <div class="grid">${STICKERS.map(s => `<div class="card ${stickers.has(s.id) ? '' : 'locked'}" data-k="${s.id}">${mini(s.id)}<span>${stickers.has(s.id) ? s.nick : '???'}</span></div>`).join('')}</div>
      <button class="bigbtn" data-close>닫기</button></div>`;
    document.body.appendChild(o);
    o.addEventListener('click', (e) => {
      const c = e.target.closest('.card');
      if (c) {
        if (c.classList.contains('locked')) { sfx('wrong'); Speech.speak('아직 못 만난 친구예요. 동화책에서 친구를 눌러 보세요!'); }
        else { play(c, 'a-pop', 500); sfx('boing'); Speech.speak(NICK[c.dataset.k] + '!', 1.5, 1); }
        return;
      }
      if (e.target.closest('[data-close]') || e.target === o) { o.remove(); sfx('pop'); }
    });
    Speech.speak(`스티커를 ${stickers.size}개 모았어요!`, 1.2, 0.95);
  }

  /* 안드로이드 뒤로 가기 */
  window.goBack = function () {
    const o = $('.overlay');
    if (o) { o.remove(); return true; }
    if (idx > 0) { go(idx - 1, -1); return true; }
    return false;
  };

  setReadIcon(); updateCount();
  const start = () => go(0);
  if (document.fonts && document.fonts.load) document.fonts.load('20px Jua').then(start, start); else start();
})();

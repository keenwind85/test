/* 공룡 대탐험 시리즈 */
(function () {
  const short = (d) => d.ko.replace(/\s*\(.*\)$/, '');
  const fmtW = (w) => w >= 1000 ? `${+(w / 1000).toFixed(1)}톤` : `${w}kg`;
  const DIETI = { '육식': '🍖', '초식': '🌿', '잡식': '🍽️' };
  const ACTWORD = { thero: '크아앙!', small: '삐익! 나 날쌔지?', sauro: '쿵, 쿵! 내 목 좀 봐!', cera: '내 뿔 멋지지?', stego: '휙휙! 내 꼬리 가시 조심해!', anky: '쿵! 내 꼬리 곤봉이야!', orni: '뿌우~!', pachy: '박치기! 쿵!' };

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

  const pack = {
    id: 'dino', ko: '공룡', title: '공룡 대탐험', emoji: '🦕', color: '#E76F51', unit: '마리', bg: 'plains',
    cats: window.DINO_CATS, items: window.DINOS,
    credit: '자료: 런던 자연사박물관 Dino Directory, Paleobiology Database',
    mapText: (R) => `${R}야, 어떤 공룡을 만나러 갈까? 보고 싶은 공룡 무리를 눌러 보세요!`,
    short,
    mini: (d) => DART.mini(d),
    scene: (hab, seed) => DART.scene(hab, seed),
    sceneFor: (d, seed) => DART.scene(d.hab, seed) + DART.place(d, 500, 428, 660, 350),
    catScene(c, seed) {
      const list = this.items.filter(d => d.cat === c.id), rep = list.find(d => d.id === c.rep), others = list.filter(d => d !== rep).slice(0, 2);
      return DART.scene(rep.hab, seed) + (others[0] ? DART.place(others[0], 210, 410, 330, 200, 'mini0') : '') + (others[1] ? DART.place(others[1], 800, 410, 330, 200, 'mini1') : '') + DART.place(rep, 500, 428, 520, 300);
    },
    story(d) { return `'${d.meaning}'${FX.batchim(d.meaning.replace(/[()]/g, '')) ? '이라는' : '라는'} 뜻의 이름이에요. ${d.fact} ${sizeText(d)}`; },
    read(d, R) { return `${short(d)}. ${R}야, 이 친구는 ${FX.J(short(d), '이야', '야')}. ${this.story(d)}`; },
    sub: (d) => d.en,
    chips(d) {
      const c = [`🕰️ ${d.period}${d.ma ? ' · ' + d.ma : ''}`, `🌍 ${d.found.join(', ')}`, `${DIETI[d.diet] || '❓'} ${d.diet}`];
      if (d.len) c.push(`📏 약 ${d.len}m`);
      if (d.wt) c.push(`⚖️ 약 ${fmtW(d.wt)}`);
      return c;
    },
    lines(d, R) {
      const nm = short(d);
      const L = [`안녕, ${R}야! 나는 ${FX.J(nm, '이야', '야')}!`, ACTWORD[d.body.t] || '안녕!'];
      L.push(d.diet === '육식' ? '나는 고기를 먹어!' : d.diet === '초식' ? '나는 식물을 먹어!' : d.diet === '잡식' ? '나는 이것저것 다 먹어!' : '내가 뭘 먹었는지는 아직 몰라!');
      if (d.len) L.push(`내 몸길이는 ${d.len}m나 돼!`);
      L.push(`내 화석은 ${d.found[0]}에서 발견됐어!`);
      return L;
    },
    pitch: (d) => d.body.t === 'thero' ? 1.0 : d.body.t === 'small' ? 1.6 : 1.3,
    act(el, d, i) {
      const { play, burstAt, shake } = FX;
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
        case 'orni': play(head, 'a-lift', 1000); if (d.body.crest && d.body.crest !== 'small') { sfx('trumpet', i % 8); burstAt(head, ['🎵', '🎶'], 6); } else { sfx('munch'); burstAt(head, ['🌿', '🍃'], 5); } break;
        case 'pachy': play(el, 'a-butt', 900); sfx('whoosh'); setTimeout(() => { sfx('thump'); shake(); burstAt(head, ['💫', '⭐'], 6); }, 400); break;
      }
    },
    quiz: [
      { q: '고기를 먹는 육식 공룡은 누구일까요?', ok: d => d.diet === '육식', no: d => d.diet === '초식' },
      { q: '머리에 뿔과 프릴이 있는 뿔 공룡은 누구일까요?', ok: d => d.body.t === 'cera' && (d.body.brow || d.body.nose || d.body.boss), no: d => !['cera', 'korea'].includes(d.cat) },
      { q: '목이 아주 긴 공룡은 누구일까요?', ok: d => d.cat === 'sauro' && !d.body.pro, no: d => ['carn', 'cera', 'armor', 'pachy'].includes(d.cat) },
      { q: '골판이나 갑옷으로 몸을 지킨 공룡은 누구일까요?', ok: d => d.cat === 'armor', no: d => ['carn', 'feath', 'sauro', 'orni'].includes(d.cat) },
      { q: '몸에 깃털이 있었던 공룡은 누구일까요?', ok: d => d.cat === 'feath' && !['slender', 'mimic'].includes(d.body.kind), no: d => ['sauro', 'cera', 'armor', 'pachy'].includes(d.cat) },
      { q: '머리뼈가 두꺼운 박치기 공룡은 누구일까요?', ok: d => d.cat === 'pachy', no: d => ['sauro', 'cera', 'armor', 'carn'].includes(d.cat) },
      { q: '오리처럼 넓적한 주둥이를 가진 공룡은 누구일까요?', ok: d => d.body.t === 'orni' && d.body.head === 'duck', no: d => ['carn', 'cera', 'armor', 'sauro'].includes(d.cat) },
      { q: '우리나라에서 발견된 공룡은 누구일까요?', ok: d => d.cat === 'korea', no: d => d.cat !== 'korea' && !d.found.includes('중국') },
      { q: '이 중에서 몸길이가 가장 긴 공룡은 누구일까요?', longest: d => d.len },
    ],
  };
  (window.PACKS = window.PACKS || []).push(pack);
})();

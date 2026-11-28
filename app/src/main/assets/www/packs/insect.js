/* 곤충 대탐험 시리즈 */
(function () {
  const { play, burstAt } = new Proxy({}, { get: (_, k) => (...a) => FX[k](...a) });
  const has = (d, ...ks) => ks.includes(d.body.kind);
  makeCreaturePack({
    id: 'insect', ko: '곤충', title: '곤충 대탐험', emoji: '🐞', color: '#E9A23B', bg: 'meadow',
    art: IART, cats: window.INSECT_CATS, items: window.INSECT,
    credit: '자료: 국립생물자원관, 런던 자연사박물관, 대학·정부 곤충 자료 등',
    mapText: (R) => `${R}야, 돋보기를 들고 풀숲으로 가 볼까? 어떤 곤충을 만나 볼까?`,
    actWord(d) {
      const k = d.body.kind;
      if (k === 'firefly') return '반짝반짝! 내 꼬리가 빛나!';
      if (k === 'cicada') return '맴맴맴맴~!';
      if (has(d, 'cricket', 'katydid')) return '귀뚤귀뚤~ 노래할게!';
      return { beetle: '영차영차! 나 힘세지?', butterfly: '팔랑팔랑~ 날아 볼까?', dragonfly: '쌩~ 하늘을 날아!', hymen: has(d, 'ant', 'leafcut', 'army') ? '영차! 친구들과 함께 일해!' : '붕붕붕~!', hopper: '폴짝! 높이 뛰었지?', bug: '살금살금~', fly: '앵앵~ 붕붕!' }[d.body.t] || '안녕!';
    },
    pitch: () => 1.7,
    act(el, d, i) {
      const t = d.body.t, k = d.body.kind;
      el.querySelectorAll('.bwL,.dwing,.wing').forEach(w => play(w, 'a-flutter', 1000));
      switch (t) {
        case 'beetle': play(el, 'a-wobble', 650); play(el.querySelector('.head'), 'a-pop', 500); sfx(k === 'firefly' ? 'sparkle' : 'thump'); if (k === 'firefly') burstAt(el, ['✨', '💛', '✨'], 10); else burstAt(el.querySelector('.head'), ['💪', '✨'], 5); break;
        case 'butterfly': case 'dragonfly': case 'fly': play(el, 'a-flyabout', 1800); sfx(t === 'fly' ? 'buzz' : 'flap'); burstAt(el, t === 'butterfly' ? ['🌸', '✨', '🌼'] : ['💨', '✨'], 6); break;
        case 'hymen': play(el, has(d, 'ant', 'leafcut', 'army') ? 'a-wobble' : 'a-flyabout', 1800); sfx(has(d, 'ant', 'leafcut', 'army') ? 'pop' : 'buzz'); burstAt(el, has(d, 'bee', 'bumble') ? ['🌼', '🍯', '✨'] : ['✨', '💪'], 6); break;
        case 'hopper': play(el, 'a-hop', 900); sfx(has(d, 'cricket', 'katydid') ? 'chirp' : 'boing'); burstAt(el, has(d, 'cricket', 'katydid') ? ['🎵', '🎶'] : ['🌿', '✨'], 6); break;
        case 'bug': play(el, k === 'cicada' ? 'a-pop' : 'a-wobble', 650); sfx(k === 'cicada' ? 'cicada' : k === 'strider' ? 'blub' : 'pop'); burstAt(el, k === 'cicada' ? ['🎵', '🎶', '☀️'] : ['💧', '✨'], 6); break;
      }
    },
    quiz: [
      { q: '알록달록한 날개를 가진 나비는 누구일까요?', ok: d => d.body.t === 'butterfly', no: d => ['beetle', 'grass', 'bee'].includes(d.cat) },
      { q: '뿔이나 큰턱이 있는 딱정벌레는 누구일까요?', ok: d => has(d, 'rhino', 'hercules', 'stag'), no: d => ['butterfly', 'dragon', 'water'].includes(d.cat) },
      { q: '물속이나 물 위에 사는 곤충은 누구일까요?', ok: d => has(d, 'diving', 'strider', 'waterbug', 'scorpion'), no: d => ['butterfly', 'bee'].includes(d.cat) },
      { q: '노래하는 곤충은 누구일까요?', ok: d => has(d, 'cicada', 'cricket', 'katydid'), no: d => ['butterfly', 'beetle', 'dragon'].includes(d.cat) },
      { q: '여럿이 모여 사는 개미는 누구일까요?', ok: d => has(d, 'ant', 'leafcut', 'army'), no: d => ['butterfly', 'dragon', 'beetle'].includes(d.cat) },
      { q: '밤에 빛을 내는 곤충은 누구일까요?', ok: d => has(d, 'firefly'), no: d => d.cat !== 'beetle' },
      { q: '커다란 눈과 네 장의 날개로 나는 잠자리는 누구일까요?', ok: d => d.body.t === 'dragonfly', no: d => ['beetle', 'bee', 'grass'].includes(d.cat) },
      { q: '꽃에서 꿀을 모으는 꿀벌은 누구일까요?', ok: d => has(d, 'bee'), no: d => ['beetle', 'grass', 'dragon'].includes(d.cat) },
      { q: '이 중에서 가장 큰 곤충은 누구일까요?', longest: d => d.len },
    ],
  });
})();

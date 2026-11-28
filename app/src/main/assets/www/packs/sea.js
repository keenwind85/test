/* 바다 대탐험 시리즈 */
(function () {
  const { play, burstAt, shake } = new Proxy({}, { get: (_, k) => (...a) => FX[k](...a) });
  const has = (d, ...ks) => ks.includes(d.body.kind);
  makeCreaturePack({
    id: 'sea', ko: '바다생물', title: '바다 대탐험', emoji: '🐳', color: '#1D7FC4', bg: 'reef',
    art: SART, cats: window.SEA_CATS, items: window.SEA,
    credit: '자료: NOAA Fisheries, FishBase, SeaLifeBase, 플로리다 자연사박물관, 호주 박물관 등',
    mapText: (R) => `${R}야, 바닷속으로 풍덩! 어떤 바다 친구를 만나러 갈까?`,
    actWord(d) {
      return { shark: '쉬익~ 헤엄치는 건 자신 있어!', ray: '팔랑팔랑~ 날개처럼 헤엄쳐!', whale: '푸우~ 물을 뿜었어!', pinni: '꺼억꺼억!', fish: '뻐끔뻐끔!', ceph: '내 다리 좀 봐! 꿈틀꿈틀!', crust: '집게발 딱딱!', jelly: '둥실둥실~', echino: '나는 천천히 움직여.', reptile: '첨벙첨벙!' }[d.body.t] || '안녕!';
    },
    pitch: (d) => ['whale', 'shark'].includes(d.body.t) ? 1.0 : ['fish', 'crust', 'echino'].includes(d.body.t) ? 1.7 : 1.4,
    act(el, d, i) {
      const t = d.body.t, head = el.querySelector('.head'), tail = el.querySelector('.tail');
      switch (t) {
        case 'whale': play(el, 'a-swim', 1200); sfx('whoosh'); setTimeout(() => { sfx('splash'); burstAt(head, ['💦', '💧', '💦'], 10); }, 300); if (d.len > 1000) setTimeout(shake, 300); break;
        case 'shark': case 'fish': play(el, 'a-swim', 1200); play(tail, 'a-swish', 900); sfx(t === 'shark' ? 'whoosh' : 'blub'); burstAt(head || el, ['🫧', '🫧', '✨'], 6); if (has(d, 'puffer')) play(el, 'a-pop', 500); break;
        case 'ray': el.querySelectorAll('.wing').forEach(w => play(w, 'a-flap', 900)); play(el, 'a-swim', 1200); sfx('whoosh'); break;
        case 'pinni': play(el, 'a-jump', 700); sfx('boing'); burstAt(el, ['💦', '🐟'], 6); break;
        case 'ceph': play(tail, 'a-wobble', 650); play(el, 'a-swim', 1200); sfx('blub'); burstAt(el, d.body.kind === 'octopus' || d.body.kind === 'giant' ? ['🫧', '💜', '🫧'] : ['🫧', '✨'], 7); break;
        case 'crust': el.querySelectorAll('.arm').forEach(a => play(a, 'a-pop', 500)); play(el, 'a-wobble', 650); sfx('crack'); setTimeout(() => sfx('crack'), 180); break;
        case 'jelly': play(el, 'a-pop', 500); play(tail, 'a-wobble', 650); sfx('sparkle'); burstAt(el, ['🫧', '✨', '💫'], 7); break;
        case 'echino': play(el, 'a-wobble', 650); sfx('pop'); burstAt(el, ['✨', '🐚'], 5); break;
        case 'reptile': el.querySelectorAll('.wing,.arm').forEach(w => play(w, 'a-flap', 900)); play(el, 'a-swim', 1200); sfx(has(d, 'penguin') ? 'peep' : 'splash'); burstAt(el, ['💦', '🫧'], 6); break;
      }
    },
    quiz: [
      { q: '숨을 쉬러 물 위로 올라오는 고래는 누구일까요?', ok: d => d.body.t === 'whale' && d.body.kind !== 'porpoise', no: d => ['fish', 'crust', 'floor'].includes(d.cat) },
      { q: '다리가 8개인 문어는 누구일까요?', ok: d => has(d, 'octopus', 'blueringed'), no: d => ['fish', 'shark', 'turtle'].includes(d.cat) },
      { q: '집게발이 있는 친구는 누구일까요?', ok: d => d.body.t === 'crust' && !has(d, 'krill', 'mantis'), no: d => ['fish', 'whale', 'turtle'].includes(d.cat) },
      { q: '상어는 누구일까요?', ok: d => d.body.t === 'shark', no: d => ['whale', 'turtle', 'ceph', 'crust'].includes(d.cat) },
      { q: '단단한 등딱지가 있는 바다거북은 누구일까요?', ok: d => has(d, 'turtle', 'leather'), no: d => ['fish', 'ceph', 'shark'].includes(d.cat) },
      { q: '별처럼 생긴 친구는 누구일까요?', ok: d => has(d, 'star'), no: d => d.body.t !== 'echino' },
      { q: '둥실둥실 떠다니는 해파리는 누구일까요?', ok: d => has(d, 'moon', 'manowar'), no: d => ['fish', 'shark', 'whale', 'crust'].includes(d.cat) },
      { q: '얼음 위에 사는 친구는 누구일까요?', ok: d => d.hab === 'ice', no: d => ['reef'].includes(d.hab) },
      { q: '이 중에서 가장 긴 바다 친구는 누구일까요?', longest: d => d.measure.startsWith('몸길이') && d.len },
    ],
  });
})();

/* 곤충·바다생물처럼 '살아 있는 생물' 시리즈를 만드는 공통 틀 */
(function () {
  const fmtL = (cm) => cm >= 100 ? `${+(cm / 100).toFixed(1)}m` : `${cm}cm`;
  const fmtW = (kg) => kg >= 1000 ? `${+(kg / 1000).toFixed(1)}톤` : kg >= 1 ? `${+kg.toFixed(1)}kg` : `${Math.round(kg * 1000)}g`;
  function compare(cm) {
    if (cm < 1) return '쌀알만큼 작아요';
    if (cm < 3) return '손톱만큼 작아요';
    if (cm < 8) return '손가락만 해요';
    if (cm < 20) return '손바닥만 해요';
    if (cm < 60) return '고양이만 해요';
    if (cm < 100) return '강아지만 해요';
    if (cm < 140) return '어린이 키만 해요';
    if (cm < 260) return '어른 키만 해요';
    if (cm < 600) return '자동차만큼 길어요';
    if (cm < 1500) return '버스만큼 길어요';
    return `버스 ${Math.round(cm / 1200)}대만큼 길어요`;
  }
  const short = (d) => d.ko.replace(/\s*\(.*\)$/, '');

  window.makeCreaturePack = function (o) {
    if (!o.items || !o.items.length) return null;
    const ART = o.art;
    const pack = {
      id: o.id, ko: o.ko, title: o.title, emoji: o.emoji, color: o.color, unit: o.unit || '마리', bg: o.bg,
      cats: o.cats, items: o.items, credit: o.credit, quiz: o.quiz,
      mapText: o.mapText, short,
      sub: (d) => d.sci,
      mini: (d) => ART.mini(d),
      scene: (hab, seed) => ART.scene(hab, seed),
      sceneFor: (d, seed) => ART.scene(d.hab, seed) + ART.place(d, 500, 236, 640, 330),
      catScene(c, seed) {
        const list = this.items.filter(d => d.cat === c.id), rep = list.find(d => d.id === c.rep), others = list.filter(d => d !== rep).slice(0, 2);
        return ART.scene(rep.hab, seed) + (others[0] ? ART.place(others[0], 170, 300, 260, 170, 'mini0') : '') + (others[1] ? ART.place(others[1], 830, 300, 260, 170, 'mini1') : '') + ART.place(rep, 500, 230, 460, 280);
      },
      sizeText(d) {
        if (!d.len) return '';
        return `${FX.J(d.measure, '은', '는')} 약 ${fmtL(d.len)}로, ${compare(d.len)}.`;
      },
      story(d) { return `${d.fact} ${d.habitat}에 살아요. ${this.sizeText(d)}`; },
      read(d, R) { return `${short(d)}. ${R}야, 이 친구는 ${FX.J(short(d), '이야', '야')}. ${this.story(d)}`; },
      chips(d) {
        const c = [`🏠 ${d.habitat}`, `🌍 ${d.range.join(', ')}`, `🍽️ ${d.diet}`];
        if (d.len) c.push(`📏 ${d.measure} 약 ${fmtL(d.len)}`);
        if (d.wt) c.push(`⚖️ 약 ${fmtW(d.wt)}`);
        return c;
      },
      lines(d, R) {
        const nm = short(d);
        const L = [`안녕, ${R}야! 나는 ${FX.J(nm, '이야', '야')}!`, o.actWord(d)];
        const t = d.diet.replace(/\(.*?\)/g, '').trim(), first = (x) => x.split(/[,/]/)[0].trim();
        if (/먹지 않/.test(d.diet)) L.push('다 자라면 거의 아무것도 먹지 않아!');
        else if (/암컷/.test(t)) L.push('엄마는 피를, 아빠는 꽃꿀을 먹어!');
        else if (t.startsWith('애벌레:')) L.push(`내 애벌레는 ${FX.J(first(t.slice(4)), '을', '를')} 먹어!`);
        else L.push(`나는 ${FX.J(first(t), '을', '를')} 먹어!`);
        L.push(`나는 ${d.habitat}에 살아!`);
        if (d.len) L.push(`내 ${FX.J(d.measure.replace(/\(.*\)/, ''), '은', '는')} ${fmtL(d.len)}쯤이야!`);
        return L;
      },
      pitch: o.pitch || (() => 1.5),
      act(el, d, i) {
        if (i === 0) { FX.play(el, 'a-jump', 700); sfx('peep'); FX.burstAt(el, ['💛', '✨'], 6); return; }
        o.act(el, d, i);
      },
    };
    (window.PACKS = window.PACKS || []).push(pack);
    return pack;
  };
})();

// 미니 얼굴 유형 진단 (P3) 문항과 선택지
// 문항·판별 팁 문구는 팀과 전문가 검토 후 여기만 고치면 된다.
window.OMF_QUIZ = [
  {
    id: 'face',
    title: '얼굴형이 어디에 가까운가요?',
    tip: '머리를 뒤로 넘기고 거울을 정면으로 보세요. 이마·광대·턱 중 가장 넓은 곳을 찾으면 돼요. 광대가 넓고 세로가 짧으면 둥근형, 세로가 길면 긴형, 턱선이 각지면 각진형, 이마와 광대가 비슷하고 턱이 갸름하면 계란형이에요.',
    options: [
      { value: 'round', label: '둥근형', svg: '<ellipse cx="30" cy="32" rx="22" ry="23"/>' },
      { value: 'long', label: '긴형', svg: '<ellipse cx="30" cy="32" rx="16" ry="27"/>' },
      { value: 'square', label: '각진형', svg: '<path d="M10 12 h40 v28 q0 14 -14 16 h-12 q-14 -2 -14 -16 z"/>' },
      { value: 'oval', label: '계란형', svg: '<path d="M30 6 C46 6 50 22 48 34 C46 48 38 58 30 58 C22 58 14 48 12 34 C10 22 14 6 30 6 Z"/>' }
    ]
  },
  {
    id: 'eye',
    title: '눈을 떴을 때 쌍꺼풀이 보이나요?',
    tip: '거울을 눈높이에 두고 정면을 보세요. 눈을 떴을 때 쌍꺼풀 선이 또렷하게 보이면 겉쌍, 눈을 감거나 아래를 볼 때만 보이면 속쌍, 선이 없으면 무쌍이에요.',
    options: [
      { value: 'mono', label: '무쌍', desc: '쌍꺼풀 선이 없어요', svg: '<path d="M6 34 Q30 14 54 34 Q30 48 6 34 Z"/><circle cx="30" cy="33" r="7" class="fill"/>' },
      { value: 'hooded', label: '속쌍', desc: '감을 때만 선이 보여요', svg: '<path d="M6 34 Q30 14 54 34 Q30 48 6 34 Z"/><path d="M10 30 Q30 14 50 30" class="thin"/><circle cx="30" cy="33" r="7" class="fill"/>' },
      { value: 'double', label: '겉쌍', desc: '떴을 때도 선이 보여요', svg: '<path d="M6 34 Q30 14 54 34 Q30 48 6 34 Z"/><path d="M8 26 Q30 6 52 26"/><circle cx="30" cy="33" r="7" class="fill"/>' }
    ]
  },
  {
    id: 'brow',
    title: '눈썹 모양은 어떤가요?',
    tip: '아무것도 그리지 않은 맨 눈썹을 보세요. 눈썹 산이 거의 없으면 일자, 가운데가 올라가면 아치형이에요. 숱이 적거나 꼬리가 눈꼬리보다 짧으면 옅은 눈썹이에요.',
    options: [
      { value: 'straight', label: '일자 눈썹', svg: '<path d="M8 30 Q30 26 52 30" class="thick"/>' },
      { value: 'arch', label: '아치형 눈썹', svg: '<path d="M8 36 Q26 16 52 30" class="thick"/>' },
      { value: 'thin', label: '옅고 짧은 눈썹', svg: '<path d="M14 32 Q28 26 40 30" class="thin"/>' }
    ]
  },
  {
    id: 'lip',
    title: '입술은 어떤 편인가요?',
    tip: '힘을 빼고 다문 입술을 보세요. 윗입술과 아랫입술 두께가 모두 얇으면 얇은 입술, 둘 다 도톰하면 도톰한 입술, 아랫입술만 두꺼우면 윗입술이 얇은 편이에요.',
    options: [
      { value: 'thin', label: '얇은 입술', svg: '<path d="M8 32 Q30 24 52 32 Q30 38 8 32 Z"/>' },
      { value: 'full', label: '도톰한 입술', svg: '<path d="M8 32 Q20 18 30 24 Q40 18 52 32 Q30 50 8 32 Z"/>' },
      { value: 'upper-thin', label: '윗입술이 얇은 편', svg: '<path d="M8 30 Q30 24 52 30 Q30 48 8 30 Z"/>' }
    ]
  },
  {
    id: 'tone',
    title: '피부톤은 어느 쪽인가요?',
    tip: '햇빛 아래에서 손목 안쪽 혈관을 보세요. 초록빛이 돌면 웜톤, 파랗거나 보랏빛이면 쿨톤에 가까워요. 금 액세서리가 더 잘 어울리면 웜톤, 은이 더 잘 어울리면 쿨톤이에요.',
    options: [
      { value: 'warm', label: '웜톤', desc: '금이 잘 어울려요', swatch: '#E8A37F' },
      { value: 'cool', label: '쿨톤', desc: '은이 잘 어울려요', swatch: '#D88FA6' }
    ]
  }
];

// 가진 화장품 (선택 문항)
window.OMF_OWNED = [
  { value: 'blush', label: '블러셔' },
  { value: 'shadow', label: '아이섀도' },
  { value: 'lip', label: '립 (틴트·립스틱)' },
  { value: 'shading', label: '쉐딩' }
];

window.OMF_LABEL = function (qid, value) {
  if (value === 'unknown') return qid === 'tone' ? '톤 모름' : '잘 모름';
  var q = window.OMF_QUIZ.filter(function (x) { return x.id === qid; })[0];
  if (!q) return value;
  var o = q.options.filter(function (x) { return x.value === value; })[0];
  return o ? o.label : value;
};

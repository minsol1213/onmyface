// 얼굴 유형 진단 문항과 선택지 (사업계획서: 얼굴형·눈 모양·피부톤)
// 문항·판별 팁 문구는 팀과 메이크업 전문가 검토 후 여기만 고치면 된다.
window.OMF_QUIZ = [
  {
    id: 'face',
    title: '얼굴형이 어디에 가까운가요?',
    tip: '머리를 뒤로 넘기고 거울을 정면으로 보세요. 광대가 넓고 세로가 짧으면 둥근형, 이마와 광대가 비슷하고 턱이 갸름하면 달걀형, 턱선이 각지면 각진형, 세로가 길면 긴형이에요.',
    options: [
      { value: 'round', label: '둥근형', svg: '<ellipse cx="30" cy="32" rx="22" ry="23"/>' },
      { value: 'oval', label: '달걀형', svg: '<path d="M30 6 C46 6 50 22 48 34 C46 48 38 58 30 58 C22 58 14 48 12 34 C10 22 14 6 30 6 Z"/>' },
      { value: 'square', label: '각진형', svg: '<path d="M10 12 h40 v28 q0 14 -14 16 h-12 q-14 -2 -14 -16 z"/>' },
      { value: 'long', label: '긴형', svg: '<ellipse cx="30" cy="32" rx="16" ry="27"/>' }
    ]
  },
  {
    id: 'eye',
    title: '눈을 떴을 때 쌍꺼풀이 보이나요?',
    tip: '거울을 눈높이에 두고 정면을 보세요. 눈을 떴을 때 쌍꺼풀 선이 또렷하면 겉쌍, 눈을 감거나 아래를 볼 때만 보이면 속쌍, 선이 없으면 무쌍이에요.',
    options: [
      { value: 'mono', label: '무쌍', desc: '쌍꺼풀 선이 없어요', svg: '<path d="M6 34 Q30 14 54 34 Q30 48 6 34 Z"/><circle cx="30" cy="33" r="7" class="fill"/>' },
      { value: 'hooded', label: '속쌍', desc: '감을 때만 보여요', svg: '<path d="M6 34 Q30 14 54 34 Q30 48 6 34 Z"/><path d="M10 30 Q30 14 50 30" class="thin"/><circle cx="30" cy="33" r="7" class="fill"/>' },
      { value: 'double', label: '겉쌍', desc: '떴을 때도 보여요', svg: '<path d="M6 34 Q30 14 54 34 Q30 48 6 34 Z"/><path d="M8 26 Q30 6 52 26"/><circle cx="30" cy="33" r="7" class="fill"/>' }
    ]
  },
  {
    id: 'tone',
    title: '피부톤은 어느 쪽인가요?',
    tip: '햇빛 아래에서 손목 안쪽 혈관을 보세요. 초록빛이 돌면 웜톤, 파랗거나 보랏빛이면 쿨톤, 둘 다 섞여 보이면 뉴트럴에 가까워요.',
    options: [
      { value: 'warm', label: '웜톤', desc: '금이 잘 어울려요', swatch: '#E8A37F' },
      { value: 'cool', label: '쿨톤', desc: '은이 잘 어울려요', swatch: '#D88FA6' },
      { value: 'neutral', label: '뉴트럴', desc: '둘 다 괜찮아요', swatch: '#DFA393' }
    ]
  }
];

// 써 보고 싶은 색조 제품 (여러 개 선택)
window.OMF_INTEREST = [
  { value: 'blush', label: '블러셔', icon: 'face_retouching_natural' },
  { value: 'shadow', label: '아이섀도', icon: 'visibility' },
  { value: 'lip', label: '립 (틴트·립스틱)', icon: 'mood' },
  { value: 'base', label: '쿠션·베이스', icon: 'opacity' }
];

window.OMF_LABEL = function (qid, value) {
  if (value === 'unknown' || !value) return qid === 'tone' ? '톤 모름' : (qid === 'face' ? '얼굴형 모름' : '눈매 모름');
  var q = window.OMF_QUIZ.filter(function (x) { return x.id === qid; })[0];
  if (!q) return value;
  var o = q.options.filter(function (x) { return x.value === value; })[0];
  return o ? o.label : value;
};

// 결과 화면 이름 (예: 둥근 얼굴 · 속쌍 · 웜톤)
window.OMF_TYPE_NAME = function (a) {
  var face = { round: '둥근 얼굴', oval: '달걀형 얼굴', square: '각진 얼굴', long: '긴 얼굴' }[a.face] || '얼굴형 모름';
  return [face, window.OMF_LABEL('eye', a.eye), window.OMF_LABEL('tone', a.tone)].join(' · ');
};

// 결과 화면에서 보여 줄 "이 유형에 잘 맞는 제품 특징" (전문가 자문 전 초안)
window.OMF_FIT = {
  face: {
    round: '광대 바깥에서 사선으로 펴는 블러셔, 세로 길이를 살리는 하이라이터',
    oval: '대부분의 블러셔 위치가 잘 어울려요. 발색이 은은한 제형이 편해요',
    square: '둥글게 펴지는 크림 블러셔, 턱선을 부드럽게 하는 쉐딩',
    long: '가로로 넓게 펴는 블러셔, 앞볼 위주의 발색'
  },
  eye: {
    mono: '아이홀보다 넓게 펴지는 섀도, 눈꼬리 포인트 컬러',
    hooded: '쌍꺼풀 위까지 올라가는 그라데이션 섀도, 번짐 적은 아이라이너',
    double: '쌍꺼풀 라인 안쪽 펄 섀도, 음영 섀도 팔레트'
  },
  tone: {
    warm: '코랄·피치·브릭 계열',
    cool: '로즈·라벤더·베리 계열',
    neutral: '말린 장미·누드 핑크 계열'
  }
};

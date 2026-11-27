// OnMyFace 화면 연결 스크립트
// 하단 탭바와 주요 버튼을 각 화면 파일로 연결한다.
(function () {
  var PAGES = {
    'explore-home': 'index.html',   // 홈/탐색 → 얼굴 비율 스캔 (첫 화면)
    'ai-custom-guide': 'guide.html', // 맞춤 가이드
    'my-vanity': 'pouch.html',      // 내 파우치 / 내 화장대
    'look-kits': 'kit.html'         // 룩 키트
  };

  function go(url, delay) {
    if (delay) setTimeout(function () { location.href = url; }, delay);
    else location.href = url;
  }

  function text(el) {
    return (el.textContent || '').replace(/\s+/g, ' ').trim();
  }

  // 클릭 시 이동 (기존 버튼 동작은 그대로 두고 뒤에 이동만 추가)
  function linkButton(el, url, delay) {
    if (!el) return;
    el.style.cursor = 'pointer';
    el.addEventListener('click', function () { go(url, delay); });
  }

  // 기존 동작 대신 이동만 하도록 바꿈
  function replaceButton(el, url) {
    if (!el) return;
    el.style.cursor = 'pointer';
    el.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      go(url);
    }, true);
  }

  function findButton(label) {
    var all = document.querySelectorAll('button, a');
    for (var i = 0; i < all.length; i++) {
      if (text(all[i]).indexOf(label) !== -1) return all[i];
    }
    return null;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';

    // 1) 하단 탭바 + data-path 가 붙은 모든 요소
    document.querySelectorAll('[data-path]').forEach(function (el) {
      var url = PAGES[el.getAttribute('data-path')];
      if (!url) return;
      if (el.tagName === 'A') el.setAttribute('href', url);
      else replaceButton(el, url);
    });

    // 2) 화면별 버튼 연결
    if (page === 'index') {
      // 스캔 완료 → 분석 애니메이션이 끝난 뒤 맞춤 가이드로 이동
      linkButton(document.getElementById('btn-capture'), 'guide.html', 1800);
      linkButton(findButton('파우치 화장품 스캔'), 'pouch.html');
    }

    if (page === 'guide') {
      var back = document.querySelector('header button');
      if (back && text(back) === 'arrow_back') replaceButton(back, 'index.html');
      linkButton(document.getElementById('retry-detect-btn'), 'index.html', 900);
      replaceButton(document.getElementById('look-kit-btn'), 'kit.html');
    }

    if (page === 'pouch') {
      // 사진 찍어 화장품 추가 → 스캔 화면
      replaceButton(document.getElementById('camera-scan-btn'), 'index.html');
    }

    // 3) 불러오지 못한 로고 이미지는 글자 로고로 대체
    document.querySelectorAll('img[alt="onmyface_logo"]').forEach(function (img) {
      function swap() {
        var span = document.createElement('span');
        span.textContent = 'OnMyFace';
        span.style.cssText = 'font-weight:700;font-size:18px;color:#A8616B;letter-spacing:-0.02em;white-space:nowrap';
        img.replaceWith(span);
      }
      if (img.complete && img.naturalWidth === 0) swap();
      else img.addEventListener('error', swap);
    });
  });
})();

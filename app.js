// OnMyFace 앱 미리보기 화면 연결 스크립트 (scan / guide / pouch / kit)
// 랜딩(index.html)의 "앱 화면" 링크로 들어오는 화면들이다.
// 하단 탭바와 모든 버튼이 눌렀을 때 반응하도록 연결한다.
(function () {
  var PAGES = {
    'landing': 'index.html',        // 소개(랜딩) 첫 화면
    'explore-home': 'scan.html',    // 홈/탐색 → 얼굴 비율 스캔
    'ai-custom-guide': 'guide.html', // 맞춤 가이드
    'my-vanity': 'pouch.html',      // 내 파우치 / 내 화장대
    'look-kits': 'kit.html'         // 룩 키트
  };

  var SOON = '앱 출시 후 쓸 수 있는 기능이에요';

  function toast(msg) {
    if (window.OMF) { window.OMF.toast(msg); return; }
    alert(msg);
  }
  function track(name, props) { if (window.OMF) window.OMF.track(name, props); }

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

  // 기존 동작 대신 지정한 동작만 하도록 바꿈
  function replaceButton(el, fn) {
    if (!el) return;
    el.style.cursor = 'pointer';
    el.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (typeof fn === 'string') go(fn); else fn(e);
    }, true);
  }

  function findButton(label, root) {
    var all = (root || document).querySelectorAll('button, a');
    for (var i = 0; i < all.length; i++) {
      if (text(all[i]).indexOf(label) !== -1) return all[i];
    }
    return null;
  }

  // 상단 "앱 미리보기" 안내 띠: 소개 페이지로 돌아가는 길과 사전 신청을 항상 보여 준다
  function addPreviewBar() {
    var bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;left:0;right:0;top:calc(56px + env(safe-area-inset-top,0px));z-index:45;' +
      'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 12px;' +
      'background:#1A1A1A;color:#fff;font-size:12px;line-height:16px;font-weight:600';
    bar.innerHTML =
      '<a href="index.html" style="display:flex;align-items:center;gap:2px;color:#fff;text-decoration:none">' +
      '<span class="material-symbols-outlined" style="font-size:16px">chevron_left</span>앱 미리보기 화면이에요</a>' +
      '<a href="join.html?entry=preview" style="padding:4px 10px;border-radius:999px;background:#A8616B;color:#fff;text-decoration:none;white-space:nowrap">출시 알림 받기</a>';
    document.body.appendChild(bar);
    var main = document.querySelector('main');
    if (main) main.style.paddingTop = 'calc(' + (getComputedStyle(main).paddingTop || '56px') + ' + 28px)';
  }

  function setPill(btn, on) {
    if (on) {
      btn.classList.add('bg-gray-900', 'text-pure-white');
      btn.classList.remove('bg-pure-white', 'border', 'border-gray-100', 'text-gray-600');
    } else {
      btn.classList.remove('bg-gray-900', 'text-pure-white');
      btn.classList.add('bg-pure-white', 'border', 'border-gray-100', 'text-gray-600');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = (location.pathname.split('/').pop() || 'scan.html').replace(/\.html$/, '') || 'scan';
    track('app_preview_view', { screen: page });
    addPreviewBar();

    // 1) 하단 탭바 + data-path 가 붙은 모든 요소
    document.querySelectorAll('[data-path]').forEach(function (el) {
      var url = PAGES[el.getAttribute('data-path')];
      if (!url) return;
      if (el.tagName === 'A') el.setAttribute('href', url);
      else replaceButton(el, url);
    });

    // 2) 모든 화면 공통: 알림·프로필·정보 버튼
    document.querySelectorAll('[aria-label="알림"], [aria-label="내 프로필"]').forEach(function (b) {
      replaceButton(b, function () { toast(SOON); });
    });

    // 3) 화면별 버튼 연결
    if (page === 'scan') {
      // 스캔 완료 → 분석 애니메이션이 끝난 뒤 맞춤 가이드로 이동
      linkButton(document.getElementById('btn-capture'), 'guide.html', 1800);

      var mesh = document.querySelector('main svg.absolute');
      replaceButton(document.getElementById('btn-grid'), function () {
        if (!mesh) return;
        var hidden = mesh.style.display === 'none';
        mesh.style.display = hidden ? '' : 'none';
        toast(hidden ? '얼굴 가이드선을 켰어요' : '얼굴 가이드선을 껐어요');
      });
      var light = document.getElementById('btn-light');
      if (light) light.addEventListener('click', function () {
        toast(light.classList.contains('text-white') ? '뷰티 조명 필터를 껐어요' : '뷰티 조명 필터를 켰어요');
      });
      replaceButton(document.getElementById('btn-flip'), function () {
        toast('미리보기에서는 카메라를 쓰지 않아요');
      });
      replaceButton(document.getElementById('btn-album'), function () {
        toast('지금은 사진 없이 질문으로 진단해요');
        go('quiz.html', 900);
      });

      // 스캔 모드 탭
      var colorTab = findButton('퍼스널 컬러 진단');
      var pouchTab = findButton('파우치 화장품 스캔');
      replaceButton(colorTab, function () { toast('피부톤은 진단 질문에서 확인해요'); go('quiz.html', 900); });
      replaceButton(pouchTab, 'pouch.html');
      replaceButton(findButton('실시간 눈매 스캔'), function () { toast('지금 보고 있는 화면이에요'); });
    }

    if (page === 'guide') {
      var back = document.querySelector('header button');
      if (back && text(back) === 'arrow_back') replaceButton(back, 'scan.html');
      replaceButton(document.querySelector('[aria-label="가이드 정보"]'), function () {
        toast('영상 속 메이크업을 내 얼굴 기준으로 바꿔 주는 화면이에요');
      });
      replaceButton(document.getElementById('flip-camera-btn'), function () {
        toast('미리보기에서는 카메라를 쓰지 않아요');
      });
      linkButton(document.getElementById('retry-detect-btn'), 'scan.html', 900);
      replaceButton(document.getElementById('look-kit-btn'), 'kit.html');

      // 대체 가이드 시트의 2순위 "선택" 버튼
      var modal = document.getElementById('substitute-modal');
      var confirm = document.getElementById('confirm-substitute');
      var pick = modal ? findButton('선택', modal) : null;
      if (pick && confirm) {
        var picked = false;
        replaceButton(pick, function () {
          picked = !picked;
          pick.textContent = picked ? '선택됨' : '선택';
          pick.classList.toggle('bg-gray-900', picked);
          pick.classList.toggle('text-pure-white', picked);
          confirm.textContent = picked ? '에뛰드 카페 싱글(4,200원)로 계속 진행' : '보유 제품(롬앤 2번 컬러)으로 계속 진행';
        });
        replaceButton(confirm, function () {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          toast(picked ? '대체 제품 [에뛰드 카페 싱글]을 적용했어요' : '내 화장대 [롬앤 베러 댄 아이즈 2번] 컬러를 적용했어요');
        });
      }
    }

    if (page === 'pouch') {
      // 사진 찍어 화장품 추가 → 스캔 화면
      replaceButton(document.getElementById('camera-scan-btn'), 'scan.html');
      replaceButton(findButton('관리하기'), function () { toast('등록한 화장품 관리는 ' + SOON.replace('쓸 수 있는 기능이에요', '열려요')); });

      // 필터 칩: 누르면 해당 구역만 보여 준다
      var groups = {};
      document.querySelectorAll('main section').forEach(function (sec) {
        var h = sec.querySelector('h3');
        if (!h) return;
        var t = text(h);
        if (t.indexOf('그대로 사용') !== -1) groups.owned = sec;
        else if (t.indexOf('대체') !== -1) groups.swap = sec;
        else if (t.indexOf('꼭 필요한') !== -1) groups.need = sec;
      });
      var pills = [
        [findButton('전체 6개'), null],
        [findButton('보유템'), 'owned'],
        [findButton('대체템'), 'swap'],
        [findButton('꼭 필요한 1'), 'need']
      ];
      pills.forEach(function (p) {
        replaceButton(p[0], function () {
          pills.forEach(function (q) { if (q[0]) setPill(q[0], q === p); });
          Object.keys(groups).forEach(function (k) {
            groups[k].style.display = !p[1] || p[1] === k ? '' : 'none';
          });
        });
      });
    }

    if (page === 'kit') {
      // 체크한 제품만 합계에 반영
      var boxes = document.querySelectorAll('article input[type="checkbox"]');
      var totalEl = findButton('바로 구매하기') ? document.querySelector('aside span.text-\\[20px\\]') : null;
      var labelEl = document.querySelector('aside span.text-\\[12px\\]');
      var buy = document.getElementById('buyKitBtn');
      function price(article) {
        var el = article.querySelector('span.text-\\[16px\\]');
        return el ? parseInt(text(el).replace(/[^0-9]/g, ''), 10) || 0 : 0;
      }
      function update() {
        var sum = 0, n = 0;
        boxes.forEach(function (b) {
          if (b.checked) { n += 1; sum += price(b.closest('article')); }
        });
        if (totalEl) totalEl.textContent = '₩' + sum.toLocaleString('ko-KR');
        if (labelEl) labelEl.textContent = '선택 ' + n + '종 합계';
        if (buy) {
          buy.disabled = n === 0;
          buy.style.opacity = n === 0 ? '0.5' : '';
        }
      }
      boxes.forEach(function (b) { b.addEventListener('change', update); });
      update();
    }

    // 4) 불러오지 못한 로고 이미지는 글자 로고로 대체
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

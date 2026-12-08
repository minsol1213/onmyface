// OnMyFace 랜딩 공통 스크립트
// - 유입 경로(UTM·크리에이터) 저장
// - 측정 이벤트 기록 (기능 정의서 5장)
// - 토스트 알림, 제휴 링크 노출 측정, 하단 고정 CTA 숨김
(function () {
  // ── 팀이 채워 넣을 값 ─────────────────────────────
  var CONFIG = {
    // Google Analytics 4 측정 ID (예: 'G-XXXXXXX'). 비어 있으면 브라우저 안에만 기록한다.
    GA_ID: '',
    // 사전 신청을 받을 주소 (Google Apps Script 웹앱, Supabase 함수 등).
    // 비어 있으면 신청 내용이 방문자 브라우저에만 저장되고 팀에는 전달되지 않는다.
    SIGNUP_ENDPOINT: ''
  };

  var SRC_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'creator', 'video'];

  function getJSON(store, key, fallback) {
    try { var v = store.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function setJSON(store, key, value) {
    try { store.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  // 유입 경로: 주소에 꼬리표가 있으면 이번 방문 동안 기억한다
  var params = new URLSearchParams(location.search);
  var src = getJSON(sessionStorage, 'omf_src', {});
  var found = false;
  SRC_KEYS.forEach(function (k) { if (params.get(k)) { src[k] = params.get(k); found = true; } });
  if (found) setJSON(sessionStorage, 'omf_src', src);

  // GA4 연결 (ID가 있을 때만)
  if (CONFIG.GA_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CONFIG.GA_ID, { send_page_view: false });
  }

  function track(name, props) {
    var data = Object.assign({}, getJSON(sessionStorage, 'omf_src', {}), props || {});
    if (window.gtag) window.gtag('event', name, data);
    var log = getJSON(localStorage, 'omf_events', []);
    log.push({ event: name, data: data, at: new Date().toISOString() });
    setJSON(localStorage, 'omf_events', log.slice(-500));
    if (window.console && console.debug) console.debug('[OMF]', name, data);
  }

  // 토스트
  var toastTimer;
  function toast(message) {
    var el = document.getElementById('omf-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'omf-toast';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translate(-50%,8px);z-index:9999;max-width:calc(100% - 32px);' +
        'padding:10px 16px;border-radius:12px;background:#1A1A1A;color:#fff;font-size:13px;line-height:18px;font-weight:600;' +
        'box-shadow:0 6px 20px rgba(0,0,0,.18);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;text-align:center';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.style.opacity = '1';
    el.style.transform = 'translate(-50%,0)';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translate(-50%,8px)';
    }, 2400);
  }

  // 화면에 절반 이상 보이면 한 번 실행
  function onceVisible(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { io.disconnect(); fn(); }
      });
    }, { threshold: 0.5 });
    io.observe(el);
  }

  function observeAffiliate(root) {
    (root || document).querySelectorAll('[data-affiliate]:not([data-observed])').forEach(function (a) {
      a.setAttribute('data-observed', '1');
      var product = a.getAttribute('data-affiliate');
      onceVisible(a, function () { track('affiliate_impression', { product: product }); });
      a.addEventListener('click', function () { track('affiliate_click', { product: product }); });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-page');
    if (page) track('page_view', { page: page });

    // data-track="이벤트" data-track-props='{"..."}' 가 붙은 요소는 누를 때 기록
    document.querySelectorAll('[data-track]').forEach(function (el) {
      el.addEventListener('click', function () {
        var props = {};
        try { props = JSON.parse(el.getAttribute('data-track-props') || '{}'); } catch (e) {}
        track(el.getAttribute('data-track'), props);
      });
    });

    // 요금 섹션 노출
    var pricing = document.getElementById('s8');
    if (pricing) onceVisible(pricing, function () { track('pricing_view'); });

    observeAffiliate();

    // 하단 고정 CTA: S8·S10이 보이면 숨김
    var sticky = document.getElementById('sticky-cta');
    var hideTargets = document.querySelectorAll('[data-hide-sticky]');
    if (sticky && hideTargets.length && 'IntersectionObserver' in window) {
      var visible = new Set();
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
        });
        var hide = visible.size > 0 || window.scrollY < 200;
        sticky.style.transform = hide ? 'translateY(120%)' : 'translateY(0)';
      }, { threshold: 0.15 });
      hideTargets.forEach(function (t) { io.observe(t); });
      window.addEventListener('scroll', function () {
        var hide = visible.size > 0 || window.scrollY < 200;
        sticky.style.transform = hide ? 'translateY(120%)' : 'translateY(0)';
      }, { passive: true });
    }
  });

  window.OMF = {
    config: CONFIG,
    track: track,
    toast: toast,
    observeAffiliate: observeAffiliate,
    get: function (key, fallback) { return getJSON(localStorage, key, fallback); },
    set: function (key, value) { setJSON(localStorage, key, value); },
    getSession: function (key, fallback) { return getJSON(sessionStorage, key, fallback); },
    setSession: function (key, value) { setJSON(sessionStorage, key, value); },
    source: function () { return getJSON(sessionStorage, 'omf_src', {}); }
  };
})();

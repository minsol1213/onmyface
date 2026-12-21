# OnMyFace (온마페)

얼굴 맞춤 매칭으로 **신생 화장품 브랜드**와 그 제품이 잘 맞을 **고객**을 이어 주는 체험 플랫폼의 웹사이트입니다.
사업계획서 1단계(2027년 2~4월)의 "진단 웹페이지 매칭용 개편 · 체험 신청 페이지 · 브랜드용 캠페인 신청서 · 리포트 양식 시안"을 담았습니다.

## 화면

| 파일 | 화면 | 누구를 위한 화면 |
|---|---|---|
| `index.html` | 첫 화면 (서비스 소개, 이용 방법, 체험 예시, FAQ) | 고객 |
| `quiz.html` | 얼굴 유형 진단 (얼굴형 · 눈 모양 · 피부톤 + 관심 제품, 사진 없음) | 고객 |
| `result.html` | 진단 결과 + 잘 맞는 색조 + 체험 신청 버튼 | 고객 |
| `join.html` | 무료 체험 신청 (연락처, 개인정보·후기 표시 동의) | 고객 |
| `brand.html` | 브랜드 안내 (진행 방식, 반응 리포트 예시, 요금, 캠페인 신청서) | 브랜드 |
| `thanks.html` | 신청 완료 (`?type=brand`면 브랜드용 문구) | 공통 |
| `privacy.html` | 개인정보 처리방침 (초안) | 공통 |
| `admin.html` | 신청자 보기 (비밀번호 필요, 검색 노출 안 됨) | 팀 전용 |

사이트에 나오는 브랜드·제품·리포트 수치는 모두 **예시**이며 화면에도 그렇게 표시되어 있습니다.

## 신청 저장

- 체험 신청과 브랜드 신청은 `api/signup.js`가 받아 **비공개 Vercel Blob 저장소(onmyface-signups, 서울 리전)**에 한 건씩 JSON으로 저장합니다. 경로: `tester/…json`, `brand/…json`
- `admin.html`은 `api/admin/list.js`로 목록을 불러옵니다. 비밀번호는 Vercel 환경 변수 `ADMIN_PASSWORD`에 있습니다. 바꾸려면 Vercel 대시보드 → Settings → Environment Variables에서 값을 바꾸고 다시 배포하세요.
- 매칭 단계에서 데이터베이스(Postgres 등)로 옮길 때는 저장된 JSON을 그대로 불러오면 됩니다.

## 파일 구성

- `assets/site.js` — 유입 경로(UTM) 저장, 측정 이벤트 기록, 토스트, 신청 보내기(`OMF.submit`). 신청 받는 주소는 `/api/signup`으로 연결되어 있고, GA4 ID는 아직 비어 있습니다. 고객 신청은 `kind: 'tester'`, 브랜드 신청은 `kind: 'brand'`로 보냅니다.
- `assets/quiz-data.js` — 진단 문항, 관심 제품, 결과 화면의 "잘 맞는 색조" 문구 (전문가 자문 전 초안)
- `assets/tw.js` — 공통 색·글꼴 설정 (`DESIGN.md` 기준, 분홍 배경 `pink-soft`·`pink-line` 추가)

## 측정 이벤트

`page_view`, `cta_try_click`, `quiz_start`, `quiz_answer`, `quiz_complete`, `result_view`, `tester_apply_click`, `tester_signup_submit`, `brand_link_click`, `brand_cta_click`, `pricing_view`, `brand_request_submit`, `share_click`
GA4 ID가 없으면 브라우저의 `localStorage.omf_events`에만 쌓입니다.

## 배포

빌드 과정이 없는 정적 HTML입니다. Vercel에서 Framework Preset을 **Other**로 두면 됩니다.
로컬 확인: `python -m http.server 5173` 후 http://localhost:5173

## 참고

- 디자인 토큰: `DESIGN.md`
- 이전 Stitch 원본 화면 캡처: `screenshots/`

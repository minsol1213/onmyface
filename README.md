# OnMyFace (온마페)

좋아하는 메이크업 영상을 내 얼굴과 내 화장품 기준으로 바꿔 주는 서비스의 **랜딩페이지 MVP**입니다.
앱을 만들기 전에 "돈을 낼 사람이 있는가"를 검증하는 것이 목적입니다. (기준 문서: 랜딩페이지 MVP 기능 정의서 v1.1)

## 화면

| 파일 | 화면 (기능 정의서 ID) |
|---|---|
| `index.html` | P1 메인 랜딩 (첫 화면, S1~S10) |
| `quiz.html` | P3 사진 없는 미니 얼굴 유형 진단 |
| `result.html` | P4 진단 결과 + 샘플 가이드 |
| `join.html` | P5 사전 신청 |
| `thanks.html` | P6 신청 완료 |
| `privacy.html` | P7 개인정보 처리방침 · 이용 안내 (초안) |

### 앱 미리보기 화면

랜딩 S4의 "앱 화면" 링크로 들어가는 출시 예정 앱의 화면 예시입니다. 상단에 "앱 미리보기" 띠가 붙습니다.

| 파일 | 화면 |
|---|---|
| `scan.html` | AR 얼굴 비율 스캔 |
| `guide.html` | 내 얼굴 맞춤 가이드 |
| `pouch.html` | 내 파우치 매칭 & 분석 |
| `kit.html` | 스마트 비교 & 룩 키트 |

버튼 연결은 `app.js` 한 곳에 모여 있습니다.

## 파일 구성

- `assets/site.js` — 유입 경로(UTM) 저장, 측정 이벤트 기록, 토스트, 제휴 링크 노출 측정. **맨 위 `CONFIG`에 GA4 ID와 신청 받을 주소를 넣어야 실제로 수집됩니다.**
- `assets/quiz-data.js` — 진단 문항·선택지·판별 팁
- `assets/guide-data.js` — 결과 화면의 가이드 문구 (얼굴형 4 × 눈 3 위치 설명 + 피부톤 3버전 색 추천, 전문가 검토 전 초안)
- `assets/tw.js` — 공통 색·글꼴 설정 (`DESIGN.md` 기준)

## 측정 이벤트

`page_view`, `cta_try_click`, `quiz_start`, `quiz_answer`, `quiz_complete`, `guide_view`, `affiliate_impression`, `affiliate_click`, `pricing_view`, `subscribe_intent_click`, `signup_submit`
(기능 정의서 5장). GA4 ID가 없으면 브라우저의 `localStorage.omf_events`에만 쌓입니다.

## 배포

빌드 과정이 없는 정적 HTML입니다. Vercel에서 Framework Preset을 **Other**로 두면 됩니다.
로컬 확인: `python -m http.server 5173` 후 http://localhost:5173

## 참고

- 디자인 토큰: `DESIGN.md`
- Stitch 원본 화면 캡처: `screenshots/`

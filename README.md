# 퍼스널클린 홈페이지 (`personalclean-home`)

퍼스널클린(에어컨 분해세척 · 보일러·수도배관 청소 · 학교·준공 청소) 공식 홈페이지입니다.
파일 하나짜리 정적 사이트(`index.html` + `images/`)로, 빌드 과정 없이 Vercel · Cloudflare Pages 등에 그대로 올릴 수 있습니다.

## 폴더 구성

```
index.html     메인 홈페이지 (디자인·글·견적 신청 폼·스크립트·SEO 메타·JSON-LD 모두 포함)
aircon.html    서비스 전용 페이지 — /aircon  에어컨 완전분해 세척
boiler.html    서비스 전용 페이지 — /boiler  보일러 배관 청소
pipe.html      서비스 전용 페이지 — /pipe    수도배관 청소
school.html    서비스 전용 페이지 — /school  학교·관공서·준공·기타청소
service.css    서비스 페이지 공통 스타일 (메인 디자인 토큰 재사용)
service.js     서비스 페이지 FAQ 아코디언 스크립트
vercel.json    /aircon·/boiler·/pipe·/school → 각 .html 로 리라이트(cleanUrls=false). 구글 서치콘솔 확인 파일(google463f269abd8ec1ba.html)이 308 리다이렉트 없이 200으로 바로 응답되도록 cleanUrls 대신 명시적 rewrite 사용
images/        현장 사진·시공 사례 이미지 + 로고(logo.png)·파비콘(favicon.png)·공유 이미지(og-image.jpg 1200×630, 새 3D 로고)·푸터 브랜드 카드(brand-card.jpg 900×900)
google463f269abd8ec1ba.html  구글 서치콘솔 소유권 확인 파일 (원문 그대로)
robots.txt     검색 로봇 수집 허용 (*, Yeti, Googlebot, bingbot) + Sitemap 주소
sitemap.xml    메인 + 서비스 4개 URL + 주요 시공 사진 image sitemap
```

## 검색엔진(네이버) SEO
- `<head>`에 title·description·keywords·canonical·OpenGraph·Twitter 카드·JSON-LD(LocalBusiness·WebSite·FAQPage)가 들어 있습니다.
- 네이버 서치어드바이저(`https://searchadvisor.naver.com`) 등록 시 소유확인 메타 태그(`naver-site-verification`)는 네이버 계정에서 사이트 추가 후 발급받아 `<head>`에 넣습니다.
- 메인의 앵커(`#services`, `#cases`, `#faq`, `#quote`)는 sitemap에 넣지 않고, 메인(`/`)과 서비스 전용 페이지 4개(`/aircon`, `/boiler`, `/pipe`, `/school`)를 sitemap에 넣습니다. 서비스 페이지는 각각 고유 title·description·canonical·OG·JSON-LD(Service·FAQPage·BreadcrumbList)를 가집니다.
- 서비스 페이지의 견적 버튼은 메인 견적 폼(`/#quote`)으로, 시공 사례 카드는 메인 시공사례(`/#cases`)로 연결됩니다.

## 운영 보드 연동 (이미 연결되어 있음)

견적 신청 폼은 퍼스널클린 운영 보드(`https://personalclean.vercel.app`)의 API 와 통신합니다.

| 시점 | 요청 | 동작 |
|---|---|---|
| 페이지를 열 때 | `GET https://personalclean.vercel.app/api/closed-dates` | 대표가 예약 마감한 일정 `{ closed_dates:["2026-12-25", ...], slots:{"2026-12-24":["오전","14:00~16:00"]} }` 을 받아 옴. 실패하면 조용히 무시 |
| 폼 제출 | `POST https://personalclean.vercel.app/api/homepage-inquiry` | 운영 보드 `[💰 견적]` 탭에 `상담중` 카드로 자동 접수 |

- 견적 폼의 '희망 날짜'는 커스텀 달력에서 고릅니다. 지난 날짜와 종일 마감한 날짜는 달력 버튼 자체가 `disabled`(클릭 불가)로 그려지고, `마감` 배지가 붙습니다. 부분 마감(오전/오후/특정 시간) 날짜는 클릭할 수 있고 `일부`/`오전X`/`오후X` 배지가 붙습니다. 값은 기존처럼 hidden input `#date` 에 `YYYY-MM-DD` 로 들어갑니다.
- 부분 마감 날짜를 고르면 `#timeSlot` 의 해당 시간대 옵션(`오전 9~12시` / `오후 1~5시`)이 `disabled` + `(마감)` 이 되고(이미 선택돼 있었으면 초기화), 직접 입력한 특정 시간(예: `14:00~16:00`)은 안내 문구만 보여 주며 제출은 막지 않습니다.
- 정상 접수(`접수되었습니다!`) 시 `#resultText` · `#copyBtn` · `#recentWrap`(최근 문의 내역)은 화면에 표시하지 않고, `#recentWrap` 은 어떤 경우에도 화면에 보이지 않습니다.
- 종일 마감된 날짜를 고르면 `"선택하신 날짜는 예약이 마감되었습니다. 다른 날짜를 골라 주세요."` 안내 후 제출이 막힙니다.
- 외부 요청이 막힌 환경(픽클 미니앱 샌드박스 등)에서는 fetch 실패를 조용히 무시하고, 기존처럼 **문의 내용을 정리해 문자(010-2263-3973)로 복사**하는 안내로 넘어갑니다.
- API 주소가 바뀌면 `index.html` 안 `window.PCHome` 의 `API_BASE` 한 곳만 고치면 됩니다.
- 서버 쪽 준비(DB SQL)는 운영 보드 저장소(`guatn3331-max/personal_clean`)의 `supabase_homepage_upgrade.sql` 및 README 16번을 참고하세요.

## 배포 방법 (대표 확인 후)

### Vercel
1. Vercel → **Add New… → Project** → GitHub 저장소 `guatn3331-max/personalclean-home` 선택
2. Framework Preset: **Other**, Root Directory: `./`, Build Command / Output Directory: 비움
3. Deploy → 발급되는 `*.vercel.app` 주소 확인
4. 나중에 도메인이 준비되면 Project → Settings → Domains 에서 `personalclean.kr` 같은 도메인을 추가하고, 도메인 업체 DNS 에 Vercel 이 안내하는 레코드를 넣습니다.

### Cloudflare Pages
1. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git**
2. 저장소 `personalclean-home` 선택, Framework preset: **None**, Build command: 비움, Build output directory: `/`
3. Save and Deploy

## 로컬에서 미리 보기

`index.html` 을 브라우저로 열면 디자인은 그대로 보입니다.
(`file://` 에서는 외부 API 요청이 CORS 로 막혀 문자 복사 안내로 동작합니다. 웹 배포 후에는 자동 접수가 됩니다.)

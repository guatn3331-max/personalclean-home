# 퍼스널클린 홈페이지 (`personalclean-home`)

퍼스널클린(에어컨 분해세척 · 보일러·수도배관 청소 · 학교·준공 청소) 공식 홈페이지입니다.
파일 하나짜리 정적 사이트(`index.html` + `images/`)로, 빌드 과정 없이 Vercel · Cloudflare Pages 등에 그대로 올릴 수 있습니다.

## 폴더 구성

```
index.html     홈페이지 전체 (디자인·글·견적 신청 폼·스크립트 모두 포함)
images/        현장 사진·시공 사례 이미지 42개 + 로고(logo.png)·파비콘(favicon.png)
```

## 운영 보드 연동 (이미 연결되어 있음)

견적 신청 폼은 퍼스널클린 운영 보드(`https://personalclean.vercel.app`)의 API 와 통신합니다.

| 시점 | 요청 | 동작 |
|---|---|---|
| 페이지를 열 때 | `GET https://personalclean.vercel.app/api/closed-dates` | 대표가 예약 마감한 날짜 목록(`["2026-12-25", ...]`)만 받아 옴. 실패하면 조용히 무시 |
| 폼 제출 | `POST https://personalclean.vercel.app/api/homepage-inquiry` | 운영 보드 `[💰 견적]` 탭에 `상담중` 카드로 자동 접수 |

- 견적 폼의 '희망 날짜'는 커스텀 달력에서 고릅니다. 지난 날짜와 대표가 마감한 날짜는 달력 버튼 자체가 `disabled`(클릭 불가)로 그려지고, 마감 날짜에는 `마감` 배지가 붙습니다. 값은 기존처럼 hidden input `#date` 에 `YYYY-MM-DD` 로 들어갑니다.
- 마감된 날짜를 고르면 `"선택하신 날짜는 예약이 마감되었습니다. 다른 날짜를 골라 주세요."` 안내 후 제출이 막힙니다.
- 접수 성공 시 `"접수되었습니다! 확인 후 010-2263-3973으로 연락드리겠습니다."` 안내가 뜹니다.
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

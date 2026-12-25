# 2027 TeRaS 테니스클럽 웹앱 — 공식 마크 · Supabase 실시간 연동 배포판

테니스 클럽 **TeRaS(테라스)** 회원을 위한 출석·경기 기록·대회 운영 웹앱입니다.
`index.html` 하나만 열어도 동작하며(로컬 저장 모드), `config.js`에 Supabase URL·anon key를 넣으면 **여러 회원의 폰에서 같은 기록을 실시간으로 함께 보는 모드**로 켜집니다.

- **대상 시즌**: 2027년
- **기본 회원**: 기존 TeRaS 회원 **51명 명단**(김효성 외) 그대로 탑재
- **TeRaS 공식 마크**: 흰 배경 + 빨간 라켓 2개 + 초록 테니스공 + `TeRaS` / `SINCE 2018` / `Tennis Club` 이미지를 웹용으로 다듬어 헤더·히어로·파비콘에 삽입

## 들어 있는 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 앱 전체 (HTML + CSS + JS + 마크 data URI가 한 파일에 포함된 단일 정적 웹앱) |
| `config.js` | Supabase 연결 설정 (`supabaseUrl`, `supabaseAnonKey`). **비워 두면 로컬 저장 모드** |
| `supabase-schema.sql` | Supabase SQL Editor에 한 번 붙여넣고 Run 하는 완전한 스키마 (표 9개 · RLS · Realtime) |
| `vercel.json` | Vercel 정적 배포용 캐시 헤더·기본 라우팅 설정 |
| `README.md` | 이 안내문 |
| `assets/teras-logo.png` | TeRaS 공식 마크 512×512 (고해상도 · `og:image` · 공식 마크 원본) |
| `assets/favicon.png` | 파비콘 / apple-touch-icon 겸용 180×180 |

> 헤더 로고·히어로 마크·파비콘은 `index.html` 안에 축소 **data URI**로도 들어 있어서, `index.html` 한 파일만 따로 열거나 복사해도 마크가 깨지지 않습니다.

---

## 1. 빠른 시작 (로컬 저장 모드)

1. `index.html`을 Chrome / Edge / Safari / 모바일 브라우저로 엽니다.
2. 끝! 별도 설치·로그인·서버 없이 바로 동작합니다.
3. `config.js`가 비어 있으면 **외부 CDN 스크립트를 전혀 불러오지 않고**, 입력한 내용은 이 브라우저의 `localStorage`(키 `teras-tnt-v1`)에만 저장됩니다.
4. 상단 헤더에는 현재 저장 방식 배지가 표시됩니다: `● 로컬 저장`.

> 기기마다 저장소가 따로이므로, 다른 기기와 옮기려면 **운영자 탭 → JSON 내보내기(백업) → 다른 기기에서 JSON 불러오기(복원)** 를 쓰거나, 아래 2번의 **Supabase 실시간 연동**을 설정하세요.

### 2027년 1월 1일 이전 (시즌 시작 전)

- 메인 화면에 **“2027년 1월 1일부터 출석 기록 시작”** 안내 배너가 표시되고 출석·예고 입력이 잠깁니다.
- 이 기간에는 헤더의 **시범모드**에서 출석·경기 결과·참가신청을 미리 연습할 수 있습니다.
- 2027년 1월 1일(한국시간)부터 실제 출석 기록이 시작됩니다.

---

## 2. Supabase 실시간 연동 설정 (배포용)

### ① Supabase 프로젝트 만들기

1. <https://supabase.com> 에 로그인하고 **New project** 를 누릅니다. (무료 플랜으로 충분)
2. 프로젝트 이름(예: `teras-tnt`), 데이터베이스 비밀번호, 지역(가까운 곳: `Northeast Asia (Seoul)`)을 정하고 만듭니다. 준비에 1~2분 걸립니다.

### ② `supabase-schema.sql` 실행

1. Supabase 대시보드 왼쪽 메뉴 **SQL Editor → New query** 를 엽니다.
2. 이 폴더의 `supabase-schema.sql` 내용을 **전부** 붙여넣고 **Run** 을 누릅니다.
3. “Success”가 나오면 완료입니다. 한 번에 만들어지는 것:
   - 표 9개: `teras_members`, `teras_daily_attendance`, `teras_daily_forecasts`, `teras_daily_matches`, `teras_tournaments`, `teras_tournament_entries`, `teras_tournament_groups`, `teras_tournament_matches`, `teras_settings`
   - 행 단위 보안(RLS) 활성화 + 클럽 공용 anon 정책
   - Realtime 발행(publication)에 표 9개 등록
   - 여러 번 실행해도 안전합니다(`IF NOT EXISTS` / 이미 있으면 건너뜀).

### ③ 연결 값(URL · anon key) 입력 — 아래 둘 중 하나

**방법 A — `config.js`에 미리 넣기 (배포 시 모든 기기에 적용 · 추천)**

1. Supabase 대시보드 → **Project Settings → API** (또는 **Connect**)에서
   - **Project URL** (예: `https://abcdefghijklmnop.supabase.co`)
   - **anon public** 키 (또는 publishable key)
   를 복사합니다.
2. `config.js`의 아래 두 칸에 붙여넣고 저장합니다.

```js
window.TERAS_CONFIG = {
  supabaseUrl: "https://abcdefghijklmnop.supabase.co",
  supabaseAnonKey: "eyJhbGciOi...",
};
```

**방법 B — 앱 안에서 입력 (배포 후에도 바꿀 수 있음)**

1. `index.html`을 열고 상단 **운영자** 버튼 → PIN `2027` 로그인 → **운영자** 탭을 엽니다.
2. 맨 위 **“실시간 연동 설정 (Supabase)”** 에서 Project URL과 anon key를 붙여넣습니다.
3. **저장하고 연결** → **연결 테스트** 순서로 누릅니다.
4. 여기서 입력한 값은 그 브라우저의 `localStorage`에만 저장되며, `config.js` 값보다 우선합니다. **연결 해제(로컬 모드)** 로 끄면 `config.js` 값이 있어도 로컬 저장 모드로 동작합니다.

### ④ 현재 로컬 데이터 서버로 올리기 (첫 연결 시 한 번)

연결하면 상단 배지가 `● 로컬 저장` → `● 연결 중…` → `● 실시간 연동` 으로 바뀝니다.

서버가 아직 비어 있으면 운영자 탭의 설정 영역에 **“서버가 비어 있어요”** 안내와 함께
**`현재 로컬 데이터(회원 51명 · 대회 5개 · 일일 기록 N일치) 서버로 올리기`** 버튼이 나타납니다.

- 버튼을 **한 번** 누르면 회원 51명, 샘플 대회 5개, 이 브라우저에 저장돼 있던 일일 기록·출석 예고·참가 신청·대진·경기 결과·설정이 서버로 한 번에 올라갑니다.
- 올린 뒤에는 다른 회원의 폰에서 같은 주소를 열면 서버 데이터를 불러오고, 한 사람이 출석·결과를 저장하면 **Realtime(`postgres_changes`) 구독**으로 다른 기기에 즉시 반영됩니다.
- 서버에 이미 데이터가 있을 때 같은 버튼을 누르면 확인 창이 뜬 뒤 이 기기의 로컬 데이터로 덮어씁니다(서버에만 있는 항목은 남습니다).

### ⑤ 확인

- 운영자 탭 → **연결 테스트**: “연결 테스트 성공 — Supabase 표를 확인했습니다…” 가 나오면 정상입니다.
- 두 기기(또는 브라우저 두 개)에서 같은 주소를 열고 한쪽에서 출석 체크 → 다른 쪽 화면이 1~2초 안에 갱신되는지 확인하세요.
- 헤더 배지 색: 회색/초록 = 로컬 저장, 노랑 = 연결 중…, 라임 = 실시간 연동, 빨강 = 연결 오류. 배지를 누르면 상태 안내 또는 재시도/설정으로 이동합니다.

> **⚠️ 보안 주의**
> `anon public key`는 브라우저에 들어가는 공개용 키입니다. 이 스키마의 RLS 정책은 앱 링크와 anon key를 아는 사람이면 누구나 출석·경기 결과·대회 기록을 읽고 고칠 수 있게 해 둡니다. **클럽 회원끼리만 링크를 공유하세요.** `service_role` 키(비밀 키)는 절대 `config.js`·`index.html`에 넣지 마세요. 공개 범위를 좁히려면 `supabase-schema.sql` 맨 위 주석을 참고해 Supabase Auth 로그인을 붙이세요.

---

## 3. TeRaS 공식 마크 삽입 위치

원본 이미지(`흰 배경 · 빨간 라켓 2개 · 초록 테니스공 · TeRaS · SINCE 2018 · Tennis Club`)를 Pillow로 다듬어(흰 배경 잡티 제거 → 내용 영역만 잘라 정사각형 흰 캔버스 중앙에 약 4.5% 여백 → 리사이즈) 아래에 넣었습니다.

| 위치 | 파일 / 방식 | 비율 유지 |
| --- | --- | --- |
| 상단 헤더 브랜드 로고 | 흰색 둥근 배지 안에 마크 data URI(128px) — 기존 `T +` 대신, 옆에 `TeRaS / TENNIS CLUB` 텍스트 유지 | `object-fit: contain` |
| 메인 히어로 (`#073d31` 짙은 포레스트 그린) | 흰색 둥근 카드(`.hero-logo-card`) 안에 마크 data URI(320px) | 카드 정사각형, `object-fit: contain` — `SINCE 2018` 잘리지 않음 |
| 파비콘 | `<link rel="icon">` 64px data URI + `assets/favicon.png` 180px | 정사각형 |
| apple-touch-icon | `assets/favicon.png` (180×180) | 정사각형 |
| OG 이미지 | `assets/teras-logo.png` (512×512) | 정사각형 |
| 공식 마크 원본 | `assets/teras-logo.png` (512×512) | 정사각형 |

- `index.html` 안의 data URI는 빌드(`build.py`) 때 `assets/teras-logo.png`·`assets/favicon.png`에서 자동 생성됩니다.
- **배포 후 SNS 공유 미리보기**를 제대로 쓰려면 `<meta property="og:image" content="assets/teras-logo.png">` 를 배포 주소 기준 절대 URL(예: `https://내주소.vercel.app/assets/teras-logo.png`)로 바꿔 주세요. (파일 경로는 그대로 `assets/teras-logo.png`)

---

## 4. 배포 (Vercel / Netlify / GitHub Pages)

정적 파일만 있으므로 빌드 과정이 없습니다. `teras-tnt-web/` 폴더(또는 zip)를 그대로 올리세요. `teras-tnt-web/vercel.json`에 캐시 헤더가 들어 있어 Vercel에서는 그대로 적용됩니다.

### Vercel — 가장 쉬운 방법 (드래그 앤 드롭)
1. `config.js`에 Supabase 값을 넣었다면 저장합니다. (앱 안에서만 입력할 계획이면 비워 둬도 됩니다.)
2. <https://vercel.com/drop> 에 `teras-tnt-web` 폴더(또는 `teras-tnt-web.zip`)를 끌어다 놓습니다.
3. 로그인한 뒤 프로젝트 이름을 정하고 **Deploy** → `https://프로젝트이름.vercel.app` 주소가 나옵니다.
4. 로그아웃 상태로 배포했다면 사이트가 사라지지 않게 **Claim Project** 를 눌러 계정으로 가져오세요.
5. 배포 후 `https://프로젝트이름.vercel.app/config.js` 가 열리는지 확인합니다. (나중에 `config.js`를 고쳤다면 다시 배포하거나, 앱의 운영자 탭에서 설정을 바꾸면 됩니다.)

> 명령줄을 쓴다면: `npx vercel --prod` 를 `teras-tnt-web` 폴더에서 실행합니다.

### Netlify Drop
1. <https://app.netlify.com/drop> 에 `teras-tnt-web` 폴더를 끌어다 놓습니다.
2. 배포가 끝나면 `https://랜덤이름.netlify.app` 주소가 나옵니다. (무료 계정에 로그인하면 사이트를 계속 관리할 수 있습니다.)

### GitHub Pages
1. GitHub에 새 저장소(예: `teras-tnt`)를 만들고 `teras-tnt-web` 폴더 안의 파일들(`index.html`, `config.js`, `assets/…` 등)을 올립니다.
2. 저장소 **Settings → Pages → Build and deployment** 에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)` 로 저장합니다.
3. 잠시 뒤 `https://아이디.github.io/저장소이름/` 에서 열립니다. (`vercel.json`은 GitHub Pages에서 쓰이지 않습니다.)

### 배포 후
- 주소가 나오면 **대회 안내 → 사이트 공유 → 링크 복사**로 단체방에 공유하세요.
- Supabase를 연결했다면 **운영자 탭 → 현재 로컬 데이터 서버로 올리기**를 한 번 실행해 회원 51명·샘플 대회를 서버에 올립니다.
- 배포 도메인을 Supabase 대시보드에 따로 등록할 필요는 없습니다(정적 앱 + anon key 방식).

---

## 5. 시범모드 (연습용 데이터) — 서버와 완전 격리

헤더의 **시범모드** 버튼을 누르면 실제 데이터와 **완전히 분리된 연습용 데이터**로 앱을 체험합니다.

- 기준 시각: **2027년 1월 5일(화) 09:00** (연습을 위해 2027 시즌으로 가정)
- 미리 들어 있는 연습 데이터: 출석 8명(1명 귀가), 오전/오후/저녁 예고, 일일 경기 결과, `TeRaS 신년 이벤트 대회` 참가 신청 11명(회원 10 + 게스트 1) — 금배 2 · 은배 3 · 동배 2 · 국화 2 · 개나리 2 로 5개 등급이 골고루 들어 있어 3가지 대진 방식을 바로 체험할 수 있습니다. 회원 51명도 성별에 맞는 등급(남 금배·은배·동배 / 여 국화·개나리)으로 배정되어 있습니다.
- 운영자 PIN 없이 운영자 기능(대진 편성, 회원 관리, 대회 관리 등)도 연습할 수 있습니다.
- **시범모드에서는 절대 서버(Supabase)에 읽거나 쓰거나 덮어쓰지 않습니다.**
  - 출석·결과·참가신청 등 어떤 조작도 서버로 전송되지 않고 `localStorage`에도 저장되지 않습니다(메모리의 연습 데이터만 바뀜).
  - 시범모드 중에는 다른 기기의 실시간 변경도 연습 화면을 덮어쓰지 않으며, 운영자 탭의 실시간 연동 설정 입력·버튼도 잠깁니다.
  - **현재 로컬 데이터 서버로 올리기** 도 시범모드에서는 동작하지 않습니다.
- 시범모드에서 바꾼 내용은 즉시 원상복구됩니다.
  - 헤더의 **시범모드 ON** 버튼 또는 배너의 **시범모드 나가기** → 실제 데이터(서버 연결 시 서버 최신 상태)로 복귀
  - 배너의 **연습 데이터 초기화** → 연습 데이터를 처음 상태로 되돌림
- 시범모드는 페이지를 새로고침해도 자동으로 종료됩니다.

---

## 6. 운영자 모드 · 기본 PIN

- 헤더의 **운영자** 버튼 또는 대회 영역의 **운영자** 탭에서 PIN을 입력합니다.
- **기본 PIN: `2027`**
- 인증 상태는 새로고침하거나 일반 화면으로 이동하면 다시 인증해야 합니다(메모리 유지 방식).
- 시범모드에서는 PIN 없이 운영자 기능을 체험할 수 있습니다.
- PIN을 바꾸고 싶으면 `index.html` 안의 `var ADMIN_PIN = '2027';` 값을 수정하세요. (정적 파일에 들어가는 간단한 잠금입니다. 민감한 개인정보는 넣지 마세요.)
- 운영자 탭의 **실시간 연동 설정 (Supabase)** 은 운영자 로그인(또는 시범모드 체험 화면)에서만 보입니다.

---

## 7. 기능 요약

### 상단 헤더
- TeRaS 공식 마크 배지 + `TeRaS TENNIS CLUB` 로고, `2027 SEASON`
- **저장 방식 배지**: `● 로컬 저장` / `● 연결 중…` / `● 실시간 연동` / `● 연결 오류` (누르면 재시도·설정 안내)
- **사용설명서** 모달(일반회원용 / 운영자용), **시범모드** 토글, **운영자** 버튼

### 오늘의 테니스 (일일 출석 및 경기 기록)
- 2027년 1월 1일부터 출석 기록 시작 안내 배너 + 시범모드 안내
- 본인 이름 입력(회원 51명 자동완성) → **출석 체크** (하루 1회, 중복 거부)
- **지금 코트에 있는 사람 N명**: 이름을 누르면 경기결과 입력 모달
  - 오늘 승 / 패 / 무, **상대 / 파트너**, **점수** 입력, 2027년 누적 성적 미리보기
  - **집에 가요**(결과 저장 후 코트 목록에서 제외), **오늘 기록 삭제**, 귀가 후 재출석 가능
- **몇 시에 만날까?** (오전 / 오후 / 저녁 출석 예고)
  - 회원당 하루 1건만 집계, 다른 시간대를 고르면 자동 변경
  - 오전 12:00, 오후 18:00 자동 마감 + 운영자 수동 마감 토글

### 일일 기록 TOP 10 (2027년 누적 · 정규/이벤트 대회 성적 제외)
- 정렬 기준 탭: **출석 / 승점 / 다승 / 다패 / 다무 / 승률**, **전체 현황 보기** 모달(전 회원 + 이름 검색)
- **승점 = 승 × 3 + 무 × 1 · 패 0점**, **승률 = 승 ÷ (승 + 패 + 무) × 100 · 미경기 미집계**

### 분기·이벤트 대회
- 대회 선택 드롭다운, **대회 공지 카드**, 요약 지표(참석 인원, 전체/완료 경기, 사용 코트, 정규 분기대회 진행 수, 추가 대회 완료 수)
- **이벤트 참가신청**: 회원/비회원(게스트) 구분, 성별·등급(남 금배·은배·동배 / 여 국화·개나리 — 성별에 따라 선택지 전환), 정원 카운트, **대회 시작 1시간 전 마감**, **6자리 신청 확인 코드** 발급, 확인 코드로 취소
- 기본 샘플 대회 5개(모두 **예시·초안**): `TeRaS 신년 이벤트 대회`(2027.01.10 19:00) + 1~4분기 정규대회

### 탭 메뉴

| 탭 | 내용 |
| --- | --- |
| **대회 안내** | 운영 안내, 대회 정보 카드, **사이트 공유 — 링크 복사** |
| **대진표** | **대진 3종 자동 편성 — KDK · 등급별 대진 · 밸런스 섞기**(운영자/시범모드), 현재 편성 방식 배지, 조별 경기 카드에 점수(0~99 정수, 동점 불가) 입력·저장, 다른 방식으로 다시 편성·삭제 |
| **조별 순위** | 승수 → 득실차 → 연장자(출생연도, 미입력은 마지막) → 신청순, 동률 공동 순위 |
| **연간 기록** | 2027 정규 분기대회·이벤트 대회 누적 현황 + 이름 검색 |
| **운영자** | **실시간 연동 설정 (Supabase)**, 대회 추가/수정/삭제·공지 게시·완료, 출석 예고 마감 토글, 회원 51명 추가/수정/삭제, JSON 내보내기/불러오기, 전체 초기화 |

### 등급 체계 — 금배 · 은배 · 동배 · 국화 · 개나리

| 등급 | 코드 | 성별 | 밸런스 실력 점수 |
| --- | --- | --- | --- |
| **금배** | `A` | 남 | 3 |
| **국화** | `GUK` | 여 | 2.5 |
| **은배** | `B` | 남 | 2 |
| **동배** | `C` | 남 | 1 |
| **개나리** | `GAE` | 여 | 1 |

- 회원관리·참가신청에서 성별을 고르면 등급 선택지가 그 성별에 맞게 바뀝니다(남 또는 미선택: 금배·은배·동배 / 여: 국화·개나리).
- 성별을 바꿔 맞지 않는 등급이 되면 그 등급은 비워지고 다시 선택하도록 안내합니다.
- **기존 데이터 호환**: 이미 저장된 `A`/`B`/`C`(금배/은배/동배)와 빈 값(`''`)은 그대로 읽히고 표시됩니다. 여성 회원에게 예전에 `A/B/C`로 저장된 값은 그대로 유지하고 회원관리 드롭다운에 `금배 (기존)`처럼 표시합니다. 별칭 `국화`/`개나리`/`F_GUK`/`F_GAE`/`금배`/`은배`/`동배`도 읽을 때 정규 코드로 바꿔 줍니다.
- 등급 미입력은 성별 기준 기본 등급으로 취급합니다(남 → 동배, 여 → 개나리; 점수 1).
- DB: `teras_members.level` · `teras_tournament_entries.level` 은 `text` 컬럼이고 **CHECK 제약이 없어** 스키마 변경 없이 `GUK`/`GAE` 값을 그대로 저장합니다.

### 대진 자동 편성 규칙 — 3가지 방식 (KDK · 등급별 대진 · 밸런스 섞기)

대진표 탭에서 방식을 고르고 **선택한 방식으로 자동 편성**을 누릅니다. 대진이 이미 있으면 **다른 방식으로 다시 편성**(확인 후 기존 대진·점수 삭제)으로 방식을 바꿀 수 있습니다. 현재 편성 방식은 대진표 상단 배지(`KDK` / `등급별 대진` / `밸런스 섞기`)에 표시됩니다.

- 공통: 참가 신청자 기준, **최소 4명부터 편성** · **조당 4~7명**(5~7명 우선) · **개인당 정확히 4경기** · 조별 선택 코트 배정 · 승수 → 득실차 → 연장자 순위
- **KDK (기본)**: 조당 5~7명 우선, 필요 시 4명 (예: 8→4+4, 9→5+4, 11→6+5, 15→5+5+5) · **여성 4명 이상이면 여성 전용조 우선**(그 안에서 국화·개나리 순) · 비슷한 등급(금배·국화·은배·동배·개나리 순)끼리 편성 · 파트너/상대 반복 최소화
- **등급별 대진**: 금배 → 은배 → 동배 → 국화 → 개나리 등급별로 조 편성 · 한 등급이 8명 이상이면 `금배-1조`, `금배-2조` 처럼 분할 · 4명 미만 등급은 인접 등급과 묶어 통합조(`금배·은배 통합조`, `국화·개나리 여성조`, `금배·은배·동배 통합조` 등)로 만들어 누락 0명 · 조 이름에 등급이 그대로 표시
- **밸런스 섞기**: 실력 순(금배 → 국화 → 은배 → 동배 = 개나리) 정렬 후 스네이크(지그재그) 배분으로 모든 조에 등급을 골고루 섞고 조 평균 등급 점수 차이를 최소화 · 복식 팀 배정은 **금배 3 · 국화 2.5 · 은배 2 · 동배 1 · 개나리 1** 실력 점수로 양 팀 점수 합 차이가 최소가 되도록 하면서 파트너/상대 반복 최소화(같은 파트너와 4경기 중 최대 2경기) · 결과 화면에 조별 등급 분포(`금2 · 은3 · 동2`, `국2 · 개2`), `평균 구력`, `팀 점수차 평균`, 경기별 `팀 점수` 를 표시
- 저장된 대진은 `draw.mode`(`kdk`/`tier`/`balance`)·`draw.modeLabel` 로 기록되며, `mode` 가 없는 기존 대진은 기본 **KDK** 로 호환됩니다. (Supabase 에서는 `teras_settings` 표의 `draw_modes` JSONB 행으로 동기화 — 스키마 변경 없음)

### 연간 기록 계산
- 출석: 2027년 일일 출석 체크 일수
- 대진이 확정된 대회의 참가자(회원) 기준, **게스트·비회원은 제외**
- **정규 분기대회**: 참가 5점 + 승리당 3점 / **이벤트 대회**: 참석 1점 + 승리당 0.3점
- 정렬: 포인트 → 승 → 출석 → 이름

---

## 8. Supabase 데이터 구조 (앱 상태 ↔ 표 매핑)

`supabase-schema.sql`과 `index.html`은 1:1로 맞춰져 있습니다.

| 앱 데이터 (`teras-tnt-v1`) | Supabase 표 | 주요 컬럼 |
| --- | --- | --- |
| `members[]` (회원 51명) | `teras_members` | `id, name, gender, level, birth_year, note, is_guest, created_at` — `level`: `A`(금배) · `B`(은배) · `C`(동배) · `GUK`(국화) · `GAE`(개나리) · `''` |
| `daily[date].checks[memberId]` `{at, left, leftAt}` | `teras_daily_attendance` | `date, member_id, checked_in_at, checked_out_at` (`checked_out_at` 값이 있으면 귀가) |
| `daily[date].arrivals[memberId]` `{period, at}` | `teras_daily_forecasts` | `date, member_id, slot(am/pm/eve), updated_at` — PK(date, member_id) 회원당 하루 1건 |
| `daily[date].results[memberId]` `{wins, losses, draws, partner, score, updatedAt}` | `teras_daily_matches` | `id('dm:날짜:회원id'), date, member_id, wins, losses, draws, partner, opponent, result, score, created_at, updated_at` |
| `arrivalClosed {am,pm,eve}` | `teras_settings` | `key='arrival_closed'`, `value` jsonb |
| `tournaments[]` 기본 정보 | `teras_tournaments` | `id, title, kind(regular/event), quarter, date, start_time, game_format, court_count, courts[], location, capacity, is_public, status(open/done), is_sample, notes, draw_created_at, created_at` |
| `tournaments[].applicants[]` `{id, code, memberId, name, birthYear, gender, level, at}` | `teras_tournament_entries` | `id, tournament_id, member_id, name, is_member, birth_year, gender, level, confirm_code, created_at` |
| `tournaments[].draw.groups[]` `{name, womenOnly, playerIds}` | `teras_tournament_groups` | `tournament_id, group_index, group_name, women_only, player_ids[], updated_at` |
| `tournaments[].draw.matches[]` `{id, no, group, round, court, teamA, teamB, scoreA, scoreB, updatedAt}` | `teras_tournament_matches` | `id, tournament_id, group_index, group_name, no, round, court, team_a[2], team_b[2], score_a, score_b, winner(자동 계산), updated_at` |
| `tournaments[].draw.mode` · `modeLabel` (`kdk`/`tier`/`balance`) | `teras_settings` | `key='draw_modes'`, `value` jsonb 예: `{"t-ny":"balance"}` — 대진이 있는 대회가 있을 때만 행이 있고, 행이 없으면 기본 KDK |
| `version, year, app` | `teras_settings` | `key='app_meta'`, `value` jsonb |

### 동작 방식
- **초기 로드**: 연결되면 9개 표를 모두 읽어 앱 상태로 변환합니다. 서버가 비어 있으면 로컬 상태를 유지하고 “서버로 올리기” 버튼을 안내합니다.
- **변경 저장(낙관적 UI + 롤백)**: 저장할 때마다 이전 서버 상태와 현재 상태를 비교(diff)해 **바뀐 행만** `upsert`/`delete` 합니다. 서버 저장이 실패하면 화면을 **직전 서버 상태로 되돌리고** 경고 알림을 띄웁니다. 네트워크 오류면 배지가 `● 연결 오류`로 바뀝니다.
- **실시간 반영**: 9개 표의 `postgres_changes`를 구독하다가 변경 이벤트가 오면 서버의 최신 상태를 다시 불러와 화면을 갱신합니다(잠깐의 연속 이벤트는 묶어서 1번만 불러옴).
- **오프라인/오류 시**: 마지막으로 받은 데이터가 `localStorage`에 남아 있어 로컬 저장 모드로 계속 쓸 수 있고, 배지 클릭·**다시 연결**로 재시도합니다.

---

## 9. JSON 백업 / 복원

운영자 탭 → **데이터 관리**

- **JSON 내보내기(백업)**: 회원, 일일 출석·예고·경기 결과, 출석 예고 마감 설정, 대회(참가 신청·대진·경기 결과)를 모두 담은 `teras-tnt-backup-YYYY-MM-DD.json` 파일을 내려받습니다.
- **JSON 불러오기(복원)**: 백업 파일을 선택하면 내용을 확인한 뒤 현재 데이터를 교체합니다. (Supabase 연결 중이면 서버에도 반영됩니다.)
- **전체 초기화**: 모든 기록을 지우고 기본 상태(TeRaS 회원 51명 + 예시 대회 5개)로 되돌립니다. 되돌릴 수 없습니다.
- 시범모드에서는 JSON 불러오기가 막혀 있습니다.

> 카카오톡·인스타그램 등 앱 내 브라우저에서는 파일 다운로드가 제한될 수 있으니 Safari / Chrome 으로 열어 백업하세요.

---

## 10. 문제 해결

- **배지가 `● 로컬 저장`이에요** → `config.js`가 비어 있거나 앱에서 연결을 해제한 상태입니다. 운영자 탭 → 실시간 연동 설정에서 URL·anon key를 넣고 **저장하고 연결**을 누르세요.
- **배지가 `● 연결 오류`예요** → 배지를 누르면 다시 연결을 시도합니다. 아래 메시지를 확인하세요.
  - *“Supabase에 표가 없습니다…”* → SQL Editor에서 `supabase-schema.sql`을 실행했는지 확인.
  - *“RLS 보안 정책 때문에 막혔습니다…”* → `supabase-schema.sql`을 다시 실행(정책 재생성).
  - *“anon key가 올바르지 않습니다…”* → Project Settings → API의 **anon public** 키를 다시 복사.
  - *“서버에 연결할 수 없습니다…”* → 인터넷 연결 확인 후 **다시 연결**.
- **연결됐는데 “서버가 비어 있어요”** → 정상입니다. 운영자 탭의 **현재 로컬 데이터 서버로 올리기**를 한 번 누르세요.
- **다른 기기에 변경이 안 보여요** → 두 기기 모두 `● 실시간 연동`인지, 같은 Supabase URL을 쓰는지 확인하세요. Realtime 발행 등록은 스키마가 해 두지만, 대시보드 **Database → Publications → supabase_realtime** 에서 표 9개가 체크됐는지 확인할 수 있습니다. 화면을 새로고침하거나 배지를 눌러 다시 연결해도 최신 상태를 불러옵니다.
- **입력한 내용이 사라졌어요** → 로컬 모드에서는 브라우저 방문 기록/사이트 데이터를 지웠거나 다른 기기에서 연 경우입니다. 이전 기기의 JSON 백업을 **운영자 → JSON 불러오기**로 복원하세요.
- **시범모드에서 바꾼 값이 실제에 반영되지 않아요** → 정상입니다. 시범모드는 실제 데이터·서버와 분리되어 있으며 나가면 원래대로 돌아옵니다.
- **운영자 로그인이 안 돼요** → 기본 PIN은 `2027` 입니다. 시범모드가 켜져 있으면 PIN 없이 운영자 화면이 열립니다.
- **대진 자동 편성이 안 돼요** → 참가 신청자가 4명 이상인지, 대회가 공개 상태인지 확인하세요. 이미 대진이 있으면 **다른 방식으로 다시 편성**에서 방식을 고르고 **선택한 방식으로 다시 편성**을 누르세요.
- **알림·모달이 안 닫혀요** → 모달 바깥(어두운 배경)을 누르거나 `Esc` 키를 누르세요.
- **마크가 보이지 않아요** → `index.html` 안에 data URI가 들어 있어 단독 파일로도 보입니다. `assets/teras-logo.png`·`assets/favicon.png`가 같은 폴더에 있는지 확인하세요.

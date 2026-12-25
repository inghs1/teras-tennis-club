/* ============================================================================
   2027 TeRaS 테니스클럽 — Supabase 실시간 연동 설정 파일 (config.js)
   ============================================================================
   ▶ 이 파일에 URL과 키를 넣으면 앱이 자동으로 Supabase 실시간 연동 모드로 켜집니다.
   ▶ 비워 두면(기본값) 앱은 이 브라우저에만 저장하는 "로컬 저장" 모드로 동작하며,
     외부 CDN(supabase-js) 스크립트를 전혀 불러오지 않습니다.

   [설정 순서 — 세 단계]
   1) https://supabase.com 에서 새 프로젝트를 만듭니다. (무료 플랜으로 충분)
   2) Supabase 대시보드 → 왼쪽 SQL Editor → New query 에
      이 폴더의 supabase-schema.sql 내용을 전부 붙여넣고 Run 을 누릅니다.
      (표 9개 · RLS 정책 · Realtime 발행 등록이 한 번에 만들어집니다. 여러 번 실행해도 안전)
   3) Supabase 대시보드 → Project Settings → API (또는 Connect) 에서
      · "Project URL"        → 아래 supabaseUrl 에 붙여넣기
      · "anon public" 키      → 아래 supabaseAnonKey 에 붙여넣기
      (따옴표 안에만 넣으면 됩니다. 예: "https://abcdefghijklmnop.supabase.co")

   [보안 주의 — 꼭 읽어 주세요]
   · anon public key 는 브라우저(앱)에 들어가는 공개용 키입니다. 비밀 키가 아니에요.
     대신 이 앱 주소와 anon key 를 아는 사람은 누구나 출석·경기 결과·대회 기록을
     읽고 고칠 수 있습니다. 클럽 회원끼리만 링크를 공유하세요.
   · service_role 키(비밀 키)는 절대 여기에 넣지 마세요. 모든 보안 정책을 우회하므로
     브라우저 파일에 들어가면 안 됩니다.
   · 공개 범위를 좁히려면 supabase-schema.sql 맨 위 주석의 안내(Supabase Auth 로그인,
     anon 제거)를 참고하세요.

   [같은 값을 앱 안에서도 입력할 수 있어요]
   index.html 을 연 뒤 상단 헤더의 상태 배지(● 로컬 저장) 또는
   운영자 로그인(PIN) → 운영자 탭의 "실시간 연동 설정 (Supabase)" 에서
   URL·anon key 를 입력하고 "저장하고 연결"을 눌러도 됩니다.
   (그때 입력한 값은 그 브라우저의 localStorage 에만 저장되며, 이 파일 값보다 우선합니다.)

   [배포 후 첫 연결]
   연결하면 상단 배지가 "● 실시간 연동"으로 바뀝니다. 서버가 비어 있을 때는
   운영자 탭의 "현재 로컬 데이터 서버로 올리기" 버튼을 한 번 누르면
   회원 51명 · 샘플 대회 5개 · 일일 기록이 서버에 올라가고 모든 회원이 함께 보게 됩니다.
   ============================================================================ */

window.TERAS_CONFIG = {
  // ↓↓↓ 1. Supabase "Project URL" (예: "https://abcdefghijklmnop.supabase.co")
  supabaseUrl: "https://mszuqqculhpyhvgdkhly.supabase.co",

  // ↓↓↓ 2. Supabase "anon public" 키 (eyJ... 로 시작하는 긴 문자열)
  supabaseAnonKey: "sb_publishable_dIxMBvVZf4-u8Y6mblWgCQ_V-Nh5YHr"
};

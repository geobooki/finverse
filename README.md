# Asset Orbit

우주 테마의 개인 자산관리 대시보드 프로토타입입니다.

- `app/theme.css`: 공통 색상, 폰트, 반경, 그림자 토큰
- `components/`: 오버뷰·자산·인사이트 기능별 컨테이너
- `supabase/schema.sql`: 사용자·계정·거래 기본 스키마와 RLS
- `docs/product-spec.md`: 필요한 데이터 형태, 내부 이체 제외 규칙, 경쟁 서비스/차별화 분석
- `TODO.md`: Supabase 연결 이후 진행할 작업 목록

현재 화면은 연동 전 샘플 데이터로 동작하며, Supabase 연결 시 `lib/supabase.ts`를 통해 실제 원장을 붙일 수 있습니다.

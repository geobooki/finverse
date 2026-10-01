# Asset Orbit TODO

## Supabase 연결 대기

- [ ] Supabase 프로젝트 생성
- [ ] `supabase/schema.sql` 실행
- [ ] `.env.local`에 `NEXT_PUBLIC_SUPABASE_URL`과 `NEXT_PUBLIC_SUPABASE_ANON_KEY` 입력
- [ ] `lib/mock-data.ts`를 Supabase query adapter로 교체
- [ ] Supabase Auth 연결 및 사용자별 RLS 검증
- [ ] 거래 저장/수정/삭제 API 연결
- [ ] 내부 이체 후보를 `transfer_group_id`로 저장하고 확정/해제 상태 영속화

## 다음 구현 순서

- [x] 자산·거래 원장과 내부 이체 제외 — 샘플 데이터 기준 완료
- [x] 지출 카테고리 요약과 월별 분석 — 샘플 데이터 기준 완료
- [x] 반복 지출/구독 감지 — 샘플 데이터 기준 완료
- [ ] 지출 카테고리 편집과 실제 월별 차트 데이터 연결
- [ ] 투자 종목·매매·배당 원장
- [ ] 투자 성향 진단 문항과 버전 저장
- [ ] 목표 수익률·보유기간 기반 알림 규칙
- [ ] 목표 자산과 월별 저축 계획
- [ ] 시세 provider adapter와 가격 스냅샷 저장
- [ ] 시장 인사이트 source 및 업데이트 파이프라인

# Asset Orbit 제품 설계 메모

## 1. 필요한 데이터

### 핵심 엔터티

| 테이블 | 목적 | 핵심 필드 |
| --- | --- | --- |
| `profiles` | 사용자/기본 통화 | `id`, `display_name`, `base_currency`, `timezone` |
| `accounts` | 은행·증권·카드·현금 계정 | `id`, `profile_id`, `institution`, `account_type`, `currency`, `is_included` |
| `transactions` | 수입·지출·이체 원장 | `id`, `account_id`, `occurred_at`, `amount`, `merchant`, `category_id`, `transfer_group_id`, `direction`, `source` |
| `categories` | 지출 분류 체계 | `id`, `profile_id`, `name`, `kind`, `parent_id` |
| `holdings` | 현재 보유 종목 | `id`, `account_id`, `ticker`, `market`, `asset_class`, `quantity`, `avg_cost`, `currency` |
| `trades` | 매수·매도 원장 | `id`, `holding_id`, `trade_type`, `traded_at`, `quantity`, `price`, `fee` |
| `income_events` | 배당·이자 예정/입금 | `id`, `holding_id`, `event_type`, `ex_date`, `pay_date`, `amount`, `status` |
| `price_snapshots` | 시세와 환율 이력 | `ticker`, `market`, `captured_at`, `price`, `currency`, `provider` |
| `investor_profiles` | 투자 성향의 시점별 버전 | `profile_id`, `effective_from`, `horizon`, `risk_score`, `domestic_ratio`, `overseas_ratio`, `income_preference` |
| `alerts` | 매도 타이밍·배당·리밸런싱 알림 | `id`, `profile_id`, `rule_type`, `condition_json`, `channel`, `status` |
| `insights` | 시장 브리핑과 개인화 카드 | `id`, `profile_id`, `as_of`, `topic`, `body`, `source_url`, `risk_level` |

### 내부 이체를 지출에서 제외하는 규칙

1. 같은 사용자의 계정 간 거래가 일정 시간 범위 안에서 `amount` 절댓값이 같고 반대 방향이면 후보로 묶습니다.
2. 자동 연동 거래에는 `transfer_group_id`를 부여하고 `direction = transfer`로 저장합니다.
3. 대시보드 지출 합계는 `direction = expense`만 합산합니다.
4. 사용자가 후보를 확정하거나 해제할 수 있게 하며, 해제된 거래는 일반 지출로 남깁니다.
5. 카드 결제대금 출금은 카드 결제 원장과 연결해 이중 집계하지 않습니다.

## 2. Supabase 권장 구현 순서

1. Auth + `profiles`, `accounts`, `categories`를 먼저 연결합니다.
2. CSV 업로드/수동 입력으로 `transactions`를 넣고 이체 매칭을 검증합니다.
3. 증권 거래내역 import와 `holdings`, `trades`, `income_events`를 연결합니다.
4. 실시간 시세는 서버 작업으로 `price_snapshots`에 적재하고, 화면은 마지막 정상 시세를 보여줍니다.
5. `investor_profiles`는 진단 결과를 덮어쓰지 말고 버전으로 쌓아 취향 변화의 이유와 시점을 남깁니다.

## 3. 차별화 포인트

- **자산 우주형 원장:** 자산을 단순 계좌 목록이 아니라 `현금흐름 → 보유자산 → 목표 → 투자성향`이 연결된 개인 재무제표로 보여줍니다.
- **실제 소비만 집계:** 국내 서비스에서 특히 불편한 계좌 간 이동/카드 결제대금 이중 집계를 첫 화면의 신뢰 기능으로 둡니다.
- **변하는 투자 DNA:** 한 번 정해진 공격/안정형 라벨 대신 시점별 성향을 저장하고, 생활 변화에 맞춰 다시 진단하게 합니다.
- **행동 가능한 인사이트:** 뉴스 나열이 아니라 현재 보유자산과 목표 대비 “왜 중요한지 / 무엇을 확인할지 / 알림을 받을지”를 함께 제공합니다.
- **매도 알림의 비강제성:** 특정 종목을 추천하기보다 사용자가 직접 만든 목표수익률·보유기간·리스크 한도를 감시합니다.

## 4. 유사 서비스 범위

| 서비스 | 강점 | 상대적으로 비어 있는 기회 |
| --- | --- | --- |
| Monarch Money | 계정 통합, 순자산, 현금흐름, 투자·반복지출을 하나의 커스텀 대시보드로 연결 | 국내 이체/카드 원장 특화, 한국 사용자용 투자 성향 맥락 |
| YNAB | 목표 기반 예산과 “모든 돈에 역할 부여”라는 강한 행동 프레임 | 배당·실시간 투자성과·종목별 매도 알림은 제품 중심이 아님 |
| Sharesight | 글로벌 종목 성과, 배당, 기업행위, 세금 리포트에 특화 | 일상 지출과 투자 성향/시장 브리핑을 한 화면에서 연결하지 않음 |
| 토스 계열 자산관리 | 국내 금융 생활 접점과 계좌 연결, 대중적인 UX | 개인 투자 원칙의 버전 관리와 설명 가능한 알림을 차별화할 여지 |

초기 MVP는 `수동/CSV 입력 → 이체 제외 → 순자산/지출 → 투자 원장 → 성향 진단` 순서가 안전합니다. 금융기관 API와 실시간 시세는 인증·약관·장애 대응이 필요하므로, UI를 먼저 고정하고 provider adapter 뒤에 연결하는 방식이 적합합니다.

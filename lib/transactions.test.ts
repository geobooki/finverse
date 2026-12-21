import { describe, expect, it } from 'vitest';
import { parse, summary, type Transaction } from './transactions';
describe('한 줄 거래 입력', () => {
 it('지출, 수입, 투자를 구분한다', () => { expect(parse('한양순대 10,000 순대국밥').draft).toMatchObject({store:'한양순대', amount:10000, category:'식사', kind:'expense'}); expect(parse('급여 3200000').draft?.kind).toBe('income'); expect(parse('삼성전자 300000 매수').draft?.kind).toBe('buy'); expect(parse('삼성전자 300000 매도').draft?.kind).toBe('sell'); });
 it('상호의 숫자를 보존하고 모호하거나 잘못된 금액을 거부한다', () => { expect(parse('GS25 3500').draft?.store).toBe('GS25'); for (const s of ['가게','가게 1000 2000','가게 1,00','가게 0']) expect(parse(s).error).toBeTruthy(); });
});
it('해당 월의 투자와 수입·지출을 분리한다', () => { const base={id:'1',store:'x',category:'기타',memo:'',createdAt:'',date:'2026-01-10'}; const rows=[{...base,kind:'expense',amount:100},{...base,kind:'buy',amount:500},{...base,kind:'income',amount:1000},{...base,kind:'income',amount:999,date:'2026-02-01'}] as Transaction[]; expect(summary(rows,'2026-01')).toEqual({income:1000,expense:100,buy:500,sell:0}); });

describe('자유로운 금액 입력', () => {
 it.each([
  ['커피 4000원', '커피', 4000, '카페'],
  ['4,000원 커피', '커피', 4000, '카페'],
  ['4000 커피', '커피', 4000, '카페'],
  ['커피4000원', '커피', 4000, '카페'],
  ['커피 4,000 원', '커피', 4000, '카페'],
  ['택시 12000 교통', '택시', 12000, '교통'],
 ])('%s를 해석한다', (input, store, amount, category) => {
   expect(parse(input).draft).toMatchObject({store, amount, category});
 });
 it.each(['커피 -4000원', '커피 4,00원', '커피 0원', '커피 4000원 5000원', '4000원'])('%s는 안전하게 거부한다', input => {
   expect(parse(input).error).toBeTruthy();
 });
});

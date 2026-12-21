export type Kind = 'expense' | 'income' | 'buy' | 'sell';
export type Transaction = { id: string; kind: Kind; store: string; amount: number; category: string; memo: string; date: string; createdAt: string };
export type Draft = Omit<Transaction, 'id' | 'createdAt'>;
export const kinds: Record<Kind, string> = { expense: '지출', income: '수입', buy: '투자 매수', sell: '투자 매도' };
export const categories = ['식사', '카페', '교통', '쇼핑', '생활', '건강', '여가', '급여', '투자', '기타'];
export function today() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function parse(input: string): { draft?: Draft; error?: string } {
  const tokens = input.trim().replace(/(?<=[가-힣A-Za-z])(?=\d[\d,]*원(?:\s|$))/g, ' ').split(/\s+/).filter(Boolean);
  if (!tokens.length) return { error: '기록할 내용을 입력해 주세요.' };
  const indexes = tokens.flatMap((t,i) => /^[+-]?\d[\d,.]*(?:원)?$/.test(t) ? [i] : []);
  if (indexes.length !== 1) return { error: indexes.length ? '금액이 여러 개예요. 직접 입력에서 확인해 주세요.' : '금액을 입력해 주세요. 예: 커피 4,000원' };
  const i = indexes[0], value = tokens[i].replace(/원$/, '');
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(value)) return { error: '올바른 금액과 쉼표 위치를 확인해 주세요.' };
  const amount = Number(value.replaceAll(',', ''));
  if (!Number.isSafeInteger(amount) || amount <= 0) return { error: '0보다 큰 올바른 금액을 입력해 주세요.' };
  const before = tokens.slice(0,i), after = tokens.slice(i+1);
  if (after[0] === '원') after.shift();
  const store = i === 0 ? (after.shift() ?? '') : before.join(' ');
  const chosenCategory = after.find(t => categories.includes(t));
  const memo = after.filter(t => t !== chosenCategory).join(' ');
  if (!store) return { error: '거래처 또는 내용을 입력해 주세요.' };
  const text = `${store} ${memo}`;
  const kind: Kind = /매수/.test(text) ? 'buy' : /매도/.test(text) ? 'sell' : /급여|월급|수입/.test(store) ? 'income' : 'expense';
  const category = chosenCategory ?? (kind === 'buy' || kind === 'sell' ? '투자' : kind === 'income' ? '급여' : /스타벅스|카페|커피|라떼|아메리카노/.test(text) ? '카페' : /순대|국밥|식당|김치|삼겹|치킨|음식/.test(text) ? '식사' : /택시|버스|지하철/.test(text) ? '교통' : '기타');
  return { draft: { store, amount, kind, category, memo, date: today() } };
}
export function summary(items: Transaction[], month: string) {
 const m = items.filter(x => x.date.startsWith(month));
 const total = (kind: Kind) => m.filter(x=>x.kind===kind).reduce((s,x)=>s+x.amount,0);
 return { income: total('income'), expense: total('expense'), buy: total('buy'), sell: total('sell') };
}

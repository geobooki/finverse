'use client';

import { useMemo, useState } from 'react';
import { initialTransactions } from '../lib/mock-data';
import { accountName, displayableTransactions, findTransferCandidates, totalExpenses } from '../lib/ledger';
import { Transaction } from '../lib/types';
import { Icon } from './icon';

const categoryColors: Record<string, string> = { 생활: 'purple', 식비: 'orange', 교통: 'blue', 구독: 'pink', 급여: 'green', '내부 이체': 'gray' };

export function Transactions() {
  const [items, setItems] = useState<Transaction[]>(initialTransactions);
  const [filter, setFilter] = useState<'all' | 'expense' | 'income'>('all');
  const [showTransfers, setShowTransfers] = useState(false);
  const visible = useMemo(() => {
    const filtered = filter === 'all' ? items : items.filter(item => item.type === filter);
    return showTransfers ? filtered : displayableTransactions(filtered);
  }, [filter, items, showTransfers]);
  const candidates = findTransferCandidates(items);
  const expenseTotal = totalExpenses(items);
  const categorySummary = Object.entries(items.filter(item => item.type === 'expense').reduce<Record<string, number>>((summary, item) => { summary[item.category] = (summary[item.category] ?? 0) + Math.abs(item.amount); return summary; }, {})).sort(([, left], [, right]) => right - left);
  const largestCategory = categorySummary[0];
  const recurringTotal = items.filter(item => item.type === 'expense' && item.category === '구독').reduce((sum, item) => sum + Math.abs(item.amount), 0);

  function confirmTransfer(candidateId: string) {
    setItems(current => current.map(item => item.transferGroupId === candidateId ? { ...item, type: 'transfer', transferStatus: 'confirmed' } : item));
  }

  return <div className="page-body">
    <section className="transaction-summary"><div><p className="section-label">SEPTEMBER SPENDING</p><h2>₩{expenseTotal.toLocaleString('ko-KR')}</h2><span>내부 이체 제외 · 실제 소비만 계산</span></div><div className="summary-stats"><div><small>수입</small><strong className="income">+₩3,200,000</strong></div><div><small>지출 건수</small><strong>{visible.filter(item => item.type === 'expense').length}건</strong></div></div></section>
    <section className="spending-analysis"><div className="analysis-panel"><div className="panel-head"><div><p className="section-label">SPENDING BY CATEGORY</p><h2>어디에 가장 많이 쓰고 있나요?</h2></div><span className="select-pill">9월 <Icon name="chevron" size={13}/></span></div><div className="category-bars">{categorySummary.map(([category, amount]) => <div className="category-bar" key={category}><div className="category-bar-label"><span><i className={`category-dot ${categoryColors[category] ?? 'gray'}`}/>{category}</span><b>₩{amount.toLocaleString('ko-KR')}</b></div><div className="bar-track"><i className={categoryColors[category] ?? 'gray'} style={{width: `${Math.max(12, Math.round((amount / expenseTotal) * 100))}%`}} /></div></div>)}</div></div><div className="analysis-panel analysis-highlight"><span className="highlight-star">✦</span><p className="section-label">ORBIT NOTE</p><h3>{largestCategory ? `${largestCategory[0]} 지출이 전체의 ${Math.round((largestCategory[1] / expenseTotal) * 100)}%예요.` : '아직 지출 데이터가 없어요.'}</h3><p>{recurringTotal > 0 ? `반복 지출은 월 ₩${recurringTotal.toLocaleString('ko-KR')}로, 다음 달에도 예정되어 있어요.` : '반복 지출을 등록하면 다음 달 예상 지출까지 보여드릴게요.'}</p><button>지출 습관 살펴보기 <Icon name="arrow" size={14}/></button></div></section>
    <div className="section-row"><div><p className="section-label">TRANSACTION LEDGER</p><h2>거래 내역</h2></div><button className="add-button"><Icon name="plus" size={16}/> 거래 추가</button></div>
    <div className="transaction-toolbar"><div className="filter-tabs">{(['all', 'expense', 'income'] as const).map(value => <button key={value} className={filter === value ? 'selected' : ''} onClick={() => setFilter(value)}>{value === 'all' ? '전체' : value === 'expense' ? '지출' : '수입'}</button>)}</div><label className="transfer-toggle"><input type="checkbox" checked={showTransfers} onChange={event => setShowTransfers(event.target.checked)}/> 내부 이체도 보기</label></div>
    <div className="transaction-table"><div className="transaction-table-head"><span>거래처</span><span>계좌</span><span>카테고리</span><span>금액</span></div>{visible.map(item => <div className="transaction-table-row" key={item.id}><span className="table-merchant"><i className={`transaction-icon ${categoryColors[item.category] ?? 'gray'}`}><Icon name={item.type === 'income' ? 'cash' : item.type === 'transfer' ? 'arrow' : 'card'} size={16}/></i><b>{item.merchant}</b><small>{new Date(item.date).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' })}</small></span><span>{accountName(item.accountId)}</span><span><em className="category-pill">{item.category}</em></span><strong className={item.type === 'income' ? 'income' : ''}>{item.amount > 0 ? '+' : ''}₩{Math.abs(item.amount).toLocaleString('ko-KR')}</strong></div>)}</div>
    {candidates.length > 0 && <section className="transfer-review"><div className="transfer-review-title"><span className="review-icon"><Icon name="shield" size={17}/></span><div><strong>내부 이체 후보 {candidates.length}건</strong><p>계좌 간 이동은 지출로 계산하지 않아요.</p></div></div>{candidates.map(candidate => <div className="candidate-row" key={candidate.id}><span>{candidate.fromAccount} <Icon name="arrow" size={13}/> {candidate.toAccount}</span><b>₩{candidate.amount.toLocaleString('ko-KR')}</b>{candidate.status === 'confirmed' ? <em>제외됨</em> : <button onClick={() => confirmTransfer(candidate.id)}>이체로 확정</button>}</div>)}</section>}
    <p className="data-mode-note"><Icon name="spark" size={14}/> 현재는 샘플 원장으로 동작 중입니다. Supabase 연결 후 동일한 데이터 구조로 자동 전환됩니다.</p>
  </div>;
}

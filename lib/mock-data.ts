import { Account, Transaction } from './types';

export const accounts: Account[] = [
  { id: 'account-kakao', name: '카카오뱅크 입출금', institution: '카카오뱅크', type: 'checking', balance: 18240000, currency: 'KRW' },
  { id: 'account-shinhan', name: '신한 정기예금', institution: '신한은행', type: 'savings', balance: 50000000, currency: 'KRW' },
  { id: 'account-mirae', name: '미래에셋증권', institution: '미래에셋', type: 'brokerage', balance: 43280000, currency: 'KRW' },
  { id: 'account-cash', name: '지갑 현금', institution: '직접 입력', type: 'cash', balance: 10810000, currency: 'KRW' },
];

export const initialTransactions: Transaction[] = [
  { id: 'tx-1', accountId: 'account-kakao', date: '2026-10-01T12:42:00', amount: -38900, type: 'expense', category: '생활', merchant: '쿠팡' },
  { id: 'tx-2', accountId: 'account-kakao', date: '2026-09-30T09:00:00', amount: 3200000, type: 'income', category: '급여', merchant: '급여 입금' },
  { id: 'tx-3', accountId: 'account-kakao', date: '2026-09-29T18:20:00', amount: -6500, type: 'expense', category: '식비', merchant: '스타벅스' },
  { id: 'tx-4', accountId: 'account-kakao', date: '2026-09-28T10:01:00', amount: -500000, type: 'transfer', category: '내부 이체', merchant: '신한 정기예금', transferGroupId: 'transfer-1', transferStatus: 'confirmed' },
  { id: 'tx-5', accountId: 'account-shinhan', date: '2026-09-28T10:04:00', amount: 500000, type: 'transfer', category: '내부 이체', merchant: '카카오뱅크 입출금', transferGroupId: 'transfer-1', transferStatus: 'confirmed' },
  { id: 'tx-6', accountId: 'account-kakao', date: '2026-09-26T14:13:00', amount: -82000, type: 'expense', category: '교통', merchant: '카카오T' },
  { id: 'tx-7', accountId: 'account-kakao', date: '2026-09-25T11:00:00', amount: -120000, type: 'expense', category: '구독', merchant: '넷플릭스' },
];

import { accounts } from './mock-data';
import { Account, Transaction, TransferCandidate } from './types';

export function accountName(accountId: string) {
  return accounts.find(account => account.id === accountId)?.name ?? '알 수 없는 계좌';
}

export function displayableTransactions(transactions: Transaction[]) {
  return transactions.filter(transaction => transaction.type !== 'transfer');
}

export function totalExpenses(transactions: Transaction[]) {
  return displayableTransactions(transactions)
    .filter(transaction => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + Math.abs(transaction.amount), 0);
}

export function findTransferCandidates(transactions: Transaction[]): TransferCandidate[] {
  const candidates: TransferCandidate[] = [];
  for (const withdrawal of transactions.filter(transaction => transaction.amount < 0 && transaction.type !== 'expense')) {
    const deposit = transactions.find(transaction => transaction.amount === Math.abs(withdrawal.amount) && transaction.accountId !== withdrawal.accountId && Math.abs(new Date(transaction.date).getTime() - new Date(withdrawal.date).getTime()) < 24 * 60 * 60 * 1000);
    if (deposit) {
      candidates.push({ id: withdrawal.transferGroupId ?? `candidate-${withdrawal.id}`, withdrawalId: withdrawal.id, depositId: deposit.id, amount: Math.abs(withdrawal.amount), date: withdrawal.date, fromAccount: accountName(withdrawal.accountId), toAccount: accountName(deposit.accountId), status: withdrawal.transferStatus ?? 'suggested' });
    }
  }
  return candidates;
}

export function accountBalances(list: Account[]) {
  return list.reduce((sum, account) => sum + account.balance, 0);
}

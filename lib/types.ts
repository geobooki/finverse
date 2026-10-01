export type AccountType = 'checking' | 'savings' | 'card' | 'brokerage' | 'cash';
export type TransactionType = 'income' | 'expense' | 'transfer';

export type Account = {
  id: string;
  name: string;
  institution: string;
  type: AccountType;
  balance: number;
  currency: 'KRW' | 'USD';
};

export type Transaction = {
  id: string;
  accountId: string;
  date: string;
  amount: number;
  type: TransactionType;
  category: string;
  merchant: string;
  memo?: string;
  transferGroupId?: string;
  transferStatus?: 'suggested' | 'confirmed' | 'rejected';
};

export type TransferCandidate = {
  id: string;
  withdrawalId: string;
  depositId: string;
  amount: number;
  date: string;
  fromAccount: string;
  toAccount: string;
  status: 'suggested' | 'confirmed' | 'rejected';
};

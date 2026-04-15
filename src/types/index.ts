export type TransactionType = "INCOME" | "EXPENSE";
export type DebtType = "PAYABLE" | "RECEIVABLE";

export interface User {
  id: string;
  name?: string;
  email: string;
  image?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number;
  date: Date;
  categoryId: string;
  category?: Category;
  pocketId?: string | null;
  pocket?: Pocket | null;
  note?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Pocket {
  id: string;
  userId: string;
  name: string;
  icon: string;
  balance: number;
  allocation: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  userId?: string | null;
  name: string;
  icon: string;
  type: TransactionType;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Debt {
  id: string;
  userId: string;
  partyName: string;
  amount: number;
  remaining: number;
  interest: number;
  dueDate?: Date | null;
  isPaid: boolean;
  type: DebtType;
  note?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  activeDebts: number;
  pocketBalances: { name: string; balance: number; icon: string }[];
  recentTransactions: Transaction[];
  expensesByCategory: { category: string; amount: number }[];
}

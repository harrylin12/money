export enum Category {
  FOOD = 'Food',
  TRANSPORT = 'Transport',
  UTILITIES = 'Utilities',
  ENTERTAINMENT = 'Entertainment',
  SHOPPING = 'Shopping',
  HEALTH = 'Health',
  OTHERS = 'Others'
}

export enum DateFilter {
  ALL = 'All Time',
  TODAY = 'Today',
  THIS_WEEK = 'This Week',
  THIS_MONTH = 'This Month'
}

export interface Expense {
  id?: string;
  title: string;
  amount: number;
  date: string; // ISO String YYYY-MM-DD
  category: Category;
  createdAt?: any; // Firestore Timestamp
}

export interface ExpenseFormData {
  title: string;
  amount: string; // Keep as string for input handling
  date: string;
  category: Category;
}

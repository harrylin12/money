import React, { useEffect, useState, useMemo } from 'react';
import { 
  Plus, 
  Filter, 
  LayoutDashboard 
} from 'lucide-react';
import { expenseService } from './firebase';
import { Expense, Category, DateFilter } from './types';
import { filterExpensesByDate } from './utils/dateUtils';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseStats from './components/ExpenseStats';
import Modal from './components/Modal';

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);
  
  // Filters
  const [categoryFilter, setCategoryFilter] = useState<Category | 'All'>('All');
  const [dateFilter, setDateFilter] = useState<DateFilter>(DateFilter.THIS_MONTH);

  // Subscribe to Firestore
  useEffect(() => {
    const unsubscribe = expenseService.subscribeToExpenses((data) => {
      setExpenses(data);
    });
    return () => unsubscribe();
  }, []);

  // Derived state
  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      const matchesCategory = categoryFilter === 'All' || expense.category === categoryFilter;
      const matchesDate = filterExpensesByDate(expense.date, dateFilter);
      return matchesCategory && matchesDate;
    });
  }, [expenses, categoryFilter, dateFilter]);

  // Handlers
  const handleAddExpense = async (data: Omit<Expense, 'id'>) => {
    setIsLoading(true);
    try {
      await expenseService.addExpense(data);
      setIsFormOpen(false);
    } catch (error) {
      alert("Failed to add expense. Check console for details.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateExpense = async (data: Omit<Expense, 'id'>) => {
    if (!editingExpense?.id) return;
    setIsLoading(true);
    try {
      await expenseService.updateExpense(editingExpense.id, data);
      setIsFormOpen(false);
      setEditingExpense(undefined);
    } catch (error) {
      alert("Failed to update expense.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    if (!confirm("Are you sure you want to delete this expense?")) return;
    setIsDeleteLoading(true); // Using separate loading state might be better but this is simple
    try {
      await expenseService.deleteExpense(id);
    } catch (error) {
      alert("Failed to delete expense.");
    } finally {
      setIsDeleteLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingExpense(undefined);
    setIsFormOpen(true);
  };

  const openEditModal = (expense: Expense) => {
    setEditingExpense(expense);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <LayoutDashboard size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">ExpenseTracker</h1>
          </div>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Add Expense</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        
        {/* Stats Section */}
        <ExpenseStats expenses={expenses} />

        {/* Filters & Content */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 text-gray-700 font-medium">
              <Filter size={18} className="text-gray-400" />
              <span>Filters</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value as DateFilter)}
                className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {Object.values(DateFilter).map(filter => (
                  <option key={filter} value={filter}>{filter}</option>
                ))}
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as Category | 'All')}
                className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="All">All Categories</option>
                {Object.values(Category).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <ExpenseList 
            expenses={filteredExpenses} 
            onEdit={openEditModal}
            onDelete={handleDeleteExpense}
          />
        </div>
      </main>

      {/* Modal for Add/Edit */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingExpense ? 'Edit Expense' : 'Add New Expense'}
      >
        <ExpenseForm
          initialData={editingExpense}
          onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
          onCancel={() => setIsFormOpen(false)}
          isLoading={isLoading}
        />
      </Modal>
    </div>
  );
}

export default App;

import React from 'react';
import { Expense, Category } from '../types';
import { formatDate } from '../utils/dateUtils';
import { Edit2, Trash2, Tag, Calendar } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const getCategoryColor = (category: Category) => {
  switch (category) {
    case Category.FOOD: return 'bg-orange-100 text-orange-700';
    case Category.TRANSPORT: return 'bg-blue-100 text-blue-700';
    case Category.UTILITIES: return 'bg-yellow-100 text-yellow-700';
    case Category.ENTERTAINMENT: return 'bg-purple-100 text-purple-700';
    case Category.HEALTH: return 'bg-green-100 text-green-700';
    case Category.SHOPPING: return 'bg-pink-100 text-pink-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onEdit, onDelete }) => {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-gray-200 border-dashed">
        <p className="text-gray-500">No expenses found matching your filters.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Expense</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Amount</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {expenses.map((expense) => (
              <tr key={expense.id} className="hover:bg-gray-50 transition-colors group">
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="font-medium text-gray-900">{expense.title}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(expense.category)}`}>
                    <Tag size={12} className="mr-1" />
                    {expense.category}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1.5 text-gray-400" />
                    {formatDate(expense.date)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <span className="font-bold text-gray-900">
                    ${expense.amount.toFixed(2)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(expense)}
                      className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => expense.id && onDelete(expense.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Mobile View (Cards) */}
      <div className="block sm:hidden divide-y divide-gray-100">
        {expenses.map((expense) => (
          <div key={expense.id} className="p-4 flex items-center justify-between">
            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-medium text-gray-900 truncate">{expense.title}</h4>
                <span className="font-bold text-gray-900">${expense.amount.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                <span>{formatDate(expense.date)}</span>
                <span>•</span>
                <span className={`${getCategoryColor(expense.category)} px-1.5 py-0.5 rounded`}>
                  {expense.category}
                </span>
              </div>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => onEdit(expense)}
                className="p-2 text-gray-400 hover:text-indigo-600 rounded-full"
              >
                <Edit2 size={18} />
              </button>
              <button
                onClick={() => expense.id && onDelete(expense.id)}
                className="p-2 text-gray-400 hover:text-red-600 rounded-full"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;

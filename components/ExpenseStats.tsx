import React, { useMemo } from 'react';
import { Expense } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Wallet } from 'lucide-react';

interface ExpenseStatsProps {
  expenses: Expense[];
}

const ExpenseStats: React.FC<ExpenseStatsProps> = ({ expenses }) => {
  // Calculate stats
  const stats = useMemo(() => {
    // 1. Monthly Total (Current Month)
    const now = new Date();
    const currentMonthExpenses = expenses.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    
    const monthlyTotal = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

    // 2. Chart Data (Group by Month for last 6 months)
    const chartDataMap = new Map<string, number>();
    
    // Initialize last 6 months
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const key = d.toLocaleString('default', { month: 'short' });
      chartDataMap.set(key, 0);
    }

    expenses.forEach(expense => {
      const d = new Date(expense.date);
      // Only check if it's within a reasonable recent range for the chart
      const now = new Date();
      const sixMonthsAgo = new Date();
      sixMonthsAgo.setMonth(now.getMonth() - 5);
      sixMonthsAgo.setDate(1);

      if (d >= sixMonthsAgo) {
        const key = d.toLocaleString('default', { month: 'short' });
        if (chartDataMap.has(key)) {
          chartDataMap.set(key, (chartDataMap.get(key) || 0) + expense.amount);
        }
      }
    });

    const chartData = Array.from(chartDataMap).map(([name, amount]) => ({
      name,
      amount
    }));

    return { monthlyTotal, chartData };
  }, [expenses]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Total Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-1">This Month</h3>
          <p className="text-3xl font-bold text-gray-900">${stats.monthlyTotal.toFixed(2)}</p>
        </div>
        <div className="mt-4 flex items-center gap-2 text-indigo-600 bg-indigo-50 w-fit px-3 py-1.5 rounded-full text-xs font-medium">
          <Wallet size={14} />
          <span>Total Spending</span>
        </div>
      </div>

      {/* Chart Card */}
      <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-sm font-medium text-gray-500 mb-4">Monthly Trends</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.chartData}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#9CA3AF' }} 
                dy={10}
              />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: '#F3F4F6' }}
                contentStyle={{ 
                  borderRadius: '8px', 
                  border: 'none', 
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                }}
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]} maxBarSize={40}>
                {stats.chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill="#6366f1" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ExpenseStats;

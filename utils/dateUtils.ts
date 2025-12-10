import { DateFilter } from '../types';

export const formatDate = (dateString: string): string => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const filterExpensesByDate = (date: string, filter: DateFilter): boolean => {
  const expenseDate = new Date(date);
  const now = new Date();
  
  // Reset hours to compare dates only
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(expenseDate.getFullYear(), expenseDate.getMonth(), expenseDate.getDate());

  switch (filter) {
    case DateFilter.TODAY:
      return target.getTime() === today.getTime();
      
    case DateFilter.THIS_WEEK: {
      const dayOfWeek = today.getDay(); // 0 (Sun) - 6 (Sat)
      const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1); // Adjust to Monday
      const monday = new Date(today);
      monday.setDate(diff);
      const nextSunday = new Date(monday);
      nextSunday.setDate(monday.getDate() + 6);
      return target >= monday && target <= nextSunday;
    }

    case DateFilter.THIS_MONTH:
      return (
        target.getMonth() === today.getMonth() &&
        target.getFullYear() === today.getFullYear()
      );

    case DateFilter.ALL:
    default:
      return true;
  }
};

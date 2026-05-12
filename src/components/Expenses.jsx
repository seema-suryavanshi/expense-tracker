import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';

const Expenses = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Expenses</h1>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2 px-6 py-3"
        >
          <Plus size={20} />
          <span>Add Expense</span>
        </button>
      </div>

      <ExpenseList />

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <ExpenseForm onClose={() => setShowForm(false)} />
        </div>
      )}
    </div>
  );
};

export default Expenses;
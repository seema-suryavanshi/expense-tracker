import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Download, Upload, Trash2 } from 'lucide-react';
import { useExpenses } from '../contexts/ExpenseContext';

const Settings = () => {
  const { expenses, setCurrency, baseCurrency, currency } = useExpenses();

  const exportData = () => {
    const dataStr = JSON.stringify(expenses, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = `expenses-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedExpenses = JSON.parse(e.target.result);
          // Here you would typically update the expenses in context
          console.log('Imported data:', importedExpenses);
        } catch (error) {
          console.error('Error importing data:', error);
        }
      };
      reader.readAsText(file);
    }
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to clear all expense data? This action cannot be undone.')) {
      localStorage.removeItem('expenses');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass card-hover p-6 rounded-xl"
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Settings</h1>

        <div className="space-y-6">
          {/* Currency Settings */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Currency Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Base Currency
                </label>
                <select
                  value={baseCurrency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="input-field max-w-xs"
                >
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                </select>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Data Management</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={exportData}
                className="flex items-center justify-center space-x-2 p-4 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
              >
                <Download size={20} />
                <span>Export Data</span>
              </button>

              <label className="flex items-center justify-center space-x-2 p-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors cursor-pointer">
                <Upload size={20} />
                <span>Import Data</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={importData}
                  className="hidden"
                />
              </label>

              <button
                onClick={clearAllData}
                className="flex items-center justify-center space-x-2 p-4 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                <Trash2 size={20} />
                <span>Clear All</span>
              </button>
            </div>
          </div>

          {/* App Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">About</h3>
            <div className="glass p-4 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">
                Expense Tracker v1.0.0<br />
                Built with React, Vite, and Tailwind CSS<br />
                Features real-time currency conversion and beautiful analytics.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;
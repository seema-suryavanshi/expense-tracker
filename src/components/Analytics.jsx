import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Calendar, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useExpenses } from '../contexts/ExpenseContext';

const Analytics = () => {
  const { expenses, getTotalExpenses, getCategoryTotals } = useExpenses();

  // Generate monthly data
  const monthlyData = [];
  const currentDate = new Date();
  for (let i = 5; i >= 0; i--) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
    const monthExpenses = expenses.filter(exp => {
      const expDate = new Date(exp.date);
      return expDate.getMonth() === date.getMonth() && expDate.getFullYear() === date.getFullYear();
    }).reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

    monthlyData.push({
      month: date.toLocaleDateString('en-US', { month: 'short' }),
      expenses: monthExpenses,
      budget: 2000, // Mock budget
    });
  }

  const categoryData = Object.entries(getCategoryTotals()).map(([category, amount]) => ({
    category,
    amount,
    percentage: ((amount / getTotalExpenses()) * 100).toFixed(1)
  }));

  const insights = [
    {
      title: 'Monthly Trend',
      value: monthlyData[5]?.expenses > monthlyData[4]?.expenses ? 'Increasing' : 'Decreasing',
      icon: monthlyData[5]?.expenses > monthlyData[4]?.expenses ? TrendingUp : TrendingDown,
      color: monthlyData[5]?.expenses > monthlyData[4]?.expenses ? 'text-red-500' : 'text-green-500'
    },
    {
      title: 'Budget Status',
      value: `${((getTotalExpenses() / 2000) * 100).toFixed(1)}% used`,
      icon: Target,
      color: getTotalExpenses() > 2000 ? 'text-red-500' : 'text-green-500'
    },
    {
      title: 'Top Category',
      value: categoryData[0]?.category || 'None',
      icon: Calendar,
      color: 'text-blue-500'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="glass card-hover p-6 rounded-xl"
          >
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-full bg-white/20`}>
                <insight.icon size={24} className={insight.color} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{insight.title}</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{insight.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass card-hover p-6 rounded-xl"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Expenses Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value}`, 'Expenses']} />
              <Area type="monotone" dataKey="expenses" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
              <Line type="monotone" dataKey="budget" stroke="#ff7300" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass card-hover p-6 rounded-xl"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Category Analysis</h3>
          <div className="space-y-4">
            {categoryData.map((cat, index) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-white/10 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{cat.category}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{cat.percentage}% of total</p>
                </div>
                <p className="font-semibold text-gray-900 dark:text-white">${cat.amount.toFixed(2)}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Detailed Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="glass card-hover p-6 rounded-xl"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Detailed Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-white/10 rounded-lg">
            <p className="text-2xl font-bold text-primary-500">${getTotalExpenses().toFixed(2)}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Spent</p>
          </div>
          <div className="text-center p-4 bg-white/10 rounded-lg">
            <p className="text-2xl font-bold text-green-500">${(getTotalExpenses() / expenses.length || 0).toFixed(2)}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Average per Expense</p>
          </div>
          <div className="text-center p-4 bg-white/10 rounded-lg">
            <p className="text-2xl font-bold text-blue-500">{expenses.length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Transactions</p>
          </div>
          <div className="text-center p-4 bg-white/10 rounded-lg">
            <p className="text-2xl font-bold text-purple-500">{Object.keys(getCategoryTotals()).length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Categories Used</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;
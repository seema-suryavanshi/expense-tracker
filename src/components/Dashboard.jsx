import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, CreditCard, PieChart, BarChart3 } from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { useExpenses } from '../contexts/ExpenseContext';

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`${color} glass card-hover p-6 rounded-xl`}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
        {trend && (
          <div className={`flex items-center mt-2 ${trend > 0 ? 'text-red-500' : 'text-green-500'}`}>
            {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span className="text-sm ml-1">{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
      <div className="p-3 rounded-full bg-white/20">
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const { expenses, getTotalExpenses, getCategoryTotals, currency, convertAmount } = useExpenses();

  const totalExpenses = getTotalExpenses();
  const categoryTotals = getCategoryTotals();

  // Mock data for charts
  const pieData = Object.entries(categoryTotals).map(([category, amount]) => ({
    name: category,
    value: amount,
    color: `hsl(${Math.random() * 360}, 70%, 50%)`
  }));

  const barData = [
    { name: 'Jan', expenses: 1200 },
    { name: 'Feb', expenses: 1900 },
    { name: 'Mar', expenses: 800 },
    { name: 'Apr', expenses: 1600 },
    { name: 'May', expenses: totalExpenses },
    { name: 'Jun', expenses: 2100 },
  ];

  const stats = [
    {
      title: 'Total Expenses',
      value: `$${totalExpenses.toFixed(2)}`,
      icon: DollarSign,
      trend: 12.5,
      color: 'bg-gradient-to-r from-blue-500 to-blue-600'
    },
    {
      title: 'This Month',
      value: `$${totalExpenses.toFixed(2)}`,
      icon: CreditCard,
      trend: -8.2,
      color: 'bg-gradient-to-r from-green-500 to-green-600'
    },
    {
      title: 'Categories',
      value: Object.keys(categoryTotals).length,
      icon: PieChart,
      trend: 0,
      color: 'bg-gradient-to-r from-purple-500 to-purple-600'
    },
    {
      title: 'Avg per Day',
      value: `$${(totalExpenses / 30).toFixed(2)}`,
      icon: BarChart3,
      trend: 5.1,
      color: 'bg-gradient-to-r from-orange-500 to-orange-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass card-hover p-6 rounded-xl"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Expense Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`$${value.toFixed(2)}`, 'Amount']} />
            </RechartsPieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass card-hover p-6 rounded-xl"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value}`, 'Expenses']} />
              <Legend />
              <Bar dataKey="expenses" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Expenses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="glass card-hover p-6 rounded-xl"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Expenses</h3>
        <div className="space-y-3">
          {expenses.slice(-5).reverse().map((expense) => (
            <div key={expense.id} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{expense.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{expense.category}</p>
              </div>
              <p className="font-semibold text-gray-900 dark:text-white">${expense.amount}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
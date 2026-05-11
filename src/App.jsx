import './App.css';
import { useEffect, useState } from 'react';

import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import CurrencyConverter from './components/CurrencyConverter';

function App() {

  const [expenses, setExpenses] = useState([]);

  const [currency, setCurrency] = useState('INR');

  const [rate, setRate] = useState(1);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {

    const updatedExpenses = expenses.filter(
      (item) => item.id !== id
    );

    setExpenses(updatedExpenses);
  };

  const total = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const categoryTotals = {};

  expenses.forEach((item) => {

    if (categoryTotals[item.category]) {

      categoryTotals[item.category] += Number(item.amount);

    } else {

      categoryTotals[item.category] = Number(item.amount);

    }

  });

 useEffect(() => {

  const fetchRate = async () => {

    try {

      const response = await fetch(
        'https://open.er-api.com/v6/latest/USD'
      );

      const data = await response.json();

      setRate(data.rates[currency]);

    } catch (error) {

      console.log('API Error');

    }

  };

  fetchRate();

}, [currency]);

  const convertedAmount = (total * rate).toFixed(2);

  return (
  <div className="app">

      <h1>Expense Tracker</h1>

      <div className="card">
  <h2 className="total">
    Total: ${total}
  </h2>

  <h2 className="section-title">
    Category Breakdown
  </h2>

  {Object.entries(categoryTotals).map(
    ([category, amount]) => (

      <p
        className="category-item"
        key={category}
      >
        {category}: ${amount}
      </p>

    )
  )}
</div>

    <CurrencyConverter
        currency={currency}
        setCurrency={setCurrency}
        convertedAmount={convertedAmount}
      />

      <ExpenseForm addExpense={addExpense} />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
      />

    </div>
  );
}

export default App;
import { FaPlusCircle } from 'react-icons/fa';
import { useState } from 'react';

function ExpenseForm({ addExpense }) {

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  const handleAdd = () => {

    const newExpense = {
      id: Date.now(),
      name,
      amount,
      category,
    };

    addExpense(newExpense);

    setName('');
    setAmount('');
    setCategory('Food');
  };

  return (
    <div className="card">

      <h2>Add Expense</h2>

      <input
        type="text"
        placeholder="Expense Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Marketing</option>
      </select>

      <br /><br />

      <button onClick={handleAdd}>
  <FaPlusCircle />
  Add Expense
</button>

    </div>
  );
}

export default ExpenseForm;
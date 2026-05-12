function ExpenseList({ expenses, deleteExpense }) {

  return (

    <div className="card">

      <h2 className="section-title">
        Expense List
      </h2>
{expenses.length === 0 && (

  <p>
    No expenses added yet 🚀
  </p>

)}
      {expenses.map((item) => (

        <div
          key={item.id}
          className="expense-item"
        >

          <div className="expense-info">

            <h3>{item.name}</h3>

            <p
  className={`badge ${item.category.toLowerCase()}`}
>
  {item.category}
</p>
          </div>

          <div className="expense-right">

            <h3>${item.amount}</h3>

            <button
              className="delete-btn"
              onClick={() =>
                deleteExpense(item.id)
              }
            >
              Delete
            </button>

          </div>

        </div>

      ))}

    </div>

  );
}

export default ExpenseList;
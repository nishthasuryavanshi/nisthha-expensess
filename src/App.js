import React, { useState } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpenseHandler = (expense) => {
    setExpenses((prevExpenses) => [expense, ...prevExpenses]);
  };

  const totalExpense = expenses.reduce((acc, cur) => acc + parseFloat(cur.amount || 0), 0);

  return (
    <div className="app">
      <h1>💰 Expense Tracker</h1>
      <ExpenseForm onAddExpense={addExpenseHandler} />
      <h2>Total: ₹{totalExpense.toFixed(2)}</h2>
      <ExpenseList items={expenses} />
    </div>
  );
}

export default App;

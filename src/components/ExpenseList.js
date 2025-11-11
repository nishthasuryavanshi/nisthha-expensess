import React from 'react';
import ExpenseItem from './ExpenseItem';
import './ExpenseList.css';

function ExpenseList({ items }) {
  if (items.length === 0) {
    return <p className="no-expense">No expenses added yet.</p>;
  }

  return (
    <ul className="expense-list">
      {items.map((item) => (
        <ExpenseItem key={item.id} title={item.title} amount={item.amount} date={item.date} />
      ))}
    </ul>
  );
}

export default ExpenseList;

import React from 'react';
import './ExpenseItem.css';

function ExpenseItem({ title, amount, date }) {
  return (
    <li className="expense-item">
      <div className="expense-date">{date}</div>
      <div className="expense-title">{title}</div>
      <div className="expense-amount">₹{amount}</div>
    </li>
  );
}

export default ExpenseItem;

import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addExpense, updateExpense } from '../redux/actions';
import { useNavigate } from 'react-router-dom';

const ExpenseForm = ({ existingExpense }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    date: '',
    category: ''
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (existingExpense) {
      setFormData({
        title: existingExpense.title,
        amount: existingExpense.amount,
        date: existingExpense.date.slice(0, 10),
        category: existingExpense.category
      });
    }
  }, [existingExpense]);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (existingExpense) {
      dispatch(updateExpense(existingExpense._id, formData));
    } else {
      dispatch(addExpense(formData));
    }
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <h3 className="text-center mb-4">
        {existingExpense ? 'Edit Expense' : 'Add Expense'}
      </h3>

      <div className="mb-3">
        <input
          type="text"
          name="title"
          className="form-control"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <input
          type="number"
          name="amount"
          className="form-control"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <input
          type="date"
          name="date"
          className="form-control"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <input
          type="text"
          name="category"
          className="form-control"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />
      </div>

      <div className="text-end">
        <button type="submit" className="btn btn-primary">
          {existingExpense ? 'Update' : 'Add'}
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;
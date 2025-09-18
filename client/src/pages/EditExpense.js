import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api';
import ExpenseForm from '../components/ExpenseForm';

const EditExpense = () => {
  const { id } = useParams();
  const [expense, setExpense] = useState(null);

  useEffect(() => {
    const fetchExpense = async () => {
      const res = await api.get(`/${id}`);
      setExpense(res.data);
    };
    fetchExpense();
  }, [id]);

  return (
    <div className="edit-expense">
      <h2>Edit Expense</h2>
      {expense ? <ExpenseForm existingExpense={expense} /> : <p>Loading...</p>}
    </div>
  );
};

export default EditExpense;
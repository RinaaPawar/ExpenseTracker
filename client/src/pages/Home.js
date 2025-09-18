import React from 'react';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseTable from '../components/ExpenseTable';
import Summary from '../components/Summary';

const Home = () => {
  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">💸 Expense Tracker</h2>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <ExpenseForm />
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <ExpenseTable />
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <Summary />
        </div>
      </div>
    </div>
  );
};

export default Home;
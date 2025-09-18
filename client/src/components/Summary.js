import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSummary } from '../redux/actions';

const Summary = () => {
  const dispatch = useDispatch();
  const summary = useSelector(state => state.summary);

  useEffect(() => {
    dispatch(fetchSummary());
  }, [dispatch]);

  // Calculate total spent across all months
  const totalSpent = Object.values(summary).reduce((acc, val) => acc + val, 0);

  return (
    <div className="summary">
      <h3 className="text-center mb-4 text-success">Monthly Summary</h3>
      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>Month</th>
              <th>Total Spent</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(summary).map(([month, total]) => (
              <tr key={month}>
                <td>{month}</td>
                <td>₹{total}</td>
              </tr>
            ))}
            <tr className="table-info fw-bold">
              <td>Total</td>
              <td>₹{totalSpent}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Summary;
import { api } from '../api';

export const fetchExpenses = () => async dispatch => {
  const res = await api.get('/');
  dispatch({ type: 'FETCH_EXPENSES', payload: res.data });
};

export const addExpense = (data) => async (dispatch) => {
  const res = await api.post('/expenses', data);
  dispatch({ type: 'ADD_EXPENSE', payload: res.data });
};

export const updateExpense = (id, expense) => async dispatch => {
  const res = await api.put(`/${id}`, expense);
  dispatch({ type: 'UPDATE_EXPENSE', payload: res.data });
};

export const deleteExpense = (id) => async dispatch => {
  await api.delete(`/${id}`);
  dispatch({ type: 'DELETE_EXPENSE', payload: id });
};

export const fetchSummary = () => async dispatch => {
  const res = await api.get('/summary');
  dispatch({ type: 'FETCH_SUMMARY', payload: res.data });
};
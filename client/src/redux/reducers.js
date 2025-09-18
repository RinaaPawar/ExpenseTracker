const initialState = {
  expenses: [],
  summary: {}
};

export const expenseReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_EXPENSES':
      return { ...state, expenses: action.payload };
    case 'ADD_EXPENSE':
      return { ...state, expenses: [...state.expenses, action.payload] };
    case 'UPDATE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.map(exp =>
          exp._id === action.payload._id ? action.payload : exp
        )
      };
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter(exp => exp._id !== action.payload)
      };
    case 'FETCH_SUMMARY':
      return { ...state, summary: action.payload };
    default:
      return state;
  }
};
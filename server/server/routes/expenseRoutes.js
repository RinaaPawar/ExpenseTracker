const express = require('express');
const router = express.Router();
const {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  getSummary
} = require('../controllers/expenseController');

// Route: GET all expenses
router.get('/', getExpenses);

// Route: GET expense by ID
router.get('/:id', getExpenseById);

// Route: POST new expense
router.post('/', createExpense);

// Route: PUT update expense
router.put('/:id', updateExpense);

// Route: DELETE expense
router.delete('/:id', deleteExpense);

// Bonus Route: GET summary
router.get('/summary', getSummary);

module.exports = router;
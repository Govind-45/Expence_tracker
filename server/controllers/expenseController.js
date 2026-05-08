const Expense = require("../models/Expense");

// Add expense
exports.addExpense = async (req, res) => {
  const expense = new Expense(req.body);
  await expense.save();
  res.json(expense);
};

// Get all expenses
exports.getExpenses = async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
};

// Delete expense
exports.deleteExpense = async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};
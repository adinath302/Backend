// upload expenses
const expenseModel = require("../model/expense.model");
async function addExpenses(req, res) {
  try {
    const { title, amount, category, date } = req.body;

    const expense = await expenseModel.create({
      title,
      amount,
      category,
      date,
    });
    console.log(expense);

    res.status(201).json({
      message: "expenses added created successfully",
      expense: {
        id: expense.id,
        amount: expense.amount,
        category: expense.category,
        date: expense.date,
      },
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to add expenses",
      error: error.message,
    });
  }
}

async function getAllExpenses(req, res) {
  try {
    console.log("1. Hit route getAll");
    const expenses = await expenseModel.find();
    console.log("2. Got data getAll");

    res.status(201).json({
      message: "Expenses fetched successfully",
      count: expenses.length,
      expenses,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to fetch expenses",
      error: error.message,
    });
  }
}

async function getExpenseById(req, res) {
  try {
    const { id } = req.params;
    console.log("1. Hit route in getByID");
    const expense = await expenseModel.findById(id);
    console.log("2. Got data getByID");

    if (!expense) {
      return res.status(404).json({
        message: "expense not found",
      });
    }

    res.status(201).json({
      message: "expense fetched successfully",
      expense,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to fetch the expense",
      error: error.message,
    });
  }
}

module.exports = { addExpenses, getAllExpenses, getExpenseById };

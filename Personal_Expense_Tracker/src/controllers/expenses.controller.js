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
    const expenses = await expenseModel.find();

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
    const expense = await expenseModel.findById(id);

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

async function updateExpense(req, res) {
  try {
    // we got the id of the perticular product
    const { ID } = req.params;
    const { amount, category } = req.body;

    if (!ID) {
      return res.status(404).json({
        message: "Id didn't received",
      });
    }

    const updatedExpenses = await expenseModel.findByIdAndUpdate(ID, {
      amount,
      category,
    });

    if (!updateExpense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.status(200).json({
      message: "successfully upadated the expense",
      updatedExpenses,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update expense",
      error: error.message,
    });
  }
}

module.exports = { addExpenses, getAllExpenses, getExpenseById, updateExpense };

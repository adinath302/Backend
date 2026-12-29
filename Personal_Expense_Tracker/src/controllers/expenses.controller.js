// upload expenses
const expenseModel = require("../model/expense.model");
async function addExpenses(req, res) {
  try {
    const { title, amount, category, date } = req.body;

    const expense = await expenseModel.create({
      user: req.user.id, // Automatically links the logged-in user
      title,
      amount,
      category,
      date,
    });
    console.log(expense);

    res.status(201).json({
      message: "expenses added created successfully",
      expense,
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
    const expenses = await expenseModel
      .find({ user: req.user.id }) // Only fetch this user's expenses
      .populate("user", "username email"); // Populate user details without password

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
    // We got the id of the perticular product
    const { id } = req.params;

    // Get the updated amount and category
    const { amount, category } = req.body;

    if (!id) {
      return res.status(404).json({
        message: "Id didn't received",
      });
    }

    console.log("ID", id);
    const updatedExpenses = await expenseModel.findByIdAndUpdate(id, {
      amount,
      category,
    });

    if (!updateExpense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }
    // if the update is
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

async function deleteExpense(req, res) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(404).json({
        message: "Id didn't reached",
      });
    }

    const deletedExpense = await expenseModel.findByIdAndDelete(id);

    if (!deleteExpense) {
      return res.status(404).json({
        message: "expense not found",
      });
    }

    res.status(200).json({
      message: "expense deleted successfully",
      deletedExpense,
    });
  } catch (error) {
    res.status(400).json({
      message: "deleted expense didn't work",
      error: error.message,
    });
  }
}

module.exports = {
  addExpenses,
  getAllExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
};

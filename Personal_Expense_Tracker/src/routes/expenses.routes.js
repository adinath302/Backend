const express = require("express");
const expenseController = require("../controllers/expenses.controller");
const router = express.Router();
const { authUser } = require("../middlewares/auth.middleware");

router.post("/add", authUser, expenseController.addExpenses);

router.get("/", authUser, expenseController.getAllExpenses);

router.get("/:id", authUser, expenseController.getExpenseById);

router.patch("/:id", authUser, expenseController.updateExpense);

router.delete("/:id", authUser, expenseController.deleteExpense);

module.exports = router;

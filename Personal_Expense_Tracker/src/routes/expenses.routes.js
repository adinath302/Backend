const express = require("express");
const expenseController = require("../controllers/expenses.controller");
const router = express.Router();

router.post("/add", expenseController.addExpenses);

router.get("/", expenseController.getAllExpenses);

router.get("/:id", expenseController.getExpenseById);

module.exports = router;

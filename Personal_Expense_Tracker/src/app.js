const express = require("express"); // get the express
const expenseRoute = require("./routes/expenses.routes");
const authRoute = require("./routes/auth.routes");
const app = express(); // create the server

app.use(express.json());

app.use("/api/expenses", expenseRoute);

app.use("/api/auth", authRoute);

module.exports = app;

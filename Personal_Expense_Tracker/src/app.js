const express = require("express"); // get the express
const expenseRoute = require("./routes/expenses.routes");
const authRoute = require("./routes/auth.routes");
const app = express(); // create the server
const cookieParser = require("cookie-parser");

// to read the cookie
app.use(cookieParser);

app.use(express.json());

app.use("/api/expenses", expenseRoute);

app.use("/api/auth", authRoute);

module.exports = app;

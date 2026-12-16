const express = require("express"); // get the express
const expenceRoute = require("./routes/expenses.routes");
const app = express(); // create the server

app.use(express.json());

app.use("/api/expenses", expenceRoute);

module.exports = app;

const express = require("express");
const validationRules = require("./middleware/validation.middleware");

const app = express();

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello World!" });
});

app.post("/register", validationRules.validateRegister, (req, res) => {
  const { username, email, password } = req.body;

  res
    .status(201)
    .json({ message: "user created successfully", data: { username, email } });
});

module.exports = app;

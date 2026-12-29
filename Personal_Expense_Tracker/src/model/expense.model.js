const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  user: {
    // instade of takaing all the user details take only user id it will there even if the user name change
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    // it will never save the expense without user
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const expenseModel = mongoose.model("expense", expenseSchema);

module.exports = expenseModel;

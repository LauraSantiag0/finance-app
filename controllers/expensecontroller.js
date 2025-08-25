
const asyncHandler = require("express-async-handler");
const Expense = require("../model/Expense");

exports.expense_create_get = (req, res) => {
  res.render("expense_form", { title: "Add Expense" });
};

exports.expense_create_post = asyncHandler(async (req, res) => {
  const { amount, date, description } = req.body;

  if (!amount || !date) {
    return res.render("error", {
      message: "Amount and date are required." });
  }

  await Expense.create({
    amount: -Math.abs(parseFloat(amount)), 
    date,
    description: description || "",
  });

  res.redirect("/expense/list");
});

exports.expense_list = asyncHandler(async (req, res) => {
  const expenses = await Expense.findAll();
  const balance = expenses.reduce((total, e) => total + e.amount, 0);

  res.render("expense_list", {
    title: "Expense List",
    expenses,
    balance: balance.toFixed(2),
  });
});


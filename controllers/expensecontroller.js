

const asyncHandler = require("express-async-handler");



let expenses = [];
exports.expense_create_get = (req, res) => {
  res.render("expense_form", { title: "Add Expense" });
};

exports.expenses = expenses;

exports.expense_create_post = asyncHandler(async (req, res) => {
  const { amount, date, description } = req.body;

  if (!amount || !date) {
    return res.render("error", {
      message: "Amount and date are required.",
    });
  }

  expenses.push({
    amount: parseFloat(amount),
    date,
    description: description || "",
  });

  res.redirect("/expense/list");
});

exports.expense_list = (req,res) =>{
    const balance = expenses.reduce((total, expense) => total +(-Math.abs (expense.amount)), 0);
    res.render ("expense_list", {
        title: "Expense List",
        expenses,
        balance: balance.toFixed(2),
    });
};

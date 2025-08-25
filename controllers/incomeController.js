const asyncHandler = require("express-async-handler");
const Income = require("../model/Income"); // 👈 novo

exports.income_create_get = (req, res) => {
  res.render("income_form", { title: "Add Income" });
};

exports.income_create_post = asyncHandler(async (req, res) => {
  const { amount, date, description } = req.body;

  if (!amount || !date) {
    return res.render("error", {
      message: "Amount and date are required.",
    });
  }

  await Income.create({
    amount: parseFloat(amount),
    date,
    description: description || "",
  });

  res.redirect("/income/list");
});

exports.income_list = asyncHandler(async (req, res) => {
  const incomes = await Income.findAll();
  const balance = incomes.reduce((total, income) => total + income.amount, 0);

  res.render("income_list", {
    title: "Income List",
    incomes,
    balance: balance.toFixed(2),
  });
});

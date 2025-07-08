

const asyncHandler = require("express-async-handler");

let incomes = []; // Mantido aqui por simplicidade (como no seu original)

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

  incomes.push({
    amount: parseFloat(amount),
    date,
    description: description || "",
  });

  res.redirect("/incomes/list");
});

exports.income_list = (req, res) => {
  const balance = incomes.reduce((total, income) => total + income.amount, 0);
  res.render("income_list", {
    title: "Income List",
    incomes,
    balance: balance.toFixed(2),
  });
};

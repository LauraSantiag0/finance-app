const Income = require("../model/Income");
const Expense = require("../model/Expense");

exports.balance_get = async (req, res) => {
  try {
    const incomes = await Income.findAll();
    const expenses = await Expense.findAll();

    const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);
    const totalExpense = expenses.reduce((sum, expense) => sum + Math.abs(expense.amount), 0);
    const finalBalance = totalIncome - totalExpense;

    res.render("balance", {
      title: "Overall Balance",
      totalIncome: totalIncome.toFixed(2),
      totalExpense: totalExpense.toFixed(2),
      finalBalance: finalBalance.toFixed(2),
    });
  } catch (error) {
    console.error("Erro ao calcular o balanço:", error);
    res.status(500).render("error", { message: "Erro ao calcular o balanço." });
  }
};

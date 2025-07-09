const {incomes} = require ("./incomeController");
const {expenses} = require ("./expensecontroller");

exports.balance_get = (req,res) => {
    const totalIncome = incomes.reduce((total, income) => total + income.amount, 0);
    const totalExpense = expenses.reduce((total, expense)=> total + Math.abs(expense.amount), 0);
    const finalBalance = totalIncome - totalExpense;

    res.render("balance",{
        title: "Overall Balance",
        totalIncome:totalIncome.toFixed(2),
        totalExpense: totalExpense.toFixed(2),
        finalBalance: finalBalance.toFixed(2),

    });
};
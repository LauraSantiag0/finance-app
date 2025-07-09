const express = require("express");
const router = express.Router();
const expensescontroller = require("../controllers/expensecontroller");

// Formulário para adicionar expense
router.get("/add", expensescontroller.expense_create_get);

// Processamento do formulário
router.post("/add", expensescontroller.expense_create_post);

// Listagem de expenses
router.get("/list", expensescontroller.expense_list);

module.exports = router;

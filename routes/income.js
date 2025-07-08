
const express = require("express");
const router = express.Router();
const incomeController = require("../controllers/incomeController");

// Formulário para adicionar income
router.get("/add", incomeController.income_create_get);

// Processamento do formulário
router.post("/add", incomeController.income_create_post);

// Listagem de incomes
router.get("/list", incomeController.income_list);

module.exports = router;

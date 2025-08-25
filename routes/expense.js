const express = require("express");
const router = express.Router();
const expensescontroller = require("../controllers/expensecontroller");

router.get("/add", expensescontroller.expense_create_get);


router.post("/add", expensescontroller.expense_create_post);


router.get("/list", expensescontroller.expense_list);

module.exports = router;

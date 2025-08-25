
const express = require("express");
const router = express.Router();
const incomeController = require("../controllers/incomeController");


router.get("/add", incomeController.income_create_get);


router.post("/add", incomeController.income_create_post);


router.get("/list", incomeController.income_list);

module.exports = router;

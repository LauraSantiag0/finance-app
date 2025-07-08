var express = require('express');
const userController = require ("../controllers/usercontroller")
var router = express.Router();



/* GET users listing. */
router.get('/', userController.user_list);

// Display the form to create a new user (vai criar um formulario para criar um novo usuario)
router.get("/create", userController.user_create_get);
router.post("/create", userController.user_create_post);
module.exports = router;

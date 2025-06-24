var express = require('express');
const userController = require ("../controllers/usercontroller")
var router = express.Router();



/* GET users listing. */
router.get('/', userController.user_list);

router.get ('/cool',function(req, res, next) {
  res.send('This is the cool users page');
});

module.exports = router;

const asyncHandler = require("express-async-handler");
const { body, validationResult } = require("express-validator");
const user_data = require( "../model/userData.js")
const user_model = require("../model/userModel");

exports.user_list = asyncHandler(async (req, res, next) => {
    const users = await user_data.allUsers.getAllUsers();
    res.render ("user_list", {
        title: "Users List",
        users: users ,
    })
});

exports.user_create_get = (req, res, next) => (
    res.render ("user_form",{
        title : "Create a New User"
    })
)

exports.user_create_post = [
body("first_name")
    .trim()
    .isLength({ min: 1 })
    .escape()
    .withMessage("First name must be specified.")
    .isAlphanumeric()
    .withMessage("First name has non-alphanumeric characters."),
body("last_name")
    .trim()
    .isLength({ min: 1 })
    .escape()
    .withMessage("Last name must be specified.")
    .isAlphanumeric()
    .withMessage("Last name has non-alphanumeric characters."),
body("email")
    .trim()
    .isEmail()
    .withMessage(
      "Email must be specified and should be a valid email address."
    ),
body("password")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long."),
asyncHandler(async (req, res, next) => {
    const errors = validationResult(req);
    const user = new user_model.User(
      req.body.user_id || "default",
      req.body.first_name,
      req.body.last_name,
      req.body.email,
      req.body.password
    );
    if (!errors.isEmpty()) {
      res.render("user_form", {
        title: "Create User",
        user: user,
        errors: errors.array(),
      });
      return;
    }
    //Data from form is valid
    await user_data.allUsers
      .addUser(user)
      .then(() => {
        console.log("User created successfully");
        res.redirect("/users");
      })
      .catch((err) => {
        console.error("Error creating user:", err);
        return next(err);
      });
}),
]

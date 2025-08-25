const asyncHandler = require("express-async-handler");
const { body, validationResult } = require("express-validator");
const User = require ("../model/User");

exports.user_list = asyncHandler(async (req, res) => {
  const users = await User.findAll();
  res.render("user_list", {
    title: "Users List",
    users,
  });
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
    const userData = {
      firstName: req.body.first_name,
      lastName: req.body.last_name,
      email: req.body.email,
      password: req.body.password,
    };
    if (!errors.isEmpty()) {
      res.render("user_form", {
        title: "Create User",
        user: userData,
        errors: errors.array(),
      });
      return;
    }
   try {
      const [user, created] = await User.findOrCreate({
        where: { email: userData.email },
        defaults: userData,
      });

      if (!created) {
        return res.render("error", { message: "User already exists." });
      }

      console.log("User created successfully");
      res.redirect("/users");
    } catch (err) {
      console.error("Error creating user:", err);
      res.render("error", { message: "Error creating user." });
    }
  }),
];

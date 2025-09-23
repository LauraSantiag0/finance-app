// controllers/usercontroller.js
const asyncHandler = require("express-async-handler");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcrypt");
const User = require("../model/User");

/* ========================
 *  LISTA E FORMULÁRIOS
 * ======================== */

exports.user_list = asyncHandler(async (req, res) => {
  const users = await User.findAll();
  res.render("user_list", { title: "Users List", users });
});

exports.user_create_get = (req, res) =>
  res.render("user_form", { title: "Create a New User" });

exports.user_create_post = [
  body("first_name")
    .trim()
    .isLength({ min: 1 }).withMessage("First name must be specified.")
    .isAlphanumeric().withMessage("First name has non-alphanumeric characters."),
  body("last_name")
    .trim()
    .isLength({ min: 1 }).withMessage("Last name must be specified.")
    .isAlphanumeric().withMessage("Last name has non-alphanumeric characters."),
  body("email")
    .trim()
    .isEmail().withMessage("Email must be specified and should be a valid email address."),
  body("password")
    .trim()
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long."),
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);

    // prepara dados
    const userData = {
      firstName: req.body.first_name,
      lastName: req.body.last_name,
      email: req.body.email,
      password: req.body.password, // será hasheada abaixo
    };

    if (!errors.isEmpty()) {
      return res.render("user_form", {
        title: "Create User",
        user: userData,
        errors: errors.array(),
      });
    }

    try {
      // hash da senha antes de salvar
      const hash = await bcrypt.hash(userData.password, 10);
      userData.password = hash;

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

/* ========================
 *  LOGIN / LOGOUT
 * ======================== */

// GET /auth/login
exports.showLogin = (req, res) => {
  const error = req.session.flashError || null;
  req.session.flashError = null;
  res.render("login", { error });
};

// POST /auth/login
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      req.session.flashError = "E-mail ou senha inválidos.";
      return res.redirect("/auth/login");
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      req.session.flashError = "E-mail ou senha inválidos.";
      return res.redirect("/auth/login");
    }

    // guarda um objeto "limpo" na sessão (usado pelo res.locals.user no app.js)
    req.session.user = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    };
    req.session.userId = user.id;

    req.session.save(() => res.redirect("/")); // vai pra home/dashboard
  } catch (err) {
    console.error("[LOGIN ERROR]", err);
    req.session.flashError = "Falha ao fazer login. Tente novamente.";
    res.redirect("/auth/login");
  }
});

// GET /auth/logout
exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect("/auth/login"));
};

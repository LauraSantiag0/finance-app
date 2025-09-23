const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser'); // (opcional p/ sessões, pode deixar)
const logger = require('morgan');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const incomeRouter = require('./routes/income');
const expenseRouter = require('./routes/expense');
const balanceRouter = require("./routes/balance");
const sequelize = require("./model/index");
// const Income = require("./model/Income");   // <-- (opcional) não usado aqui
// const Expense = require("./model/Expense"); // <-- (opcional) não usado aqui
const session = require('express-session');
const authRouter = require('./routes/auth');

sequelize.sync(); // Cria as tabelas se não existirem

const app = express();

// ----- View engine -----
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

// ----- Middlewares base -----
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser()); // <-- opcional (não é necessário pro express-session)

// ----- Sessão (ajuste principal) -----
app.use(session({
  secret: 'super-secret-password', // troque em produção
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 8 // <-- adicionamos expiração: 8 horas
  }
}));

// ----- Disponibiliza o usuário logado nas views Pug -----
app.use((req, res, next) => {
  res.locals.user = req.session.user || null; // <-- deixamos como você já estava usando
  next();
});

// ----- Arquivos estáticos -----
app.use(express.static(path.join(__dirname, 'public')));

// ----- Rotas -----
app.use('/auth', authRouter); // /auth/login, /auth/logout
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/income', incomeRouter);
app.use('/expense', expenseRouter);
app.use("/balance", balanceRouter);

// ----- Log de rota não encontrada (debug) -----
app.use((req, res, next) => {
  console.log(`[ROTA NÃO ENCONTRADA] Método: ${req.method} - URL: ${req.originalUrl}`);
  next();
});

// ----- 404 -----
app.use(function(req, res, next) {
  next(createError(404));
});

// ----- Handler de erro -----
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
  
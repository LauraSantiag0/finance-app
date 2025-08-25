const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const incomeRouter = require('./routes/income');
const expenseRouter = require('./routes/expense');
const balanceRouter = require("./routes/balance");
const sequelize = require("./model/index");
const Income = require("./model/Income");
const Expense = require("./model/Expense");
const session = require('express-session')
const authRouter = require('./routes/auth');


sequelize.sync(); // Cria as tabelas se não existirem


var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');



app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use (session({ //ativo o middleware
  secret: 'super-secret-password',
  resave: false, //NÃO salvar a sessão no servidor novamente se nada mudou
  saveUninitialized:false //NÃO criar uma sessão nova automaticamente ate que eu guarde algo nela
}));



app.use(express.static(path.join(__dirname, 'public')));

app.use('/auth', authRouter)
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/income', incomeRouter);
app.use('/expense', expenseRouter);
app.use("/balance", balanceRouter)


app.use((req, res, next) => {
  console.log(`[ROTA NÃO ENCONTRADA] Método: ${req.method} - URL: ${req.originalUrl}`);
  next();
});


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});



module.exports = app;

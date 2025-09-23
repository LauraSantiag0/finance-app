const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../model/User'); // ajusta: use o mesmo model do controller
const { preventLoggedInAccess } = require('../middleware/auth');

// GET /auth/login → mostra o formulário de login
router.get('/login', preventLoggedInAccess, (req, res) => {
  const error = req.session.flashError || null;
  req.session.flashError = null;
  res.render('login', { error });
});

// POST /auth/login → processa os dados do formulário
router.post('/login', preventLoggedInAccess, async (req, res) => {
  const { email, password } = req.body;

  try {
    // busca usuário por email
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.render('login', { error: 'User not found' });
    }

    // compara senha
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.render('login', { error: 'Incorrect password' });
    }

    // salva dados na sessão
    req.session.user = {
      id: user.id,
      role: user.role,
      firstName: user.firstName,
      email: user.email
    };

    // redireciona (ajuste conforme sua app tem /dashboard, /balance, etc.)
    if (user.role === 'admin') {
      return res.redirect('/admin/dashboard');
    } else {
      return res.redirect('/balance'); // ou "/" se preferir
    }

  } catch (err) {
    console.error(err);
    res.render('login', { error: 'Server error' });
  }
});

// GET /auth/logout → encerra a sessão
router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    res.clearCookie('connect.sid');
    res.redirect('/auth/login');
  });
});

module.exports = router;

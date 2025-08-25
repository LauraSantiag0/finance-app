const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../model/userModel');
const { preventLoggedInAccess } = require('../middleware/auth');

// GET /auth/login → mostra o formulário de login
router.get('/login', preventLoggedInAccess, (req, res) => {
  res.render('login');
});

// POST /auth/login → processa os dados do formulário
router.post('/login', preventLoggedInAccess, async (req, res) => {
  const { username, password } = req.body;

  try {
    // Busca o usuário no banco de dados
    const user = await User.findOne({ where: { username } });

    // Se o usuário não for encontrado, exibe erro
    if (!user) {
      return res.render('login', { error: 'User not found' });
    }

    // Compara a senha informada com a senha criptografada no banco
    const match = await bcrypt.compare(password, user.password);

    // Se a senha estiver incorreta, exibe erro
    if (!match) {
      return res.render('login', { error: 'Incorrect password' });
    }

    // Salva as informações do usuário na sessão
    req.session.user = {
      id: user.id,
      role: user.role,
      username: user.username
    };

    // Redireciona o usuário para o dashboard de acordo com o papel
    if (user.role === 'admin') {
      return res.redirect('/admin/dashboard');
    } else {
      return res.redirect('/user/dashboard');
    }

  } catch (err) {
    console.error(err);
    // Em caso de erro no servidor, exibe mensagem genérica
    res.render('login', { error: 'Server error' });
  }
});

// GET /auth/logout → encerra a sessão e redireciona para o login
router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    res.clearCookie('connect.sid'); // remove o cookie da sessão
    res.redirect('/auth/login');
  });
});

module.exports = router;

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const jwtConfig = require('../config/jwt');
const { success, error } = require('../utils/response');

// POST /api/v1/auth/login
const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return error(res, 'Username et password requis', 400);
    }

    const user = await User.findOne({ username });
    if (!user) {
      return error(res, 'Identifiants incorrects', 401);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return error(res, 'Identifiants incorrects', 401);
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      jwtConfig.secret,
      { expiresIn: jwtConfig.expiresIn }
    );

    return success(res, { token, user: { id: user._id, username: user.username } }, 'Connexion réussie');
  } catch (err) {
    next(err);
  }
};

module.exports = { login };

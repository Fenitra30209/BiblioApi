const router = require('express').Router();
const { login } = require('../controllers/authController');

// POST /api/v1/auth/login
router.post('/login', login);

module.exports = router;

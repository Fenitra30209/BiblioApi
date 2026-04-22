const router = require('express').Router();
const { getAllBorrows, createBorrow, returnBorrow } = require('../controllers/borrowController');
const authMiddleware = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { createBorrowRules } = require('../validators/borrowValidator');

router.get('/',               authMiddleware, getAllBorrows);
router.post('/',              authMiddleware, createBorrowRules, validate, createBorrow);
router.patch('/:id/return',   authMiddleware, returnBorrow);

module.exports = router;

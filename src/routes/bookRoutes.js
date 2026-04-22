const router = require('express').Router();
const { getAllBooks, getBookById, createBook, updateBook, deleteBook } = require('../controllers/bookController');
const authMiddleware = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { createBookRules, updateBookRules } = require('../validators/bookValidator');

router.get('/',     getAllBooks);
router.get('/:id',  getBookById);
router.post('/',    authMiddleware, createBookRules, validate, createBook);
router.put('/:id',  authMiddleware, updateBookRules, validate, updateBook);
router.delete('/:id', authMiddleware, deleteBook);

module.exports = router;

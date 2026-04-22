const router = require('express').Router();
const { getAllAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor } = require('../controllers/authorController');
const authMiddleware = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { createAuthorRules, updateAuthorRules } = require('../validators/authorValidator');

router.get('/',     getAllAuthors);
router.get('/:id',  getAuthorById);
router.post('/',    authMiddleware, createAuthorRules, validate, createAuthor);
router.put('/:id',  authMiddleware, updateAuthorRules, validate, updateAuthor);
router.delete('/:id', authMiddleware, deleteAuthor);

module.exports = router;

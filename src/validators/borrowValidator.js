const { body } = require('express-validator');

const createBorrowRules = [
  body('user_name').notEmpty().withMessage("Le nom d'utilisateur est requis.").trim(),
  body('book_id').notEmpty().withMessage("L'identifiant du livre est requis.").isMongoId().withMessage("book_id invalide."),
];

module.exports = { createBorrowRules };

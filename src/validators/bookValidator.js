const { body } = require('express-validator');

const createBookRules = [
  body('title').notEmpty().withMessage('Le titre est requis.').trim(),
  body('isbn')
    .notEmpty().withMessage("L'ISBN est requis.")
    .matches(/^(97(8|9))?\d{9}(\d|X)$/).withMessage("Format ISBN invalide.")
    .trim(),
  body('year')
    .notEmpty().withMessage("L'année est requise.")
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage("L'année doit être un entier valide."),
  body('author_id').notEmpty().withMessage("L'auteur est requis.").isMongoId().withMessage("author_id invalide."),
  body('available').optional().isBoolean().withMessage("available doit être un booléen."),
];

const updateBookRules = [
  body('title').optional().notEmpty().withMessage('Le titre ne peut pas être vide.').trim(),
  body('isbn')
    .optional()
    .matches(/^(97(8|9))?\d{9}(\d|X)$/).withMessage("Format ISBN invalide.")
    .trim(),
  body('year')
    .optional()
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage("L'année doit être un entier valide."),
  body('author_id').optional().isMongoId().withMessage("author_id invalide."),
  body('available').optional().isBoolean().withMessage("available doit être un booléen."),
];

module.exports = { createBookRules, updateBookRules };

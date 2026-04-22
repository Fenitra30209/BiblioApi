const { body } = require('express-validator');

const createAuthorRules = [
  body('first_name').notEmpty().withMessage('Le prénom est requis.').trim(),
  body('last_name').notEmpty().withMessage('Le nom est requis.').trim(),
  body('nationality').optional().trim(),
];

const updateAuthorRules = [
  body('first_name').optional().notEmpty().withMessage('Le prénom ne peut pas être vide.').trim(),
  body('last_name').optional().notEmpty().withMessage('Le nom ne peut pas être vide.').trim(),
  body('nationality').optional().trim(),
];

module.exports = { createAuthorRules, updateAuthorRules };

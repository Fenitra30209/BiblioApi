const { validationResult } = require('express-validator');
const { error } = require('../utils/response');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = {};
    errors.array().forEach(e => {
      if (!formatted[e.path]) formatted[e.path] = [];
      formatted[e.path].push(e.msg);
    });
    return error(res, 'Validation échouée', 422, formatted);
  }
  next();
};

module.exports = validate;

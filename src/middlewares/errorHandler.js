const { error } = require('../utils/response');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error('❌ Erreur :', err.message);

  // Erreur Mongoose : duplication (ex: ISBN unique)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return error(res, `Valeur dupliquée pour le champ '${field}'`, 422);
  }

  // Erreur Mongoose : ObjectId invalide
  if (err.name === 'CastError') {
    return error(res, 'Identifiant invalide', 400);
  }

  return error(res, err.message || 'Erreur serveur interne', err.status || 500);
};

module.exports = errorHandler;

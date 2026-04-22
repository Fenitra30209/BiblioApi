/**
 * Réponse succès uniforme : { success, data, message }
 */
const success = (res, data, message = 'OK', statusCode = 200) => {
  return res.status(statusCode).json({ success: true, data, message });
};

/**
 * Réponse erreur uniforme : { success, message, errors? }
 */
const error = (res, message = 'Erreur serveur', statusCode = 500, errors = null) => {
  const body = { success: false, message };
  if (errors) body.errors = errors;
  return res.status(statusCode).json(body);
};

module.exports = { success, error };

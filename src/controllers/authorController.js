const Author = require('../models/Author');
const Book = require('../models/Book');
const { success, error } = require('../utils/response');

// GET /api/v1/authors
const getAllAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find().sort({ last_name: 1 });
    return success(res, authors, 'Liste des auteurs');
  } catch (err) {
    next(err);
  }
};

// GET /api/v1/authors/:id
const getAuthorById = async (req, res, next) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) return error(res, 'Auteur introuvable', 404);

    const books = await Book.find({ author_id: author._id });
    return success(res, { ...author.toObject(), books }, 'Détails de l\'auteur');
  } catch (err) {
    next(err);
  }
};

// POST /api/v1/authors
const createAuthor = async (req, res, next) => {
  try {
    const { first_name, last_name, nationality } = req.body;
    const author = await Author.create({ first_name, last_name, nationality });
    return success(res, author, 'Auteur créé avec succès', 201);
  } catch (err) {
    next(err);
  }
};

// PUT /api/v1/authors/:id
const updateAuthor = async (req, res, next) => {
  try {
    const author = await Author.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!author) return error(res, 'Auteur introuvable', 404);
    return success(res, author, 'Auteur mis à jour');
  } catch (err) {
    next(err);
  }
};

// DELETE /api/v1/authors/:id
const deleteAuthor = async (req, res, next) => {
  try {
    const author = await Author.findByIdAndDelete(req.params.id);
    if (!author) return error(res, 'Auteur introuvable', 404);
    return success(res, null, 'Auteur supprimé avec succès', 204);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor };

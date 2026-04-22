const Book = require('../models/Book');
const Author = require('../models/Author');
const { success, error } = require('../utils/response');

// GET /api/v1/books?available=true|false
const getAllBooks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.available !== undefined) {
      filter.available = req.query.available === 'true';
    }

    const books = await Book.find(filter).populate('author_id', 'first_name last_name');

    const formatted = books.map(b => ({
      id: b._id,
      title: b.title,
      isbn: b.isbn,
      year: b.year,
      available: b.available,
      author: b.author_id
        ? { id: b.author_id._id, first_name: b.author_id.first_name, last_name: b.author_id.last_name }
        : null,
    }));

    const msg = req.query.available !== undefined
      ? `Liste des livres ${filter.available ? 'disponibles' : 'indisponibles'}`
      : 'Liste des livres';

    return success(res, formatted, msg);
  } catch (err) {
    next(err);
  }
};

// GET /api/v1/books/:id
const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id).populate('author_id', 'first_name last_name nationality');
    if (!book) return error(res, 'Livre introuvable', 404);

    const data = {
      id: book._id,
      title: book.title,
      isbn: book.isbn,
      year: book.year,
      available: book.available,
      author: book.author_id
        ? { id: book.author_id._id, first_name: book.author_id.first_name, last_name: book.author_id.last_name, nationality: book.author_id.nationality }
        : null,
    };

    return success(res, data, 'Détails du livre');
  } catch (err) {
    next(err);
  }
};

// POST /api/v1/books
const createBook = async (req, res, next) => {
  try {
    const { title, isbn, year, available, author_id } = req.body;

    const authorExists = await Author.findById(author_id);
    if (!authorExists) return error(res, 'Auteur introuvable', 404);

    const book = await Book.create({ title, isbn, year, available, author_id });
    await book.populate('author_id', 'first_name last_name');

    const data = {
      id: book._id,
      title: book.title,
      isbn: book.isbn,
      year: book.year,
      available: book.available,
      author: { id: book.author_id._id, first_name: book.author_id.first_name, last_name: book.author_id.last_name },
    };

    return success(res, data, 'Livre créé avec succès', 201);
  } catch (err) {
    next(err);
  }
};

// PUT /api/v1/books/:id
const updateBook = async (req, res, next) => {
  try {
    if (req.body.author_id) {
      const authorExists = await Author.findById(req.body.author_id);
      if (!authorExists) return error(res, 'Auteur introuvable', 404);
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    ).populate('author_id', 'first_name last_name');

    if (!book) return error(res, 'Livre introuvable', 404);

    return success(res, book, 'Livre mis à jour');
  } catch (err) {
    next(err);
  }
};

// DELETE /api/v1/books/:id
const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return error(res, 'Livre introuvable', 404);
    return success(res, null, 'Livre supprimé avec succès', 204);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };

const Borrow = require('../models/Borrow');
const Book = require('../models/Book');
const { success, error } = require('../utils/response');

// GET /api/v1/borrows
const getAllBorrows = async (req, res, next) => {
  try {
    const borrows = await Borrow.find({ returned_at: null })
      .populate('book_id', 'title isbn');

    const formatted = borrows.map(b => ({
      id: b._id,
      user_name: b.user_name,
      book_id: b.book_id?._id,
      book: b.book_id ? { title: b.book_id.title, isbn: b.book_id.isbn } : null,
      borrowed_at: b.borrowed_at,
      returned_at: b.returned_at,
    }));

    return success(res, formatted, 'Liste des emprunts en cours');
  } catch (err) {
    next(err);
  }
};

// POST /api/v1/borrows
const createBorrow = async (req, res, next) => {
  try {
    const { user_name, book_id } = req.body;

    const book = await Book.findById(book_id);
    if (!book) return error(res, 'Livre introuvable', 404);
    if (!book.available) return error(res, 'Ce livre n\'est pas disponible', 422);

    const borrow = await Borrow.create({ user_name, book_id });

    // Marquer le livre comme indisponible
    book.available = false;
    await book.save();

    return success(res, {
      id: borrow._id,
      user_name: borrow.user_name,
      book_id: borrow.book_id,
      borrowed_at: borrow.borrowed_at,
      returned_at: borrow.returned_at,
    }, 'Emprunt enregistré avec succès', 201);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/v1/borrows/:id/return
const returnBorrow = async (req, res, next) => {
  try {
    const borrow = await Borrow.findById(req.params.id);
    if (!borrow) return error(res, 'Emprunt introuvable', 404);
    if (borrow.returned_at) return error(res, 'Ce livre a déjà été retourné', 422);

    borrow.returned_at = new Date();
    await borrow.save();

    // Remettre le livre disponible
    await Book.findByIdAndUpdate(borrow.book_id, { available: true });

    return success(res, {
      id: borrow._id,
      user_name: borrow.user_name,
      book_id: borrow.book_id,
      borrowed_at: borrow.borrowed_at,
      returned_at: borrow.returned_at,
    }, 'Livre retourné avec succès');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllBorrows, createBorrow, returnBorrow };

require('dotenv').config();
const mongoose = require('mongoose');
const Author = require('../src/models/Author');
const Book = require('../src/models/Book');
const Borrow = require('../src/models/Borrow');
const User = require('../src/models/User');

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('✅ MongoDB connecté');

  // Nettoyage
  await Promise.all([
    Author.deleteMany(),
    Book.deleteMany(),
    Borrow.deleteMany(),
    User.deleteMany(),
  ]);
  console.log('🗑️  Collections vidées');

  // Création utilisateur admin
  await User.create({ username: 'admin', password: 'password123' });
  console.log('👤 Utilisateur admin créé (password: password123)');

  // 3 Auteurs
  const authors = await Author.insertMany([
    { first_name: 'Robert', last_name: 'Martin', nationality: 'Américain' },
    { first_name: 'Eric', last_name: 'Evans', nationality: 'Américain' },
    { first_name: 'Martin', last_name: 'Fowler', nationality: 'Britannique' },
  ]);
  console.log('✍️  3 auteurs créés');

  // 5 Livres
  const books = await Book.insertMany([
    { title: 'Clean Code', isbn: '9780132350884', year: 2008, available: true, author_id: authors[0]._id },
    { title: 'The Clean Coder', isbn: '9780137081073', year: 2011, available: true, author_id: authors[0]._id },
    { title: 'Domain-Driven Design', isbn: '9780321125217', year: 2003, available: false, author_id: authors[1]._id },
    { title: 'Refactoring', isbn: '9780201485677', year: 1999, available: true, author_id: authors[2]._id },
    { title: 'Patterns of Enterprise Application Architecture', isbn: '9780321127426', year: 2002, available: true, author_id: authors[2]._id },
  ]);
  console.log('📚 5 livres créés');

  // 2 Emprunts (le livre 3 est indisponible)
  await Borrow.insertMany([
    { user_name: 'Alice Dupont', book_id: books[2]._id, borrowed_at: new Date('2026-04-01') },
    { user_name: 'Bob Martin', book_id: books[0]._id, borrowed_at: new Date('2026-04-10'), returned_at: new Date('2026-04-15') },
  ]);
  console.log('📋 2 emprunts créés');

  console.log('\n🎉 Seed terminé avec succès !');
  process.exit(0);
};

seed().catch(err => {
  console.error('❌ Erreur seed :', err);
  process.exit(1);
});

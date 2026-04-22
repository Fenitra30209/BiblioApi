const router = require('express').Router();

router.use('/auth',    require('./authRoutes'));
router.use('/authors', require('./authorRoutes'));
router.use('/books',   require('./bookRoutes'));
router.use('/borrows', require('./borrowRoutes'));

module.exports = router;

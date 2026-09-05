const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  getSearchSuggestions,
  getHomeCollections,
  addReview
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');

router.get('/', getProducts);
router.get('/search/suggestions', getSearchSuggestions);
router.get('/featured/home', getHomeCollections);
router.get('/:id', getProductById);
router.post('/:id/reviews', protect, addReview);

module.exports = router;

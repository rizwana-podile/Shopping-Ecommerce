const Product = require('../models/Product');
const Review = require('../models/Review');

// @desc   Get all products with full filtering, multi-facet search, sorting, and pagination
// @route  GET /api/products
const getProducts = async (req, res) => {
  try {
    const {
      keyword,
      category,
      subcategory,
      brand,
      minPrice,
      maxPrice,
      rating,
      discount,
      size,
      color,
      inStock,
      sort = 'popularity',
      page = 1,
      limit = 16
    } = req.query;

    let allItems = await Product.find({ approvalStatus: 'approved' });

    // 1. Keyword search
    if (keyword && keyword.trim()) {
      const kw = keyword.toLowerCase().trim();
      allItems = allItems.filter(p => 
        (p.title && p.title.toLowerCase().includes(kw)) ||
        (p.brand && p.brand.toLowerCase().includes(kw)) ||
        (p.category && p.category.toLowerCase().includes(kw)) ||
        (p.subcategory && p.subcategory.toLowerCase().includes(kw)) ||
        (p.description && p.description.toLowerCase().includes(kw)) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(kw)))
      );
    }

    // 2. Category filter
    if (category) {
      allItems = allItems.filter(p => 
        p.category && p.category.toLowerCase() === category.toLowerCase()
      );
    }

    // 3. Subcategory filter
    if (subcategory) {
      const subs = subcategory.split(',').map(s => s.trim().toLowerCase());
      allItems = allItems.filter(p => 
        p.subcategory && subs.includes(p.subcategory.toLowerCase())
      );
    }

    // 4. Brand filter (supports comma-separated)
    if (brand) {
      const brands = brand.split(',').map(b => b.trim().toLowerCase());
      allItems = allItems.filter(p => 
        p.brand && brands.includes(p.brand.toLowerCase())
      );
    }

    // 5. Price filter
    if (minPrice !== undefined && minPrice !== '' && Number.isFinite(Number(minPrice))) {
      const minP = Number(minPrice);
      allItems = allItems.filter(p => p.price >= minP);
    }
    if (maxPrice !== undefined && maxPrice !== '' && Number.isFinite(Number(maxPrice))) {
      const maxP = Number(maxPrice);
      allItems = allItems.filter(p => p.price <= maxP);
    }

    // 6. Rating filter
    if (rating !== undefined && rating !== '' && Number.isFinite(Number(rating))) {
      const minRating = Number(rating);
      allItems = allItems.filter(p => p.rating >= minRating);
    }

    // 7. Discount filter
    if (discount !== undefined && discount !== '' && Number.isFinite(Number(discount))) {
      const minDiscount = Number(discount);
      allItems = allItems.filter(p => (p.discount || 0) >= minDiscount);
    }

    // 8. Size filter
    if (size) {
      const sizes = size.split(',').map(s => s.trim().toLowerCase());
      allItems = allItems.filter(p => 
        p.sizes && p.sizes.some(sz => sizes.some(s => sz.toLowerCase().includes(s)))
      );
    }

    // 9. Color filter
    if (color) {
      const colors = color.split(',').map(c => c.trim().toLowerCase());
      allItems = allItems.filter(p => 
        p.colors && p.colors.some(col => colors.some(c => col.toLowerCase().includes(c)))
      );
    }

    // 10. In Stock filter
    if (inStock === 'true' || inStock === true) {
      allItems = allItems.filter(p => p.stock > 0);
    }

    // Dynamic Facets / Filters based on current matched products
    const availableBrands = [...new Set(allItems.map(p => p.brand).filter(Boolean))].sort();
    const availableSubcategories = [...new Set(allItems.map(p => p.subcategory).filter(Boolean))].sort();
    const priceMin = allItems.length ? Math.min(...allItems.map(p => p.price)) : 0;
    const priceMax = allItems.length ? Math.max(...allItems.map(p => p.price)) : 10000;

    // Sorting
    switch (sort) {
      case 'price-low-high':
        allItems.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        allItems.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        allItems.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'discount':
        allItems.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      case 'newest':
        allItems.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'popularity':
      default:
        allItems.sort((a, b) => (b.numReviews || 0) - (a.numReviews || 0));
        break;
    }

    // Pagination
    const total = allItems.length;
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 16));
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedProducts = allItems.slice(startIndex, startIndex + limitNum);

    res.json({
      success: true,
      count: paginatedProducts.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      facets: {
        brands: availableBrands,
        subcategories: availableSubcategories,
        minPrice: priceMin,
        maxPrice: priceMax
      },
      products: paginatedProducts
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get product details by ID, with similar & bundle products
// @route  GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Fetch similar products in same category/subcategory
    const allInCat = await Product.find({ 
      category: product.category,
      approvalStatus: 'approved'
    });
    const similarProducts = allInCat
      .filter(p => (p._id || p.id) !== (product._id || product.id))
      .slice(0, 6);

    // Frequently bought together bundle (2 items from accessories or related subcategories)
    const bundleCandidates = allInCat
      .filter(p => (p._id || p.id) !== (product._id || product.id) && p.price < product.price)
      .slice(0, 2);

    // Fetch customer reviews
    const reviews = await Review.find({ productId: product._id || product.id });

    res.json({
      success: true,
      product,
      similarProducts,
      frequentlyBoughtTogether: bundleCandidates,
      reviews
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Search suggestions autocomplete
// @route  GET /api/products/search/suggestions
const getSearchSuggestions = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || !q.trim()) {
      return res.json({ success: true, suggestions: [] });
    }

    const query = q.toLowerCase().trim();
    const all = await Product.find({ approvalStatus: 'approved' });
    const matched = all.filter(p => 
      (p.title && p.title.toLowerCase().includes(query)) ||
      (p.brand && p.brand.toLowerCase().includes(query)) ||
      (p.category && p.category.toLowerCase().includes(query)) ||
      (p.subcategory && p.subcategory.toLowerCase().includes(query))
    ).slice(0, 8);

    const suggestions = matched.map(p => ({
      id: p._id || p.id,
      title: p.title,
      brand: p.brand,
      category: p.category,
      image: p.images && p.images[0] ? p.images[0] : '',
      price: p.price
    }));

    res.json({ success: true, suggestions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get Homepage featured products and deals
// @route  GET /api/products/featured/home
const getHomeCollections = async (req, res) => {
  try {
    const all = await Product.find({ approvalStatus: 'approved' });

    const flashDeals = all.filter(p => p.isDealOfTheDay || (p.discount && p.discount >= 50)).slice(0, 8);
    const trending = all.filter(p => (p.rating || 0) >= 4.6).slice(0, 8);
    const newArrivals = [...all].reverse().slice(0, 8);
    const bestSellers = [...all].sort((a, b) => (b.numReviews || 0) - (a.numReviews || 0)).slice(0, 8);

    const womenCollection = all.filter(p => p.category === "Women's Fashion").slice(0, 6);
    const menCollection = all.filter(p => p.category === "Men's Fashion").slice(0, 6);
    const kidsCollection = all.filter(p => p.category === "Kids").slice(0, 6);
    const jewelleryCollection = all.filter(p => p.category === "Jewellery" || p.category === "Earrings").slice(0, 6);

    res.json({
      success: true,
      collections: {
        flashDeals,
        trending,
        newArrivals,
        bestSellers,
        womenCollection,
        menCollection,
        kidsCollection,
        jewelleryCollection
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Add review to product
// @route  POST /api/products/:id/reviews
const addReview = async (req, res) => {
  try {
    const { rating, comment, title = '', images = [] } = req.body;
    const ratingNum = Number(rating);
    if (!Number.isFinite(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be a number between 1 and 5' });
    }
    if (!comment || !String(comment).trim()) {
      return res.status(400).json({ success: false, message: 'Review comment cannot be empty' });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const review = await Review.create({
      productId: product._id || product.id,
      userId: req.user._id || req.user.id,
      userName: req.user.name,
      rating: ratingNum,
      title: String(title).trim(),
      comment: String(comment).trim(),
      images,
      verifiedPurchase: true
    });

    // Recalculate average rating
    const allReviews = await Review.find({ productId: product._id || product.id });
    const avgRating = allReviews.reduce((acc, r) => acc + r.rating, 0) / (allReviews.length || 1);

    await Product.findByIdAndUpdate(product._id || product.id, {
      rating: Number(avgRating.toFixed(1)),
      numReviews: allReviews.length
    });

    res.status(201).json({ success: true, message: 'Review added successfully', review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  getSearchSuggestions,
  getHomeCollections,
  addReview
};

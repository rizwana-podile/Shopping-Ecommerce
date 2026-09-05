import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Heart, 
  ShoppingBag, 
  Zap, 
  Share2, 
  ShieldCheck, 
  RefreshCw, 
  Truck, 
  MapPin, 
  ChevronRight, 
  Star, 
  Check, 
  AlertTriangle,
  Award,
  Sparkles,
  Plus
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import RatingStars from '../../components/common/RatingStars';
import ImageZoom from '../../components/common/ImageZoom';
import ProductCard from '../../components/common/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isAuthenticated, user } = useAuth();
  const { addToast } = useToast();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [bundleProducts, setBundleProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Delivery Pincode Checker
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState(null);
  const [checkingPincode, setCheckingPincode] = useState(false);

  // Write review form
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (data.success && data.product) {
          setProduct(data.product);
          setSimilarProducts(data.similarProducts || []);
          setBundleProducts(data.frequentlyBoughtTogether || []);
          setReviews(data.reviews || []);

          if (data.product.images?.length > 0) {
            setSelectedImage(data.product.images[0]);
          }
          if (data.product.sizes?.length > 0) {
            setSelectedSize(data.product.sizes[0]);
          }
          if (data.product.colors?.length > 0) {
            setSelectedColor(data.product.colors[0]);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handlePincodeCheck = async (e) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6) {
      addToast('Please enter a valid 6-digit Indian PIN code', 'warning');
      return;
    }

    setCheckingPincode(true);
    try {
      const res = await fetch('/api/payments/cod-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pincode })
      });
      const data = await res.json();
      setPincodeResult(data);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setCheckingPincode(false);
    }
  };

  const handleAddToCart = async () => {
    const success = await addToCart(product._id || product.id, quantity, selectedSize, selectedColor);
    return success;
  };

  const handleBuyNow = async () => {
    const success = await addToCart(product._id || product.id, quantity, selectedSize, selectedColor);
    if (success) {
      navigate('/checkout');
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast('Product link copied to clipboard! 📋', 'info');
    }
  };

  const handleAddBundle = async () => {
    await handleAddToCart();
    for (const b of bundleProducts) {
      await addToCart(b._id || b.id, 1, b.sizes?.[0] || '', b.colors?.[0] || '');
    }
    addToast('All bundle items added to Cart! 🛍️', 'success');
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      addToast('Please log in to submit a review', 'warning');
      return;
    }
    if (!commentInput.trim()) {
      addToast('Please write your review comment', 'warning');
      return;
    }

    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/products/${product._id || product.id}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({
          rating: ratingInput,
          comment: commentInput
        })
      });
      const data = await res.json();
      if (data.success) {
        setReviews(prev => [data.review, ...prev]);
        setCommentInput('');
        addToast('Review submitted successfully! Thank you.', 'success');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-semibold text-slate-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-2">Product Not Found</h2>
        <p className="text-sm text-slate-500 mb-6">The product you are looking for does not exist or has been removed.</p>
        <Link to="/products" className="bg-blue-600 text-white font-bold px-6 py-2.5 rounded-lg text-xs">
          Browse All Products
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product._id || product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <Link to={`/category/${product.category.toLowerCase()}`} className="hover:text-blue-600">{product.category}</Link>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span className="font-semibold text-slate-800 truncate max-w-md">{product.title}</span>
      </div>

      {/* Main Details Grid: Left Image Gallery, Right Product Specs & Purchase */}
      <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT: Image Gallery with Zoom */}
        <div className="lg:col-span-5 flex flex-col md:flex-row-reverse gap-4">
          {/* Main Zoomable Image */}
          <div className="flex-1">
            <ImageZoom src={selectedImage || product.images?.[0]} alt={product.title} />
          </div>

          {/* Thumbnails */}
          {product.images?.length > 1 && (
            <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto max-h-96 pr-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition flex-shrink-0 ${
                    selectedImage === img ? 'border-blue-600 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: Product Info & Actions */}
        <div className="lg:col-span-7 space-y-5">
          {/* Header Title & Brand */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                {product.brand}
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleShare}
                  className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 transition"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-2 rounded-full border border-slate-200 hover:bg-slate-50 transition ${
                    inWishlist ? 'text-rose-500 fill-rose-500' : 'text-slate-600'
                  }`}
                  title="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
                </button>
              </div>
            </div>

            <h1 className="text-xl md:text-2xl font-black text-slate-900 mt-2 leading-snug">
              {product.title}
            </h1>

            {/* Rating and SKU */}
            <div className="flex items-center space-x-3 mt-2 text-xs">
              <RatingStars rating={product.rating || 4.2} count={product.numReviews || 0} />
              <span className="text-slate-300">|</span>
              <span className="text-slate-500 font-mono">SKU: {product.sku}</span>
              <span className="text-slate-300">|</span>
              <span className="text-emerald-700 font-semibold flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Authentic</span>
              </span>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-black text-slate-900">
                ₹{product.price?.toLocaleString('en-IN')}
              </span>
              {product.mrp && product.mrp > product.price && (
                <>
                  <span className="text-base text-slate-400 line-through">
                    ₹{product.mrp?.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    {product.discount}% OFF
                  </span>
                </>
              )}
            </div>
            <p className="text-[11px] text-slate-500 mt-1 font-medium">Inclusive of all taxes. Free shipping on this order.</p>
          </div>

          {/* Size Selector */}
          {product.sizes?.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">Select Size</span>
                <span className="text-xs text-blue-600 hover:underline cursor-pointer">Size Guide</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                      selectedSize === sz
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-blue-400'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selector */}
          {product.colors?.length > 0 && (
            <div>
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">Available Colors</span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition flex items-center space-x-1.5 ${
                      selectedColor === c
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
                    <span>{c}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stock Status */}
          <div>
            {product.stock > 0 ? (
              <p className="text-xs font-bold text-emerald-700 flex items-center space-x-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>
                  In Stock ({product.stock <= 5 ? `Only ${product.stock} left - order soon!` : 'Ready for dispatch'})
                </span>
              </p>
            ) : (
              <p className="text-xs font-bold text-rose-600 flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>Currently Out of Stock</span>
              </p>
            )}
          </div>

          {/* Primary Purchase Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="py-3 px-6 rounded-xl text-sm font-bold bg-[#ff9f00] hover:bg-[#f39700] text-white shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ADD TO CART</span>
            </button>

            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="py-3 px-6 rounded-xl text-sm font-bold bg-[#fb641b] hover:bg-[#e85811] text-white shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <Zap className="w-4 h-4 fill-white" />
              <span>BUY NOW</span>
            </button>
          </div>

          {/* PIN Code Delivery Estimator */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>Delivery & COD Availability Check</span>
            </span>
            <form onSubmit={handlePincodeCheck} className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Enter 6-digit PIN code (e.g. 560038)"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                maxLength={6}
                className="p-2 border border-slate-300 rounded-lg text-xs font-medium w-64 focus:outline-none focus:ring-1 focus:ring-blue-600 bg-white"
              />
              <button
                type="submit"
                disabled={checkingPincode}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition"
              >
                {checkingPincode ? 'Checking...' : 'Check'}
              </button>
            </form>

            {pincodeResult && (
              <div className={`p-2.5 rounded-lg text-xs font-medium ${
                pincodeResult.available ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}>
                {pincodeResult.message}
                {pincodeResult.available && (
                  <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                    Estimated Delivery: <b>{pincodeResult.estimatedDays}</b> | Shipping: <b>Free</b>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Seller & Assurances Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center space-x-2.5">
              <RefreshCw className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-slate-900">7 Days Return</p>
                <p className="text-[10px] text-slate-500">Doorstep replacement</p>
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center space-x-2.5">
              <Award className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-slate-900">{product.warranty || '1 Year Warranty'}</p>
                <p className="text-[10px] text-slate-500">Brand guarantee</p>
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center space-x-2.5">
              <Truck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-slate-900">COD Available</p>
                <p className="text-[10px] text-slate-500">Cash or UPI on delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications & Description */}
      <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200 space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider mb-2 border-b pb-2">
            Product Description
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Technical Specs Table */}
        {product.specifications && (
          <div>
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider mb-3 border-b pb-2">
              Specifications & Material Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs">
              {Object.entries(product.specifications).map(([key, val]) => (
                <div key={key} className="flex py-2 border-b border-slate-100">
                  <span className="w-40 font-semibold text-slate-500 capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <span className="font-bold text-slate-800 flex-1">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Frequently Bought Together Bundle */}
      {bundleProducts.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200">
          <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider mb-4">
            Frequently Bought Together
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2 p-2 rounded-lg border border-slate-200 bg-slate-50">
              <img src={product.images?.[0]} alt={product.title} className="w-14 h-14 object-cover rounded" />
              <div className="max-w-[140px]">
                <p className="text-xs font-bold truncate">{product.title}</p>
                <p className="text-xs text-blue-600 font-extrabold">₹{product.price}</p>
              </div>
            </div>

            {bundleProducts.map((b) => (
              <React.Fragment key={b._id || b.id}>
                <Plus className="w-4 h-4 text-slate-400" />
                <div className="flex items-center space-x-2 p-2 rounded-lg border border-slate-200 bg-slate-50">
                  <img src={b.images?.[0]} alt={b.title} className="w-14 h-14 object-cover rounded" />
                  <div className="max-w-[140px]">
                    <p className="text-xs font-bold truncate">{b.title}</p>
                    <p className="text-xs text-blue-600 font-extrabold">₹{b.price}</p>
                  </div>
                </div>
              </React.Fragment>
            ))}

            <div className="ml-auto flex items-center space-x-4">
              <div className="text-right">
                <span className="text-xs text-slate-500 font-semibold block">Combo Price:</span>
                <span className="text-lg font-black text-slate-900">
                  ₹{(product.price + bundleProducts.reduce((sum, b) => sum + b.price, 0)).toLocaleString('en-IN')}
                </span>
              </div>
              <button
                onClick={handleAddBundle}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm transition active:scale-95"
              >
                Add 3 Items to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customer Reviews & Write Review Section */}
      <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Ratings & Customer Reviews</h2>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-2xl font-black text-slate-900">{product.rating || 4.2}</span>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(product.rating || 4.2) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-slate-500 font-medium">({reviews.length} verified ratings)</span>
            </div>
          </div>
        </div>

        {/* Submit Review Form */}
        <form onSubmit={handleSubmitReview} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Rate & Review this Product</h3>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-600 font-semibold">Your Rating:</span>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRatingInput(star)}
                  className="p-1 text-amber-400 hover:scale-125 transition"
                >
                  <Star className={`w-5 h-5 ${star <= ratingInput ? 'fill-amber-400' : 'text-slate-300'}`} />
                </button>
              ))}
            </div>
          </div>
          <textarea
            placeholder="Share your experience with quality, sizing, material and fit..."
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            rows={2}
            className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-600 bg-white"
          />
          <button
            type="submit"
            disabled={submittingReview}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition"
          >
            {submittingReview ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>

        {/* Reviews List */}
        <div className="divide-y divide-slate-100 space-y-4 pt-2">
          {reviews.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">No customer reviews yet. Be the first to review!</p>
          ) : (
            reviews.map((r, idx) => (
              <div key={idx} className="pt-3 space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center bg-emerald-700 text-white text-[11px] font-bold px-1.5 py-0.2 rounded">
                    <span>{r.rating}</span>
                    <Star className="w-3 h-3 fill-white ml-0.5" />
                  </div>
                  <span className="text-xs font-bold text-slate-900">{r.userName}</span>
                  <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">
                    Verified Purchase
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{r.comment}</p>
                <span className="text-[10px] text-slate-400">
                  Reviewed on {new Date(r.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Similar Products You Might Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {similarProducts.slice(0, 4).map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;

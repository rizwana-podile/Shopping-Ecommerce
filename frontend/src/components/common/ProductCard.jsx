import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check, ShieldCheck, Zap } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import RatingStars from './RatingStars';

const ProductCard = ({ product }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const productId = product._id || product.id;
  const inWishlist = isInWishlist(productId);

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    const success = await addToCart(productId, 1, product.sizes?.[0] || '', product.colors?.[0] || '');
    setIsAdding(false);
    if (success) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1800);
    }
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group relative bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between">
      {/* Stacked Top-Left Promotional Badges (prevents overlap when both apply) */}
      {(product.discount > 0 || product.isDealOfTheDay) && (
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col items-start gap-1">
          {product.isDealOfTheDay && (
            <div className="bg-amber-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded shadow-sm flex items-center space-x-1">
              <Zap className="w-3 h-3 fill-white" aria-hidden="true" />
              <span>DEAL</span>
            </div>
          )}
          {product.discount > 0 && (
            <div className="bg-emerald-600 text-white text-[11px] font-bold px-2 py-0.5 rounded shadow-sm">
              {product.discount}% OFF
            </div>
          )}
        </div>
      )}

      {/* Wishlist Button */}
      <button
        type="button"
        onClick={handleWishlistClick}
        aria-pressed={inWishlist}
        aria-label={inWishlist ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
        className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center text-slate-400 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-rose-400"
      >
        <Heart
          aria-hidden="true"
          className={`w-4 h-4 transition-colors ${
            inWishlist ? 'fill-rose-500 text-rose-500' : 'text-slate-400 hover:text-rose-500'
          }`}
        />
      </button>

      {/* Product Image Link */}
      <Link to={`/products/${productId}`} className="block overflow-hidden bg-slate-50 relative pt-[100%]">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'}
          alt={product.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Content */}
      <div className="p-3.5 flex flex-col flex-grow justify-between">
        <div>
          {/* Brand */}
          <div className="flex items-center justify-between text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">
            <span>{product.brand}</span>
            <span className="text-[10px] text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded font-medium">
              {product.category?.split(" ")[0]}
            </span>
          </div>

          {/* Title */}
          <Link
            to={`/products/${productId}`}
            className="block text-sm font-medium text-slate-800 hover:text-blue-600 transition line-clamp-2 leading-snug mb-2"
            title={product.title}
          >
            {product.title}
          </Link>

          {/* Rating */}
          <div className="mb-2">
            <RatingStars rating={product.rating || 4.2} count={product.numReviews || 24} />
          </div>
        </div>

        <div>
          {/* Price Row */}
          <div className="flex items-baseline space-x-2 mb-2.5">
            <span className="text-base font-bold text-slate-900">
              ₹{product.price?.toLocaleString('en-IN')}
            </span>
            {product.mrp && product.mrp > product.price && (
              <span className="text-xs text-slate-400 line-through">
                ₹{product.mrp?.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Delivery & Assurance tag */}
          <div className="flex items-center space-x-1.5 text-[11px] text-emerald-700 font-medium mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>SphereAssured | Free Delivery</span>
          </div>

          {/* Action Button */}
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={product.stock <= 0 || isAdding}
            aria-label={product.stock <= 0 ? `${product.title} is out of stock` : `Add ${product.title} to cart`}
            className={`w-full py-2 px-3 rounded-md text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all duration-200 ${
              product.stock <= 0
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : justAdded
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white shadow-sm'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added to Cart</span>
              </>
            ) : isAdding ? (
              <span>Adding...</span>
            ) : product.stock <= 0 ? (
              <span>Out of Stock</span>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

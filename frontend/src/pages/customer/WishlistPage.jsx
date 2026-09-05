import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import RatingStars from '../../components/common/RatingStars';

const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleMoveToCart = async (item) => {
    const prodId = item.productId || item._id || item.id;
    await addToCart(prodId, 1);
    removeFromWishlist(prodId);
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-card border border-slate-200">
          <Heart className="w-12 h-12 text-rose-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">PLEASE LOG IN</h2>
          <p className="text-xs text-slate-500 mb-6">Login to view and manage your saved wishlist items</p>
          <Link
            to="/login"
            className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition"
          >
            Login
          </Link>
        </div>
      </div>
    );
  }

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-card border border-slate-200">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mx-auto mb-4">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-1">Your Wishlist is empty</h2>
          <p className="text-xs text-slate-500 mb-6">Save items you like and track price drops</p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow transition"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            My Wishlist ({wishlist.length})
          </h1>
          <p className="text-xs text-slate-500">Items saved for later. Move to cart anytime.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishlist.map((item) => {
          const prodId = item.productId || item._id || item.id;
          return (
            <div
              key={prodId}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-card-hover transition flex flex-col justify-between"
            >
              <div className="relative pt-[100%] bg-slate-50">
                <Link to={`/products/${prodId}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </Link>
                <button
                  onClick={() => removeFromWishlist(prodId)}
                  className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 shadow text-slate-400 hover:text-rose-600 transition"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 flex flex-col flex-grow justify-between">
                <div>
                  <Link
                    to={`/products/${prodId}`}
                    className="text-xs font-bold text-slate-900 hover:text-blue-600 line-clamp-2 mb-1"
                  >
                    {item.title}
                  </Link>
                  <div className="mb-2">
                    <RatingStars rating={item.rating || 4.2} />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline space-x-2 mb-3">
                    <span className="text-base font-black text-slate-900">
                      ₹{item.price?.toLocaleString('en-IN')}
                    </span>
                    {item.mrp && item.mrp > item.price && (
                      <>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{item.mrp?.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600">
                          {item.discount}% off
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    onClick={() => handleMoveToCart(item)}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm transition flex items-center justify-center space-x-1.5 active:scale-95"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WishlistPage;

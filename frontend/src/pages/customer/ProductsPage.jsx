import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Filter, 
  SlidersHorizontal, 
  X, 
  ChevronDown, 
  ChevronRight, 
  Star, 
  RotateCcw, 
  Check, 
  Search,
  AlertCircle
} from 'lucide-react';
import ProductCard from '../../components/common/ProductCard';

const SIZES_LIST = ["XS", "S", "M", "L", "XL", "XXL", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];
const DISCOUNT_LIST = [
  { label: '50% or more', val: '50' },
  { label: '40% or more', val: '40' },
  { label: '30% or more', val: '30' },
  { label: '20% or more', val: '20' },
  { label: '10% or more', val: '10' }
];
const RATING_LIST = [
  { label: '4★ & above', val: '4' },
  { label: '3★ & above', val: '3' }
];

const ProductsPage = ({ fixedCategory = null, pageTitle = null }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [facets, setFacets] = useState({ brands: [], subcategories: [], minPrice: 0, maxPrice: 15000 });
  const [loading, setLoading] = useState(true);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filters State
  const keyword = searchParams.get('keyword') || '';
  const category = fixedCategory || searchParams.get('category') || '';
  const subcategory = searchParams.get('subcategory') || '';
  const selectedBrands = searchParams.get('brand') ? searchParams.get('brand').split(',') : [];
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const rating = searchParams.get('rating') || '';
  const discount = searchParams.get('discount') || '';
  const selectedSize = searchParams.get('size') || '';
  const inStock = searchParams.get('inStock') === 'true';
  const sort = searchParams.get('sort') || 'popularity';
  const page = parseInt(searchParams.get('page') || '1', 10);

  // Search in brands filter input
  const [brandSearch, setBrandSearch] = useState('');

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams(searchParams);
        if (fixedCategory) queryParams.set('category', fixedCategory);
        queryParams.set('page', page);
        queryParams.set('limit', 16);

        const res = await fetch(`/api/products?${queryParams.toString()}`);
        const data = await res.json();
        if (data.success) {
          setProducts(data.products || []);
          setTotal(data.total || 0);
          setTotalPages(data.totalPages || 1);
          if (data.facets) {
            setFacets(data.facets);
          }
        }
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams, fixedCategory, page]);

  // Update query params helper
  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === '' || value === null || value === undefined) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    newParams.set('page', '1'); // reset page to 1
    setSearchParams(newParams);
  };

  const handleBrandToggle = (brandName) => {
    let updated;
    if (selectedBrands.includes(brandName)) {
      updated = selectedBrands.filter(b => b !== brandName);
    } else {
      updated = [...selectedBrands, brandName];
    }
    updateFilter('brand', updated.length > 0 ? updated.join(',') : '');
  };

  const clearAllFilters = () => {
    const newParams = new URLSearchParams();
    if (fixedCategory) newParams.set('category', fixedCategory);
    setSearchParams(newParams);
  };

  // Check if any filter is active
  const hasActiveFilters = Boolean(
    keyword || (subcategory && !fixedCategory) || selectedBrands.length > 0 ||
    minPrice || maxPrice || rating || discount || selectedSize || inStock
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumbs & Header */}
      <div className="mb-4">
        <div className="flex items-center space-x-1.5 text-xs text-slate-500 mb-2">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {pageTitle || category || (keyword ? `Search: "${keyword}"` : 'All Products')}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              {pageTitle || category || (keyword ? `Search results for "${keyword}"` : 'ShopSphere Catalog')}
            </h1>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Showing {products.length > 0 ? (page - 1) * 16 + 1 : 0} - {Math.min(page * 16, total)} of {total} products
            </p>
          </div>

          {/* Sort Dropdown & Mobile Filter Button */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="md:hidden flex items-center space-x-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold shadow-sm text-slate-700"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <div className="flex items-center space-x-2 text-xs">
              <span className="font-bold text-slate-600 hidden sm:inline">Sort By:</span>
              <select
                value={sort}
                onChange={(e) => updateFilter('sort', e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 font-semibold text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              >
                <option value="popularity">Popularity</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="newest">Newest Arrivals</option>
                <option value="discount">Discount</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-5 p-2.5 bg-blue-50/50 rounded-lg border border-blue-100">
          <span className="text-xs font-bold text-blue-900">Active Filters:</span>
          {keyword && (
            <span className="inline-flex items-center space-x-1 bg-white border border-blue-200 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-medium shadow-sm">
              <span>Keyword: {keyword}</span>
              <button onClick={() => updateFilter('keyword', '')}><X className="w-3 h-3" /></button>
            </span>
          )}
          {subcategory && (
            <span className="inline-flex items-center space-x-1 bg-white border border-blue-200 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-medium shadow-sm">
              <span>Subcategory: {subcategory}</span>
              <button onClick={() => updateFilter('subcategory', '')}><X className="w-3 h-3" /></button>
            </span>
          )}
          {selectedBrands.map(b => (
            <span key={b} className="inline-flex items-center space-x-1 bg-white border border-blue-200 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-medium shadow-sm">
              <span>{b}</span>
              <button onClick={() => handleBrandToggle(b)}><X className="w-3 h-3" /></button>
            </span>
          ))}
          {rating && (
            <span className="inline-flex items-center space-x-1 bg-white border border-blue-200 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-medium shadow-sm">
              <span>{rating}★ & above</span>
              <button onClick={() => updateFilter('rating', '')}><X className="w-3 h-3" /></button>
            </span>
          )}
          {discount && (
            <span className="inline-flex items-center space-x-1 bg-white border border-blue-200 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-medium shadow-sm">
              <span>{discount}%+ OFF</span>
              <button onClick={() => updateFilter('discount', '')}><X className="w-3 h-3" /></button>
            </span>
          )}
          {selectedSize && (
            <span className="inline-flex items-center space-x-1 bg-white border border-blue-200 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-medium shadow-sm">
              <span>Size: {selectedSize}</span>
              <button onClick={() => updateFilter('size', '')}><X className="w-3 h-3" /></button>
            </span>
          )}
          {inStock && (
            <span className="inline-flex items-center space-x-1 bg-white border border-blue-200 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-medium shadow-sm">
              <span>In Stock Only</span>
              <button onClick={() => updateFilter('inStock', '')}><X className="w-3 h-3" /></button>
            </span>
          )}
          <button
            onClick={clearAllFilters}
            className="text-xs font-bold text-rose-600 hover:text-rose-800 ml-auto flex items-center space-x-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear All</span>
          </button>
        </div>
      )}

      {/* Main Layout: Sidebar Filters + Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* DESKTOP FILTER SIDEBAR */}
        <aside className="hidden md:block col-span-1 bg-white rounded-xl p-4 shadow-sm border border-slate-200 divide-y divide-slate-100 space-y-4">
          <div className="flex items-center justify-between pb-2">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <Filter className="w-4 h-4 text-blue-600" />
              <span>Filters</span>
            </h2>
            {hasActiveFilters && (
              <button onClick={clearAllFilters} className="text-xs font-bold text-blue-600 hover:underline">
                Reset
              </button>
            )}
          </div>

          {/* Subcategories (if available) */}
          {facets.subcategories && facets.subcategories.length > 0 && (
            <div className="pt-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Subcategories</h3>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {facets.subcategories.map((sub) => (
                  <label key={sub} className="flex items-center space-x-2 text-xs text-slate-700 hover:text-blue-600 cursor-pointer">
                    <input
                      type="radio"
                      name="subcat"
                      checked={subcategory.toLowerCase() === sub.toLowerCase()}
                      onChange={() => updateFilter('subcategory', subcategory.toLowerCase() === sub.toLowerCase() ? '' : sub)}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span>{sub}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Price Range */}
          <div className="pt-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Price (₹)</h3>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => updateFilter('minPrice', e.target.value)}
                className="w-1/2 p-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
              />
              <span className="text-slate-400 font-bold">-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => updateFilter('maxPrice', e.target.value)}
                className="w-1/2 p-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
              />
            </div>
          </div>

          {/* Brand Filter */}
          {facets.brands && facets.brands.length > 0 && (
            <div className="pt-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Brand</h3>
              <div className="relative mb-2">
                <input
                  type="text"
                  placeholder="Search brand..."
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                  className="w-full text-xs p-1.5 pl-6 border border-slate-200 rounded focus:outline-none focus:border-blue-500"
                />
                <Search className="w-3 h-3 text-slate-400 absolute left-2 top-2" />
              </div>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {facets.brands
                  .filter(b => b.toLowerCase().includes(brandSearch.toLowerCase()))
                  .map((b) => (
                    <label key={b} className="flex items-center space-x-2 text-xs text-slate-700 hover:text-blue-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(b)}
                        onChange={() => handleBrandToggle(b)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span className="truncate">{b}</span>
                    </label>
                  ))}
              </div>
            </div>
          )}

          {/* Customer Rating */}
          <div className="pt-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Customer Rating</h3>
            <div className="space-y-1.5">
              {RATING_LIST.map((r) => (
                <label key={r.val} className="flex items-center space-x-2 text-xs text-slate-700 hover:text-blue-600 cursor-pointer">
                  <input
                    type="radio"
                    name="rating_filter"
                    checked={rating === r.val}
                    onChange={() => updateFilter('rating', rating === r.val ? '' : r.val)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <div className="flex items-center space-x-1">
                    <span>{r.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Discount Range */}
          <div className="pt-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Discount</h3>
            <div className="space-y-1.5">
              {DISCOUNT_LIST.map((d) => (
                <label key={d.val} className="flex items-center space-x-2 text-xs text-slate-700 hover:text-blue-600 cursor-pointer">
                  <input
                    type="radio"
                    name="discount_filter"
                    checked={discount === d.val}
                    onChange={() => updateFilter('discount', discount === d.val ? '' : d.val)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>{d.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="pt-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Size</h3>
            <div className="flex flex-wrap gap-1.5">
              {SIZES_LIST.map((s) => (
                <button
                  key={s}
                  onClick={() => updateFilter('size', selectedSize === s ? '' : s)}
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded border transition ${
                    selectedSize === s
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Stock Availability */}
          <div className="pt-3">
            <label className="flex items-center space-x-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => updateFilter('inStock', e.target.checked ? 'true' : '')}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span>In Stock Only</span>
            </label>
          </div>
        </aside>

        {/* PRODUCTS GRID / EMPTY STATE */}
        <main className="col-span-1 md:col-span-3">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-3 border border-slate-200 animate-pulse space-y-3">
                  <div className="bg-slate-200 rounded pt-[100%]" />
                  <div className="h-3 bg-slate-200 rounded w-1/3" />
                  <div className="h-4 bg-slate-200 rounded w-full" />
                  <div className="h-4 bg-slate-200 rounded w-1/2" />
                  <div className="h-8 bg-slate-200 rounded w-full mt-2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm max-w-lg mx-auto my-8">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">No products found</h3>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                We couldn't find any items matching your selected criteria. Try resetting some filters or searching with different terms.
              </p>
              <button
                onClick={clearAllFilters}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-2.5 rounded-lg shadow-sm transition"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map((product) => (
                  <ProductCard key={product._id || product.id} product={product} />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center space-x-2 mt-10">
                  <button
                    disabled={page <= 1}
                    onClick={() => updateFilter('page', page - 1)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                      page <= 1 ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    Previous
                  </button>

                  {[...Array(totalPages)].map((_, i) => {
                    const pageNum = i + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => updateFilter('page', pageNum)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold transition ${
                          page === pageNum
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    disabled={page >= totalPages}
                    onClick={() => updateFilter('page', page + 1)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                      page >= totalPages ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* MOBILE FILTER MODAL DRAWER */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 md:hidden flex justify-end">
          <div className="w-4/5 max-w-xs bg-white h-full p-4 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-sm">Filter Products</h3>
              <button onClick={() => setIsMobileFilterOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* In stock filter */}
            <div>
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={inStock}
                  onChange={(e) => updateFilter('inStock', e.target.checked ? 'true' : '')}
                />
                <span>In Stock Only</span>
              </label>
            </div>

            {/* Subcategories */}
            {facets.subcategories?.length > 0 && (
              <div>
                <h4 className="text-xs font-bold mb-2">Subcategories</h4>
                <div className="space-y-1">
                  {facets.subcategories.map(s => (
                    <button
                      key={s}
                      onClick={() => updateFilter('subcategory', s)}
                      className="block text-xs py-1 text-slate-700"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg text-xs"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;

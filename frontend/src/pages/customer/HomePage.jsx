import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Flame, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Tag, 
  Zap, 
  ShieldCheck, 
  Percent, 
  Truck, 
  Gem,
  Shirt,
  ShoppingBag
} from 'lucide-react';
import ProductCard from '../../components/common/ProductCard';

const HERO_SLIDES = [
  {
    id: 1,
    badge: "THE GREAT SHOPPING FIESTA",
    title: "India's Biggest Festive Fashion Sale",
    subtitle: "Up to 70% OFF on Sarees, Kurtis, Sherwanis & Designer Jewellery",
    ctaText: "Shop Women's Ethnic",
    ctaLink: "/category/women",
    bgColor: "from-indigo-900 via-blue-900 to-slate-900",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
    tag: "FLAT 50-70% OFF"
  },
  {
    id: 2,
    badge: "PREMIUM CRAFTSMANSHIP",
    title: "Handcrafted Heritage Jewellery & Chandbalis",
    subtitle: "22K Gold Plated Chokers, Kundan Sets & 925 Hallmarked Silver Jhumkas",
    ctaText: "Explore Jewellery",
    ctaLink: "/category/jewellery",
    bgColor: "from-amber-950 via-yellow-900 to-slate-900",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
    tag: "STARTING ₹499"
  },
  {
    id: 3,
    badge: "TECH & AUDIO FESTIVAL",
    title: "Next-Gen ANC Earbuds & Smartwatches",
    subtitle: "boAt, Titan, Noise, Fossil & Xiaomi with Instant Bank Discounts",
    ctaText: "Shop Electronics",
    ctaLink: "/category/electronics",
    bgColor: "from-slate-950 via-slate-900 to-blue-950",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=80",
    tag: "UP TO 65% OFF"
  }
];

const CATEGORY_TILES = [
  { name: "Women's Fashion", link: "/category/women", count: "20+ styles", img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=400&q=80" },
  { name: "Men's Fashion", link: "/category/men", count: "18+ styles", img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80" },
  { name: "Kids & Toys", link: "/category/kids", count: "15+ styles", img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=400&q=80" },
  { name: "Jewellery", link: "/category/jewellery", count: "18+ designs", img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=400&q=80" },
  { name: "Designer Earrings", link: "/category/earrings", count: "15+ styles", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400&q=80" },
  { name: "Footwear & Shoes", link: "/category/shoes", count: "12+ pairs", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80" },
  { name: "Bags & Luggage", link: "/category/bags", count: "10+ collections", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80" },
  { name: "Luxury Watches", link: "/category/watches", count: "10+ models", img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=400&q=80" },
  { name: "Beauty & Grooming", link: "/category/beauty", count: "10+ items", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80" },
  { name: "Electronics", link: "/category/electronics", count: "10+ gadgets", img: "https://images.unsplash.com/photo-1609592424368-809e5ee9352e?auto=format&fit=crop&w=400&q=80" },
  { name: "Home & Living", link: "/category/home", count: "10+ items", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80" },
];

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [collections, setCollections] = useState({
    flashDeals: [],
    trending: [],
    newArrivals: [],
    bestSellers: [],
    womenCollection: [],
    menCollection: [],
    jewelleryCollection: []
  });
  const [loading, setLoading] = useState(true);

  // Countdown timer for Flash Sale
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 42, seconds: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Slide Auto-play
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, []);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const res = await fetch('/api/products/featured/home');
        const data = await res.json();
        if (data.success && data.collections) {
          setCollections(data.collections);
        }
      } catch (err) {
        console.error('Error fetching home collections:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCollections();
  }, []);

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HERO CAROUSEL BANNER */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {HERO_SLIDES.map((slide) => (
            <div
              key={slide.id}
              className={`w-full flex-shrink-0 bg-gradient-to-r ${slide.bgColor} min-h-[380px] md:min-h-[440px] flex items-center relative overflow-hidden`}
            >
              <div className="max-w-7xl mx-auto px-4 w-full py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center z-10">
                <div className="space-y-4 text-left">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-amber-300 text-xs font-black tracking-wider uppercase">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{slide.badge}</span>
                  </div>
                  <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight text-white drop-shadow-sm">
                    {slide.title}
                  </h1>
                  <p className="text-sm md:text-base text-slate-200 font-medium max-w-lg leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <div className="flex items-center space-x-4 pt-2">
                    <Link
                      to={slide.ctaLink}
                      className="bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 text-sm active:scale-95"
                    >
                      <span>{slide.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <span className="px-3 py-1.5 rounded-md bg-white/10 border border-white/20 text-xs font-bold tracking-wider text-amber-200">
                      {slide.tag}
                    </span>
                  </div>
                </div>

                <div className="hidden md:flex justify-end">
                  <div className="relative w-80 h-80 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-xs uppercase font-bold tracking-wider text-amber-300">ShopSphere Signature</p>
                      <p className="text-sm font-semibold truncate">Authentic Guaranteed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Slide Indicators & Arrows */}
        <button
          onClick={() => setCurrentSlide(prev => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition backdrop-blur-sm z-20"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition backdrop-blur-sm z-20"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-8 bg-amber-400' : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. PROMOTIONAL COUPON STRIP */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 rounded-xl p-4 text-white shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-black text-amber-300">
              <Percent className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-black uppercase tracking-wider bg-amber-400 text-slate-900 px-2 py-0.5 rounded">
                  NEW CUSTOMER OFFER
                </span>
                <span className="font-extrabold text-sm">FLAT 10% OFF</span>
              </div>
              <p className="text-xs text-blue-100">Use promo code <span className="font-mono font-bold text-amber-300 bg-white/10 px-1 rounded">WELCOME10</span> at checkout</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-xs text-blue-200 hidden sm:inline">Also use <b>FASHION15</b> for 15% OFF on apparel</span>
            <Link
              to="/products"
              className="bg-white text-blue-700 hover:bg-amber-300 hover:text-slate-900 px-4 py-2 rounded-lg text-xs font-bold transition shadow"
            >
              Explore Deals
            </Link>
          </div>
        </div>
      </section>

      {/* 3. CATEGORY SHOWCASE TILES */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl p-6 shadow-card border border-slate-200">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Explore Categories</h2>
              <p className="text-xs text-slate-500 font-medium">Browse verified merchandise across 11 premier collections</p>
            </div>
            <Link to="/products" className="text-xs font-bold text-blue-600 hover:underline flex items-center space-x-1">
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {CATEGORY_TILES.map((tile) => (
              <Link
                key={tile.name}
                to={tile.link}
                className="group flex flex-col items-center text-center p-3 rounded-xl border border-slate-100 hover:border-blue-300 hover:shadow-md transition-all duration-200 bg-slate-50/50 hover:bg-blue-50/20"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mb-2.5 bg-white border border-slate-200 shadow-inner group-hover:scale-105 transition-transform duration-300">
                  <img src={tile.img} alt={tile.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition">
                  {tile.name}
                </h3>
                <span className="text-[11px] text-slate-400 font-medium">{tile.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DEAL OF THE DAY / FLASH SALE WITH COUNTDOWN */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-card border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-rose-600 via-orange-600 to-amber-600 p-4 text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-white/20 animate-bounce">
                <Flame className="w-5 h-5 text-amber-300 fill-amber-300" />
              </div>
              <div>
                <h2 className="text-lg font-black tracking-tight uppercase flex items-center space-x-2">
                  <span>Flash Sale & Today's Deals</span>
                  <span className="bg-amber-400 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                    Ends Soon
                  </span>
                </h2>
                <p className="text-xs text-orange-100 font-medium">Extra discounts on trending apparel, accessories & electronics</p>
              </div>
            </div>

            {/* Countdown Clock */}
            <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-white/20">
              <Clock className="w-4 h-4 text-amber-300" />
              <span className="text-xs font-bold uppercase tracking-wider text-amber-200 mr-1">Time Left:</span>
              <div className="flex items-center space-x-1 font-mono font-bold text-sm">
                <span className="bg-black/50 px-2 py-0.5 rounded text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span>:</span>
                <span className="bg-black/50 px-2 py-0.5 rounded text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span>:</span>
                <span className="bg-black/50 px-2 py-0.5 rounded text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {collections.flashDeals.slice(0, 4).map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. WOMEN'S COLLECTION SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl p-5 shadow-card border border-slate-200">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <span>Women's Fashion & Ethnic Wear</span>
                <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                  Kurtis, Sarees & Dresses
                </span>
              </h2>
              <p className="text-xs text-slate-500">Pure Chanderi silks, Anarkalis, party maxis and casual tops</p>
            </div>
            <Link to="/category/women" className="text-xs font-bold text-blue-600 hover:underline flex items-center space-x-1">
              <span>View All Women's</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {collections.womenCollection.slice(0, 4).map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. JEWELLERY & DESIGNER EARRINGS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5 shadow-card border border-amber-200/80">
          <div className="flex items-center justify-between mb-4 border-b border-amber-200 pb-3">
            <div>
              <div className="flex items-center space-x-2">
                <Gem className="w-5 h-5 text-amber-600" />
                <h2 className="text-lg font-bold text-amber-950">
                  Royal Jewellery & Earrings Collection
                </h2>
              </div>
              <p className="text-xs text-amber-800">Chandbalis, 925 Hallmarked Silver Jhumkas, Polki Chokers & Diamond Studs</p>
            </div>
            <Link to="/category/jewellery" className="text-xs font-bold text-amber-800 hover:text-amber-950 hover:underline flex items-center space-x-1">
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {collections.jewelleryCollection.slice(0, 4).map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. MEN'S COLLECTION SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl p-5 shadow-card border border-slate-200">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <span>Men's Formal, Casual & Ethnic Styles</span>
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  Shirts, Denims & Kurtas
                </span>
              </h2>
              <p className="text-xs text-slate-500">Giza cotton shirts, rugged denim, Manyavar kurtas and leather accessories</p>
            </div>
            <Link to="/category/men" className="text-xs font-bold text-blue-600 hover:underline flex items-center space-x-1">
              <span>View All Men's</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {collections.menCollection.slice(0, 4).map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. TRENDING & BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl p-5 shadow-card border border-slate-200">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Trending Now & Top Rated</span>
              </h2>
              <p className="text-xs text-slate-500">Highest rated products loved by thousands of shoppers across India</p>
            </div>
            <Link to="/products?sort=rating" className="text-xs font-bold text-blue-600 hover:underline flex items-center space-x-1">
              <span>View More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {collections.trending.slice(0, 4).map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

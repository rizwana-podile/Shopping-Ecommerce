import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  Shirt, 
  Glasses, 
  Baby, 
  Gem, 
  Footprints, 
  Briefcase, 
  Watch, 
  HeartHandshake, 
  Tv, 
  Home, 
  Flame 
} from 'lucide-react';

const categories = [
  { name: "Top Deals", path: "/products?deals=true", icon: Flame, badge: 'HOT' },
  { name: "Women's Fashion", path: "/category/women", icon: Sparkles },
  { name: "Men's Fashion", path: "/category/men", icon: Shirt },
  { name: "Kids & Toys", path: "/category/kids", icon: Baby },
  { name: "Jewellery", path: "/category/jewellery", icon: Gem },
  { name: "Earrings", path: "/category/earrings", icon: Gem, badge: 'NEW' },
  { name: "Shoes & Footwear", path: "/category/shoes", icon: Footprints },
  { name: "Bags & Luggage", path: "/category/bags", icon: Briefcase },
  { name: "Luxury Watches", path: "/category/watches", icon: Watch },
  { name: "Beauty & Grooming", path: "/category/beauty", icon: HeartHandshake },
  { name: "Electronics", path: "/category/electronics", icon: Tv },
  { name: "Home & Living", path: "/category/home", icon: Home },
];

const CategoryStrip = () => {
  const location = useLocation();

  return (
    <div className="bg-white border-b border-slate-200 shadow-sm sticky top-[72px] z-30 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center space-x-1 sm:space-x-4 py-2 min-w-max">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = location.pathname === cat.path || (cat.path.includes('?') && location.search.includes('deals=true'));
            return (
              <Link
                key={cat.name}
                to={cat.path}
                className={`relative flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-blue-600'}`} />
                <span>{cat.name}</span>
                {cat.badge && (
                  <span className={`text-[9px] font-black px-1 rounded ${
                    isActive ? 'bg-amber-400 text-slate-900' : 'bg-rose-500 text-white'
                  }`}>
                    {cat.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryStrip;

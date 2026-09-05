import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, RefreshCw, Truck, Headphones, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#172337] text-slate-300 text-xs mt-16">
      {/* Service Guarantees Strip */}
      <div className="border-b border-slate-700/60 bg-[#121c2c]">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">100% Genuine</h4>
              <p className="text-slate-400 text-[11px]">Direct brand verified warranty</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-emerald-600/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">7 Days Return</h4>
              <p className="text-slate-400 text-[11px]">Easy doorstep return & replacement</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-amber-600/20 text-amber-400 flex items-center justify-center flex-shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Free Delivery</h4>
              <p className="text-slate-400 text-[11px]">On eligible orders above ₹999</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center flex-shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">24x7 Help Desk</h4>
              <p className="text-slate-400 text-[11px]">Dedicated live support assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div>
          <h3 className="text-slate-400 uppercase font-bold tracking-wider text-[11px] mb-3">About</h3>
          <ul className="space-y-2 text-slate-300">
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link to="/careers" className="hover:text-white transition">Careers</Link></li>
            <li><Link to="/press" className="hover:text-white transition">ShopSphere Stories</Link></li>
            <li><Link to="/corporate" className="hover:text-white transition">Corporate Information</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-slate-400 uppercase font-bold tracking-wider text-[11px] mb-3">Help</h3>
          <ul className="space-y-2 text-slate-300">
            <li><Link to="/payments" className="hover:text-white transition">Payments</Link></li>
            <li><Link to="/shipping" className="hover:text-white transition">Shipping</Link></li>
            <li><Link to="/cancellation-returns" className="hover:text-white transition">Cancellation & Returns</Link></li>
            <li><Link to="/support" className="hover:text-white transition">FAQ & Help Center</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-slate-400 uppercase font-bold tracking-wider text-[11px] mb-3">Consumer Policy</h3>
          <ul className="space-y-2 text-slate-300">
            <li><Link to="/terms" className="hover:text-white transition">Terms of Use</Link></li>
            <li><Link to="/security" className="hover:text-white transition">Security</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link to="/sitemap" className="hover:text-white transition">Sitemap</Link></li>
            <li><Link to="/grievance" className="hover:text-white transition">Grievance Redressal</Link></li>
          </ul>
        </div>

        <div className="col-span-2 border-t md:border-t-0 md:border-l border-slate-700/80 pt-6 md:pt-0 md:pl-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-slate-400 uppercase font-bold tracking-wider text-[11px] mb-2">Mail Us:</h3>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                ShopSphere Internet Private Limited,<br />
                Buildings Alyssa, Begonia & Clove Embassy Tech Village,<br />
                Outer Ring Road, Devarabeesanahalli Village,<br />
                Bengaluru, 560103, Karnataka, India
              </p>
            </div>
            <div>
              <h3 className="text-slate-400 uppercase font-bold tracking-wider text-[11px] mb-2">Registered Office:</h3>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                ShopSphere Internet Private Limited,<br />
                CIN : U51109KA2012PTC066107<br />
                Telephone: <span className="text-blue-400">1800 202 9898 / 080-45614700</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Payment Options Strip */}
      <div className="border-t border-slate-800 bg-[#0d1624] py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-white">ShopSphere</span>
            <span>© 2026 ShopSphere.com. All rights reserved. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Indian Marketplaces.</span>
          </div>

          {/* Payment Methods Graphic representation */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mr-1">Secured By:</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-white font-bold text-[10px]">UPI</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-blue-400 font-bold text-[10px]">RuPay</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-400 font-bold text-[10px]">VISA</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-rose-400 font-bold text-[10px]">Mastercard</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-emerald-400 font-bold text-[10px]">COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

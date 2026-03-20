import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiInstagram, FiHeart } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8 mt-12 transition-colors">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="md:col-span-1">
            <Link to="/" className="text-2xl font-extrabold tracking-tighter text-gray-900 dark:text-white flex items-center gap-1 mb-4">
              Amz<span className="text-yellow-500">Clone</span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
              The modern, minimal, and premium shopping destination for your everyday needs. Discover the best products today.
            </p>
            <div className="flex gap-4 text-gray-400 dark:text-gray-500">
              <a href="#" className="hover:text-yellow-500 transition-colors"><FiTwitter size={20} /></a>
              <a href="#" className="hover:text-yellow-500 transition-colors"><FiInstagram size={20} /></a>
              <a href="#" className="hover:text-yellow-500 transition-colors"><FiGithub size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link to="/products" className="hover:text-yellow-500 transition-colors">All Products</Link></li>
              <li><Link to="/products?category=Electronics" className="hover:text-yellow-500 transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=Fashion" className="hover:text-yellow-500 transition-colors">Fashion</Link></li>
              <li><Link to="/products?category=Home" className="hover:text-yellow-500 transition-colors">Home & Living</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} AmzClone. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">Built with <FiHeart className="text-red-500" /> React & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

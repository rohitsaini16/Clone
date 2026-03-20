import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useWishlist } from '../context/WishlistContext';
import { FiSearch, FiShoppingCart, FiHeart, FiUser, FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const { items } = useCart();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  
  const [search, setSearch] = useState('');
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        
        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden text-gray-700 dark:text-gray-200"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
          <Link to="/" className="text-2xl font-extrabold tracking-tighter text-gray-900 dark:text-white flex items-center gap-1">
            Amz<span className="text-yellow-500">Clone</span>
          </Link>
        </div>

        {/* Desktop Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl relative group">
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for products, categories..." 
            className="w-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-full pl-5 pr-12 py-2.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-yellow-500 dark:text-gray-400 dark:hover:text-yellow-400 transition-colors">
            <FiSearch size={20} />
          </button>
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="text-gray-600 dark:text-gray-300 hover:text-yellow-500 transition-colors">
            {isDark ? <FiSun size={22} /> : <FiMoon size={22} />}
          </button>

          {/* Wishlist */}
          <Link to="/profile?tab=wishlist" className="relative text-gray-600 dark:text-gray-300 hover:text-red-500 transition-colors hidden sm:block">
            <FiHeart size={22} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative text-gray-600 dark:text-gray-300 hover:text-yellow-500 transition-colors">
            <FiShoppingCart size={22} />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 flex items-center justify-center bg-yellow-500 text-gray-900 text-[11px] font-bold rounded-full w-5 h-5 border-2 border-white dark:border-gray-900">
                {items.reduce((acc, item) => acc + (item.quantity || 1), 0)}
              </span>
            )}
          </Link>

          {/* User Auth */}
          {user ? (
            <div className="relative group hidden sm:block">
              <Link to="/profile" className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-yellow-500">
                <FiUser size={22} />
                <span className="text-sm font-medium truncate max-w-[100px]">{user.displayName || user.email?.split('@')[0]}</span>
              </Link>
            </div>
          ) : (
            <Link to="/login" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-yellow-500">
              Sign In
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu & Search Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4 space-y-4 shadow-lg absolute w-full left-0">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..." 
              className="w-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg pl-4 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">
              <FiSearch size={20} />
            </button>
          </form>
          <div className="flex flex-col gap-3">
            <Link to="/products" className="text-gray-700 dark:text-gray-200 font-medium">All Products</Link>
            {user ? (
              <>
                <Link to="/profile" className="text-gray-700 dark:text-gray-200 font-medium">My Profile & Orders</Link>
                <button onClick={logout} className="text-left text-red-500 font-medium">Logout</button>
              </>
            ) : (
              <Link to="/login" className="text-yellow-600 font-medium">Sign In / Register</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

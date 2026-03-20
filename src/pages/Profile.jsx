import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { FiUser, FiHeart, FiPackage, FiLogOut, FiSettings } from 'react-icons/fi';

export default function Profile() {
  const { user, logout } = useAuth();
  const { wishlist } = useWishlist();
  const { add } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  // Simple query param parsing to set initial tab
  const queryTab = new URLSearchParams(location.search).get('tab');
  const [activeTab, setActiveTab] = useState(queryTab || 'details');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const tabs = [
    { id: 'details', label: 'My Details', icon: <FiUser size={18} /> },
    { id: 'orders', label: 'My Orders', icon: <FiPackage size={18} /> },
    { id: 'wishlist', label: 'Wishlist', icon: <FiHeart size={18} /> },
    { id: 'settings', label: 'Settings', icon: <FiSettings size={18} /> },
  ];

  return (
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 mt-4">
      
      {/* Sidebar Navigation */}
      <div className="w-full md:w-1/4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 sticky top-24">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {user.displayName ? user.displayName[0].toUpperCase() : user.email[0].toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white truncate w-32">
                {user.displayName || 'User'}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate w-32">{user.email}</p>
            </div>
          </div>
          
          <nav className="flex flex-col gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                  activeTab === tab.id 
                    ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-500' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
            <hr className="my-2 border-gray-200 dark:border-gray-700" />
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <FiLogOut size={18} />
              Sign Out
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-8 min-h-[500px]">
          
          {/* Details Tab */}
          {activeTab === 'details' && (
            <div className="animate-fadeIn">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Full Name</label>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">{user.displayName || 'Not Provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email Address</label>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">{user.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Account Created</label>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">{user.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'Unknown'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Payment Methods</label>
                  <p className="text-lg font-medium text-gray-900 dark:text-white text-indigo-500 cursor-pointer">Manage saved cards &rarr;</p>
                </div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="animate-fadeIn">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Order History</h3>
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-8 text-center border border-dashed border-gray-300 dark:border-gray-600">
                <FiPackage className="mx-auto text-gray-400 mb-4" size={48} />
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No orders yet</h4>
                <p className="text-gray-500 dark:text-gray-400 mb-4">You haven't placed any orders. Start browsing our collection!</p>
                <Link to="/products" className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                  Start Shopping
                </Link>
              </div>
            </div>
          )}

          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <div className="animate-fadeIn">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Wishlist</h3>
              {wishlist.length === 0 ? (
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-8 text-center border border-dashed border-gray-300 dark:border-gray-600">
                  <FiHeart className="mx-auto text-gray-400 mb-4" size={48} />
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h4>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">Save items you love to revisit them later.</p>
                  <Link to="/products" className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                    Explore Products
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {wishlist.map(product => (
                    <ProductCard key={product.id} product={product} onAdd={add} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="animate-fadeIn">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Account Settings</h3>
              <p className="text-gray-500 dark:text-gray-400">Security and preferences configuration will appear here.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

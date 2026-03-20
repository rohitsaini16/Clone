import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import Rating from './Rating';

export default function ProductCard({ product, onAdd }) {
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
  const liked = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    onAdd(product);
    toast.success(`${product.title} added to cart!`);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
    if (liked) {
      toast.success("Removed from Wishlist");
    } else {
      toast.success("Added to Wishlist");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100 dark:border-gray-700 relative flex flex-col h-full transform hover:-translate-y-1">
      {/* Wishlist Button */}
      <button 
        onClick={handleToggleWishlist}
        className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-full shadow-sm hover:scale-110 transition-transform"
      >
        <FiHeart className={`transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-gray-400 dark:text-gray-300 hover:text-red-500'}`} />
      </button>

      <Link to={`/product/${product.id}`} className="flex-1 flex flex-col">
        {/* Image Container */}
        <div className="relative h-56 bg-gray-50 dark:bg-gray-900 overflow-hidden flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.title} 
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <p className="text-xs font-bold text-yellow-600 dark:text-yellow-400 uppercase tracking-wider mb-1">
            {product.category}
          </p>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1 mb-2 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
            {product.title}
          </h3>
          <div className="mb-3">
            <Rating value={product.rating} text={`(${product.rating})`} />
          </div>
          
          <div className="mt-auto flex items-center justify-between">
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
            <button 
              onClick={handleAddToCart}
              className="w-10 h-10 flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-full shadow hover:shadow-md transition-all transform hover:scale-105 tooltip"
              title="Add to Cart"
            >
              <FiShoppingCart size={18} />
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}

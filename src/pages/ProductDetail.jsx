import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../utils/data';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Rating from '../components/Rating';
import { toast } from 'react-hot-toast';
import { FiHeart, FiShoppingCart, FiCreditCard, FiTruck, FiShield, FiRotateCcw } from 'react-icons/fi';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const { add } = useCart();
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
  
  const [activeTab, setActiveTab] = useState('description');

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/products')} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-6 rounded-lg">
          Back to Shop
        </button>
      </div>
    );
  }

  const liked = isInWishlist(product.id);

  const handleAdd = () => {
    add(product);
    toast.success(`${product.title} added to cart!`);
  };

  const handleBuyNow = () => {
    add(product);
    navigate('/checkout');
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    if (liked) toast.success("Removed from Wishlist");
    else toast.success("Added to Wishlist");
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
      {/* Product Top Section */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row mb-12 border border-gray-100 dark:border-gray-700">
        
        {/* Image Gallery area */}
        <div className="w-full md:w-1/2 bg-gray-50 dark:bg-gray-900 p-8 flex items-center justify-center relative group">
          <button 
            onClick={handleToggleWishlist}
            className="absolute top-6 right-6 z-10 w-12 h-12 flex items-center justify-center bg-white dark:bg-gray-800 rounded-full shadow-md hover:scale-110 transition-transform"
          >
            <FiHeart size={24} className={`transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-gray-400 dark:text-gray-300 hover:text-red-500'}`} />
          </button>
          
          <img 
            src={product.image} 
            alt={product.title} 
            className="max-h-[500px] object-contain transition-transform duration-700 group-hover:scale-105" 
          />
        </div>

        {/* Product Info area */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <p className="text-sm font-bold text-yellow-600 dark:text-yellow-400 uppercase tracking-widest mb-2">
            {product.category}
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <Rating value={product.rating} />
            <span className="text-sm text-gray-500 dark:text-gray-400 hover:underline cursor-pointer transition-colors">
              (128 Custom Reviews)
            </span>
          </div>

          <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
            {product.description} Ensure you experience exactly what you are dreaming of with this top-tier product in its category. Perfect for all your needs.
          </p>

          <div className="flex items-end gap-3 mb-8">
            <span className="text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-lg text-gray-400 dark:text-gray-500 line-through mb-1">
              ${(product.price * 1.2).toFixed(2)}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button 
              onClick={handleAdd}
              className="flex-1 flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-xl shadow-lg transition-all transform hover:-translate-y-1"
            >
              <FiShoppingCart size={20} /> Add to Cart
            </button>
            <button 
              onClick={handleBuyNow}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 font-bold py-4 px-8 rounded-xl shadow-lg transition-all transform hover:-translate-y-1"
            >
              <FiCreditCard size={20} /> Buy Now
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400 text-sm font-medium">
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <FiTruck size={24} className="text-indigo-500" />
              <span>Free Delivery</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <FiShield size={24} className="text-emerald-500" />
              <span>Secure Payment</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <FiRotateCcw size={24} className="text-rose-500" />
              <span>30-Day Return</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details & Reviews Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto hide-scrollbar">
          <button 
            onClick={() => setActiveTab('description')}
            className={`flex-1 py-5 px-6 font-bold text-center border-b-2 transition-colors whitespace-nowrap ${activeTab === 'description' ? 'border-yellow-500 text-yellow-600 dark:text-yellow-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
          >
            Product details
          </button>
          <button 
            onClick={() => setActiveTab('specifications')}
            className={`flex-1 py-5 px-6 font-bold text-center border-b-2 transition-colors whitespace-nowrap ${activeTab === 'specifications' ? 'border-yellow-500 text-yellow-600 dark:text-yellow-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
          >
            Specifications
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`flex-1 py-5 px-6 font-bold text-center border-b-2 transition-colors whitespace-nowrap ${activeTab === 'reviews' ? 'border-yellow-500 text-yellow-600 dark:text-yellow-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
          >
            Customer Reviews
          </button>
        </div>
        
        <div className="p-8 md:p-12 min-h-[300px]">
          {activeTab === 'description' && (
            <div className="animate-fadeIn max-w-3xl">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">About this item</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
                {product.description} Built intentionally for users looking for peak quality.
                Our products are stress-tested to endure harsh usage while still showcasing brilliant aesthetics. <br/><br/>
                We stand behind our materials, which are ethically sourced globally to make sure our planet stays green. This is more than just a purchase, it's an investment in a durable legacy element for your daily use.
              </p>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="animate-fadeIn max-w-3xl">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Technical Specifications</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"><strong className="w-32">Weight</strong> <span>1.2 lbs</span></li>
                <li className="flex gap-4 p-3"><strong className="w-32">Dimensions</strong> <span>12 x 8 x 2 inches</span></li>
                <li className="flex gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"><strong className="w-32">Material</strong> <span>Premium grade composites</span></li>
                <li className="flex gap-4 p-3"><strong className="w-32">Warranty</strong> <span>1 Year Limited</span></li>
              </ul>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="animate-fadeIn">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Top Reviews from United States</h3>
              <div className="space-y-6">
                
                {/* Mock Review 1 */}
                <div className="border-b border-gray-100 dark:border-gray-700 pb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold">AJ</div>
                    <span className="font-bold text-gray-900 dark:text-white">Alex Johnson</span>
                  </div>
                  <Rating value={5} />
                  <h4 className="font-bold text-gray-900 dark:text-white mt-2">Exceeded my expectations!</h4>
                  <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm">Got my hands on this recently and wow, I'm blown away by the quality. The finish is premium, and it performs exactly as advertised. Highly recommend!</p>
                </div>

                {/* Mock Review 2 */}
                <div className="pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">SM</div>
                    <span className="font-bold text-gray-900 dark:text-white">Sarah M.</span>
                  </div>
                  <Rating value={4} />
                  <h4 className="font-bold text-gray-900 dark:text-white mt-2">Solid purchase, great value.</h4>
                  <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm">I've been using this for a week now. The build quality rocks, though the shipping box was slightly dented. Regardless, the product itself is perfectly intact and works phenomenally.</p>
                </div>

              </div>
              <button className="mt-4 text-indigo-600 dark:text-indigo-400 font-bold hover:underline">See all 128 reviews</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

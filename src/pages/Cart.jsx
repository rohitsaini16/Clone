import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiArrowRight, FiShoppingBag, FiShield } from 'react-icons/fi';

export default function Cart() {
  const { items, updateQty, remove, total } = useCart();
  const navigate = useNavigate();

  const tax = total * 0.08; // 8% tax
  const shipping = total > 50 ? 0 : 5.99; // Free shipping above $50
  const grandTotal = total + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] bg-white dark:bg-gray-800 rounded-3xl p-12 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700/50 rounded-full flex items-center justify-center mb-6">
          <FiShoppingBag size={48} className="text-gray-400 dark:text-gray-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm text-center">
          Looks like you haven't added anything to your cart yet. Discover our amazing products!
        </p>
        <button 
          onClick={() => navigate('/products')}
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-transform hover:-translate-y-1"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Cart Items List */}
        <div className="flex-1 space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 md:p-8">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">
              Your Items ({items.reduce((acc, i) => acc + i.qty, 0)})
            </h2>
            
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 py-4 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0">
                  
                  {/* Product Image */}
                  <Link to={`/product/${item.id}`} className="w-32 h-32 flex-shrink-0 bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden flex items-center justify-center">
                    <img src={item.image} alt={item.title} className="max-h-full object-contain mix-blend-multiply dark:mix-blend-normal p-2 hover:scale-105 transition-transform" />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between w-full">
                    <div className="flex-1 pr-4">
                      <Link to={`/product/${item.id}`}>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{item.category}</p>
                      <span className="inline-block mt-3 text-xl font-bold text-gray-900 dark:text-white">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Quantity & Actions */}
                    <div className="flex items-center justify-between sm:flex-col sm:items-end gap-4 mt-4 sm:mt-0">
                      
                      {/* Stepper */}
                      <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden bg-white dark:bg-gray-800">
                        <button 
                          onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                          className="px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <FiMinus size={14} />
                        </button>
                        <span className="w-10 text-center text-sm font-semibold text-gray-900 dark:text-white font-mono">
                          {item.qty}
                        </span>
                        <button 
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <FiPlus size={14} />
                        </button>
                      </div>

                      <button 
                        onClick={() => remove(item.id)}
                        className="flex items-center gap-1 text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
                      >
                        <FiTrash2 size={16} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 md:p-8 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-gray-600 dark:text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal ({items.reduce((acc, i) => acc + i.qty, 0)} items)</span>
                <span className="font-semibold text-gray-900 dark:text-white">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="font-semibold text-emerald-500">Free</span>
                ) : (
                  <span className="font-semibold text-gray-900 dark:text-white">${shipping.toFixed(2)}</span>
                )}
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span className="font-semibold text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-8 flex justify-between items-end">
              <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
              <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                ${grandTotal.toFixed(2)}
              </span>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-6 rounded-xl shadow-lg transition-transform hover:-translate-y-1 mb-4"
            >
              Proceed to Checkout <FiArrowRight size={20} />
            </button>

            <Link to="/products" className="block text-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              Continue Shopping
            </Link>

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <FiShield size={18} className="text-emerald-500" />
              <span>Secure Checkout Guaranteed</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../utils/data';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Home() {
  const { add } = useCart();

  // Extract unique categories
  const categories = [...new Set(products.map(p => p.category))];
  
  // Get top 4 highest rated products
  const featuredProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden h-[400px] flex items-center justify-center text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 transition-transform duration-700 group-hover:scale-105"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        
        <div className="relative text-center z-10 px-4 max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-lg">
            Elevate Your Lifestyle
          </h1>
          <p className="text-lg md:text-xl font-medium mb-8 text-gray-200 drop-shadow-md">
            Discover a curated collection of premium products across tech, fashion, and home essentials.
          </p>
          <Link to="/products" className="inline-block bg-white text-purple-900 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Shop by Category */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, idx) => {
            const gradients = [
              'from-blue-400 to-emerald-400',
              'from-pink-400 to-rose-400',
              'from-violet-400 to-fuchsia-400',
              'from-amber-400 to-orange-400',
              'from-cyan-400 to-blue-500'
            ];
            const gradient = gradients[idx % gradients.length];
            
            return (
              <Link key={cat} to={`/products?category=${cat}`} className={`relative rounded-2xl h-32 flex items-center justify-center p-6 bg-gradient-to-br ${gradient} text-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group`}>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <h3 className="relative text-xl font-bold tracking-wide z-10 drop-shadow-sm">{cat}</h3>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
          <Link to="/products" className="text-purple-600 font-semibold hover:text-purple-800 transition-colors">
            View All &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(p => (
            <div key={p.id} className="transition-transform duration-300 hover:-translate-y-2">
              <ProductCard product={p} onAdd={add} />
            </div>
          ))}
        </div>
      </section>
      
      {/* Promotional Banner */}
      <section className="rounded-3xl overflow-hidden bg-gradient-to-r from-gray-900 to-gray-800 text-white p-12 text-center shadow-lg relative">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-48 h-48 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        
        <h2 className="text-3xl font-bold mb-4 relative z-10">Join Our Newsletter</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto relative z-10">Get 15% off your first order and stay updated with the latest trends.</p>
        <div className="flex max-w-sm mx-auto relative z-10">
          <input type="email" placeholder="Enter your email" className="w-full px-4 py-3 rounded-l-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <button className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-r-full font-semibold transition-colors">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
}

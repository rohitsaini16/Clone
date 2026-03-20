import React, { useState } from 'react';
import { products as initialProducts } from '../utils/data';
import { FiPlus, FiEdit2, FiTrash2, FiBox, FiDollarSign, FiUsers, FiTrendingUp } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

export default function Admin() {
  const [products, setProducts] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({ title: '', price: '', category: '' });

  const metrics = [
    { title: 'Total Revenue', value: '$12,426.00', icon: <FiDollarSign size={24} className="text-emerald-500" /> },
    { title: 'Orders', value: '154', icon: <FiTrendingUp size={24} className="text-indigo-500" /> },
    { title: 'Products', value: products.length.toString(), icon: <FiBox size={24} className="text-yellow-500" /> },
    { title: 'Active Users', value: '89', icon: <FiUsers size={24} className="text-blue-500" /> },
  ];

  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) {
      toast.error('Please enter title and price.');
      return;
    }
    const newDoc = {
      id: Date.now().toString(),
      title: formData.title,
      price: parseFloat(formData.price),
      category: formData.category || 'Uncategorized',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      rating: 0
    };
    setProducts([newDoc, ...products]);
    setIsModalOpen(false);
    setFormData({ title: '', price: '', category: '' });
    toast.success('Product added successfully!');
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
      toast.success('Product deleted.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your store, products, and analyze performance.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-xl shadow-sm transition-colors"
        >
          <FiPlus /> Add New Product
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {metrics.map((m, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
            <div className="w-14 h-14 bg-gray-50 dark:bg-gray-900 rounded-2xl flex items-center justify-center">
              {m.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{m.title}</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{m.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Product List Table */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Product Inventory</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-400 text-sm">
                <th className="px-8 py-4 font-semibold">Product</th>
                <th className="px-8 py-4 font-semibold">Category</th>
                <th className="px-8 py-4 font-semibold">Price</th>
                <th className="px-8 py-4 font-semibold">Rating</th>
                <th className="px-8 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-4">
                      <img src={p.image} alt={p.title} className="w-10 h-10 rounded-lg object-cover bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-600 mix-blend-multiply dark:mix-blend-normal" />
                      <span className="font-semibold text-gray-900 dark:text-white line-clamp-1">{p.title}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-gray-500 dark:text-gray-400">{p.category}</td>
                  <td className="px-8 py-4 font-semibold text-gray-900 dark:text-white">${p.price.toFixed(2)}</td>
                  <td className="px-8 py-4 text-gray-500 dark:text-gray-400">⭐ {p.rating}</td>
                  <td className="px-8 py-4 text-right">
                    <button className="text-indigo-500 hover:text-indigo-600 p-2 transition-colors mr-2">
                      <FiEdit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-600 p-2 transition-colors">
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal (Simplified Mock) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-md p-8 animate-fadeIn">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Add New Product</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Product Title</label>
                <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Price ($)</label>
                <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <input value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none transition-all" />
              </div>
              <div className="flex gap-4 mt-8 flex-col sm:flex-row-reverse">
                <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-xl transition-colors">
                  Save Product
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="w-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-bold py-3 px-6 rounded-xl transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

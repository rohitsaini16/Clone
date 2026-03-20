import React, { useMemo, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { products as all } from '../utils/data';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { FiFilter } from 'react-icons/fi';

export default function ProductList() {
  const { add } = useCart();
  const location = useLocation();

  // Read initial search query or category from URL
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get('search') || '';
  const initialCategory = queryParams.get('category') || '';

  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Sync state if URL changes
  useEffect(() => {
    setSearch(queryParams.get('search') || '');
    if (queryParams.get('category')) {
      setCategory(queryParams.get('category'));
    }
    setCurrentPage(1); // Reset to first page on filter change
  }, [location.search]);

  const categories = useMemo(() => [...new Set(all.map(p => p.category))], []);

  const filteredItems = useMemo(() => {
    let items = all.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
      const matchCat = category ? p.category === category : true;
      return matchSearch && matchCat;
    });

    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
    if (sort === 'rating') items.sort((a, b) => b.rating - a.rating);

    return items;
  }, [search, category, sort]);

  const paginatedItems = useMemo(() => {
      const startIndex = (currentPage - 1) * itemsPerPage;
      return filteredItems.slice(0, startIndex + itemsPerPage);
    }, [filteredItems, currentPage]);

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

    return (
      <div className="flex flex-col md:flex-row gap-8">
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Shop</h2>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg font-medium text-gray-700 dark:text-gray-300"
          >
            <FiFilter /> Filters
          </button>
        </div>

        {/* Sidebar Filters */}
        <div className={`w-full md:w-64 flex-shrink-0 space-y-8 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 sticky top-24">
            <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white flex items-center gap-2">
              <FiFilter /> Filters
            </h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Search</label>
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Find a product..."
                  className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <div className="space-y-2">
                  <button
                    onClick={() => setCategory('')}
                    className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${!category ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500 font-bold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                  >
                    All Categories
                  </button>
                  {categories.map(c => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${category === c ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500 font-bold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Sort By</label>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none"
                >
                  <option value="">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {(search || category || sort) && (
                <button
                  onClick={() => { setSearch(''); setCategory(''); setSort(''); }}
                  className="w-full text-sm text-red-500 hover:text-red-600 font-medium py-2"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Product Grid */}
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between hidden md:flex">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {category || 'All Products'} {search && <span className="text-gray-400 font-normal text-lg">"{search}"</span>}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{filteredItems.length} Products Found</p>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No products found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters to find what you're looking for.</p>
              <button onClick={() => { setSearch(''); setCategory(''); }} className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-6 rounded-lg transition-colors">
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {paginatedItems.map(p => (
                  <ProductCard key={p.id} product={p} onAdd={add} />
                ))}
              </div>

              {currentPage < totalPages && (
                <div className="mt-12 flex justify-center">
                  <button
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold py-3 px-8 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm transition-all hover:shadow-md"
                  >
                    Load More Products
                  </button>
                </div>
              )}

              {currentPage === totalPages && filteredItems.length > 0 && (
                <div className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
                  You've reached the end of the catalog.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

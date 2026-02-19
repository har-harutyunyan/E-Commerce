import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../features/categories/categoriesSlice';
import { fetchProducts } from '../features/products/productsSlice';
import ProductCard from '../components/ProductCard';

const Categories = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.categories);
  const { products } = useSelector((state) => state.products);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = selectedCategory 
    ? products.filter(p => p.category_name === selectedCategory)
    : products;

  const availableCategories = categories.filter(cat => 
    products.some(p => p.category_name === cat)
  );

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setIsSidebarOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-black text-slate-900">Collections</h1>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="md:hidden p-3 bg-slate-900 text-white rounded-xl shadow-lg flex items-center space-x-2 font-bold text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
          <span>Filters</span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <aside className={`
          fixed inset-y-0 left-0 w-72 bg-white z-50 p-8 transform transition-transform duration-300 ease-in-out md:relative md:inset-auto md:w-full md:p-0 md:transform-none md:z-auto md:bg-transparent
          ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'}
        `}>
          <div className="flex items-center justify-between mb-8 md:hidden">
            <h3 className="text-lg font-black text-slate-900">Filters</h3>
            <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-8 overflow-y-auto max-h-[calc(100vh-200px)] md:max-h-none pr-4 md:pr-0">
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Categories</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => handleCategorySelect(null)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-premium ${!selectedCategory ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  All Products
                </button>
                {availableCategories.map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`w-full text-left px-4 py-3 rounded-xl font-bold capitalize transition-premium ${selectedCategory === cat ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100 hover:text-brand-blue-primary'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <main className="md:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Categories;

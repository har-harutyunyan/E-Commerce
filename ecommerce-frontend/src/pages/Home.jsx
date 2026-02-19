import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productsSlice';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-blue-primary/20 border-t-brand-blue-primary rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-20 pb-20 animate-fade-in">
      <section className="relative mt-8 rounded-[2.5rem] overflow-hidden bg-slate-900 min-h-[500px] flex items-center px-12">
        <div className="absolute inset-0 opacity-40">
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-blue-primary/40 to-brand-green-primary/40 mix-blend-overlay"></div>
           <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[70%] bg-brand-blue-primary/20 rounded-full blur-[120px]"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[60%] bg-brand-green-primary/20 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="relative z-10 max-w-2xl space-y-8 animate-slide-up">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-brand-light-blue">Spring Collection 2026</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter">
            Elegance in <br />
            <span className="bg-gradient-to-r from-brand-blue-primary to-brand-green-primary bg-clip-text text-transparent italic">Every Detail.</span>
          </h1>
          <p className="text-lg text-slate-300 font-medium leading-relaxed max-w-lg">
            Experience the future of commerce with curated collections that redefine modern living and personal style.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
         <div className="mb-12">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-2"> Featured Products </h2>
            <div className="h-1.5 w-20 bg-gradient-to-r from-brand-blue-primary to-brand-green-primary rounded-full"></div>
         </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

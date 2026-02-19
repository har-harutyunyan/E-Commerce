import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart, addToCartServer } from '../features/cart/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login', { state: { message: 'Please login at first to add items to cart.' } });
      return;
    }
    dispatch(addToCart(product));
    dispatch(addToCartServer(product));
  };

  return (
    <div className="group flex flex-col transition-premium">
      <div className="relative aspect-[4/5] bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-premium transition-premium mb-6 border border-slate-100/50">
        <div className="absolute inset-0 bg-white group-hover:scale-110 transition-premium duration-700 flex items-center justify-center p-8">
          <img 
            src={product.image} 
            alt={product.name} 
            className="h-full w-full object-contain mix-blend-multiply"
          />
        </div>
        
        {/* Hover Actions */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-3 translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-premium duration-500">
           <button 
             onClick={handleAddToCart}
             className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl shadow-xl hover:bg-brand-blue-primary transition-premium"
           >
              Add to Cart
           </button>
        </div>
      </div>

      <div className="space-y-1 px-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-widest text-brand-blue-primary/60">{product.category_name || 'Lifestyle'}</span>
          <div className="flex items-center space-x-1">
             <span className="text-xs font-bold text-slate-400">{product.rating || '4.5'}</span>
             <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-amber-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
             </svg>
          </div>
        </div>
        <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-blue-primary transition-premium truncate leading-tight">{product.name}</h3>
        <p className="text-sm font-medium text-slate-500 line-clamp-1 mb-2">{product.description || 'Premium quality for modern lifestyle.'}</p>
        <div className="flex items-center space-x-2 pt-1">
          <span className="text-2xl font-black text-slate-900">${product.price}</span>
          {product.discount_price && <span className="text-sm font-bold text-slate-400 line-through">${product.discount_price}</span>}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
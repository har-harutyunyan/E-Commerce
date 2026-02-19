import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  fetchCart, 
  updateCartQuantityServer, 
  removeFromCartServer 
} from '../features/cart/cartSlice';
import { createOrder } from '../features/orders/ordersSlice';
import CheckoutModal from '../components/CheckoutModal';

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      dispatch(fetchCart());
    }
  }, [dispatch, user]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleQuantityChange = (productId, quantity) => {
    if (quantity < 1) return;
    dispatch(updateQuantity({ productId, quantity }));
    if (user) {
      dispatch(updateCartQuantityServer({ productId, quantity }));
    }
  };

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
    if (user) {
      dispatch(removeFromCartServer(productId));
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login', { state: { message: 'Please login to complete your checkout.' } });
      return;
    }

    setIsSubmitting(true);
    const orderData = {
      items: items.map(item => ({
        product_id: item.id || item.product_id,
        quantity: item.quantity,
        unit_price: item.price,
        name: item.name,
        image: item.image || item.image_url
      })),
      shippingAddress: { city: 'Default City', address: 'User Address' }, 
      paymentMethod: 'credit_card_imitation' 
    };

    try {
      const resultAction = await dispatch(createOrder(orderData));
      if (createOrder.fulfilled.match(resultAction)) {
        setPlacedOrder({
          ...resultAction.payload,
          items: orderData.items
        });
        setIsModalOpen(true);
        dispatch(clearCart());
      }
    } catch (err) {
      console.error('Checkout failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
        <p className="text-slate-500">Looks like you haven't added anything yet.</p>
        <Link to="/" className="px-8 py-3 bg-brand-blue-primary text-white font-bold rounded-2xl hover:bg-brand-blue-dark transition-premium shadow-xl">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-black text-slate-900 mb-12">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.id || item.product_id} className="glass-card p-6 flex items-center space-x-6">
              <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center p-2 border border-slate-100">
                <img src={item.image || item.image_url} alt={item.name} className="max-h-full max-w-full object-contain" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-slate-900 truncate">{item.name}</h3>
                <p className="text-brand-blue-primary font-black text-xl">${item.price}</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <button 
                    onClick={() => handleQuantityChange(item.id || item.product_id, item.quantity - 1)}
                    className="px-4 py-2 hover:bg-slate-50 text-slate-600 transition-premium"
                  >-</button>
                  <span className="px-4 font-bold text-slate-900">{item.quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(item.id || item.product_id, item.quantity + 1)}
                    className="px-4 py-2 hover:bg-slate-50 text-slate-600 transition-premium"
                  >+</button>
                </div>
                <button 
                  onClick={() => handleRemove(item.id || item.product_id)}
                  className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-premium"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 bg-slate-900 border-none shadow-premium">
            <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
            <div className="space-y-4 text-slate-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-white">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-brand-green-primary font-bold">FREE</span>
              </div>
              <div className="h-[1px] bg-white/10 my-4"></div>
              <div className="flex justify-between text-2xl">
                <span className="font-bold text-white">Total</span>
                <span className="font-black text-brand-blue-primary">${total.toFixed(2)}</span>
              </div>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={isSubmitting}
              className="w-full mt-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-brand-blue-primary hover:text-white transition-premium shadow-xl disabled:opacity-50"
            >
              {isSubmitting ? 'Processing...' : 'Checkout Now'}
            </button>
          </div>
        </div>
      </div>

      <CheckoutModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          navigate('/orders');
        }} 
        order={placedOrder} 
      />
    </div>
  );
};

export default Cart;

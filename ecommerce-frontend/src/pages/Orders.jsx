import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders } from '../features/orders/ordersSlice';
import { Link } from 'react-router-dom';

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-blue-primary/20 border-t-brand-blue-primary rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto py-12 px-6 space-y-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Your Orders</h2>
          <p className="text-slate-500 font-medium">Manage and track your recent purchases with ease.</p>
        </div>
        <div className="flex -space-x-3">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-12 h-12 rounded-2xl border-4 border-white bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-xs ring-1 ring-slate-200">
               {i}
            </div>
          ))}
          <div className="w-12 h-12 rounded-2xl border-4 border-white bg-brand-blue-primary flex items-center justify-center text-white font-bold text-xs shadow-lg">
             +
          </div>
        </div>
      </div>

      <div className="glass-card rounded-[2.5rem] overflow-hidden border border-slate-100/50 hover:shadow-2xl transition-premium">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest">Order Details</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Total Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {orders.map((order) => (
                <tr key={order.id} className="group hover:bg-slate-50/80 transition-premium">
                  <td className="px-8 py-8">
                    <div className="flex items-center space-x-4">
                       <div className="w-14 h-14 bg-brand-light-blue rounded-2xl flex items-center justify-center text-brand-blue-primary font-black text-lg shadow-sm group-hover:scale-110 transition-premium">
                          {order.id.toString().slice(-2).toUpperCase()}
                       </div>
                       <div>
                          <div className="font-black text-slate-900 text-lg">Order #{order.id.toString().slice(-6).toUpperCase()}</div>
                          <div className="text-sm font-medium text-slate-400">Placed on {new Date(order.created_at).toLocaleDateString()}</div>
                       </div>
                    </div>
                  </td>
                  <td className="px-8 py-8 text-center">
                    <span className="inline-flex items-center px-4 py-1.5 bg-brand-light-green text-brand-green-primary rounded-full text-xs font-black uppercase tracking-tighter">
                      <span className="w-2 h-2 bg-brand-green-primary rounded-full mr-2"></span>
                      {order.status || 'Delivered'}
                    </span>
                  </td>
                  <td className="px-8 py-8 text-right">
                    <div className="text-2xl font-black text-slate-900 tracking-tighter">${order.total_amount}</div>
                    <button className="text-brand-blue-primary text-xs font-black uppercase tracking-widest hover:underline mt-1">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {orders.length === 0 && (
          <div className="py-32 px-10 text-center space-y-8 animate-fade-in">
            <div className="relative w-24 h-24 mx-auto">
               <div className="absolute inset-0 bg-brand-blue-primary/10 rounded-full animate-ping"></div>
               <div className="relative w-24 h-24 bg-brand-light-blue rounded-full flex items-center justify-center text-5xl">
                  📦
               </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-black text-slate-900 tracking-tighter">No orders yet</h3>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">Looks like you haven't made your first purchase. Let's find something special!</p>
            </div>
            <Link 
              to="/" 
              className="inline-flex px-10 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-blue-primary shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-premium"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
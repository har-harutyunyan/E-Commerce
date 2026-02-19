import React from 'react';

const CheckoutModal = ({ isOpen, onClose, order }) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-lg glass-card p-10 bg-white rounded-[2.5rem] shadow-2xl animate-scale-up border-none">
        <div className="text-center space-y-4 mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-green-primary rounded-full shadow-lg shadow-brand-green-primary/20 mb-4 animate-bounce-subtle">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Order Success!</h2>
          <p className="text-slate-500 font-medium">Your order has been placed and is being processed.</p>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Order ID</p>
              <p className="font-bold text-slate-900">#{order.id.slice(0, 8).toUpperCase()}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Amount</p>
              <p className="text-xl font-black text-brand-blue-primary">${parseFloat(order.total_amount).toFixed(2)}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Order Items</h3>
            <div className="max-h-48 overflow-y-auto pr-2 space-y-3 scrollbar-premium">
              {order.items?.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-50 shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center">
                      <img src={item.image} alt="" className="max-h-8 max-w-8 object-contain mix-blend-multiply" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 truncate max-w-[150px]">{item.name}</p>
                      <p className="text-[10px] font-bold text-slate-400">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="text-sm font-black text-slate-900">${(item.unit_price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
             <div className="flex justify-between text-sm">
                <span className="font-bold text-slate-500">Status</span>
                <span className="px-3 py-1 bg-amber-100 text-amber-600 rounded-full text-[10px] font-black uppercase tracking-widest">{order.status}</span>
             </div>
             <div className="flex justify-between text-sm">
                <span className="font-bold text-slate-500">Payment</span>
                <span className="font-bold text-slate-900 capitalize">{order.payment_method?.replace(/_/g, ' ')}</span>
             </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full py-4 bg-slate-900 text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl hover:bg-brand-blue-primary transition-premium transform hover:-translate-y-1"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;

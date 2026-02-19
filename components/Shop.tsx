
import React, { useState } from 'react';
import { PRODUCTS, TRANSLATIONS } from '../siteData';
import { Product, CartItem, Language } from '../types';
import { Button } from './Button';
import { CartIcon } from './CartIcon';

interface ShopProps {
  lang: Language;
  darkMode?: boolean;
}

type CheckoutStep = 'browsing' | 'cart' | 'shipping' | 'payment' | 'processing' | 'success';

export const Shop: React.FC<ShopProps> = ({ lang, darkMode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [step, setStep] = useState<CheckoutStep>('browsing');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const t = TRANSLATIONS[lang].shop;
  const borderColor = darkMode ? 'border-white' : 'border-black';

  const STRIPE_PROFILE_ID = "profile_test_61U1pnCQzDJpSz8KrA6U1pnCASSQrmgZUCooHY8lk4gK";

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { 
        ...product, 
        name: product.name[lang],
        description: product.description[lang],
        technique: product.technique[lang],
        quantity: 1 
      }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleProcessOrder = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      setCart([]);
    }, 3000);
  };

  const inputClasses = `w-full p-4 border border-current focus:outline-none text-xs rounded-none bg-transparent ${
    darkMode ? 'text-white focus:bg-white/5' : 'text-black focus:bg-gray-50'
  }`;

  if (step === 'success') {
    return (
      <div className="p-12 text-center h-full flex flex-col items-center justify-center space-y-6">
        <div className="w-20 h-20 border-2 border-current flex items-center justify-center text-3xl font-bold">✓</div>
        <h2 className="text-2xl font-bold uppercase">{t.thanks}</h2>
        <p className="text-[10px] uppercase opacity-60 tracking-[0.2em]">{t.confirmation}</p>
        <Button darkMode={darkMode} onClick={() => setStep('browsing')} className="mt-8">CONTINUE SHOPPING</Button>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="p-12 text-center h-full flex flex-col items-center justify-center space-y-8">
        <div className="w-12 h-12 border-b-2 border-current rounded-full animate-spin" />
        <div className="space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em]">SECURELY PROCESSING...</p>
          <p className="text-[8px] opacity-40">CONNECTING TO STRIPE GATEWAY</p>
          <p className="text-[7px] opacity-30 uppercase font-mono">{STRIPE_PROFILE_ID}</p>
        </div>
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <div className="p-10 max-w-lg mx-auto h-full overflow-y-auto space-y-10">
        <div className={`border-b ${borderColor} pb-4`}>
          <h2 className="text-xl font-bold uppercase">{t.payment}</h2>
          <p className="text-[8px] opacity-50 uppercase tracking-widest mt-1">Stripe Secure Payment Gateway</p>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={() => setPaymentMethod('card')}
            className={`w-full p-6 border flex items-center justify-between transition-all ${
              paymentMethod === 'card' 
                ? (darkMode ? 'border-white bg-white text-black' : 'border-current bg-black text-white')
                : `${borderColor} opacity-50 hover:opacity-100`
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest">{t.card} / STRIPE</span>
          </button>

          <button 
            onClick={() => setPaymentMethod('paypal')}
            className={`w-full p-6 border flex items-center justify-between transition-all ${
              paymentMethod === 'paypal' 
                ? 'border-blue-600 bg-blue-50 text-blue-900' 
                : `${borderColor} opacity-50 hover:opacity-100`
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest">{t.paypal}</span>
          </button>
        </div>

        {paymentMethod === 'card' && (
          <div className={`space-y-5 p-8 border ${borderColor} ${darkMode ? 'bg-white/5' : 'bg-gray-50/50'}`}>
             <div className="space-y-2">
               <label className="text-[9px] font-bold opacity-40 uppercase tracking-tighter">CARDHOLDER NAME</label>
               <input placeholder="AS ON CARD" className={inputClasses} />
             </div>
             <div className="space-y-2">
               <label className="text-[9px] font-bold opacity-40 uppercase tracking-tighter">CARD NUMBER</label>
               <input disabled placeholder="•••• •••• •••• ••••" className={inputClasses + " opacity-50"} />
             </div>
          </div>
        )}

        <div className="pt-10 flex flex-col gap-5">
          <Button darkMode={darkMode} className="w-full py-6 text-sm" onClick={handleProcessOrder}>{t.process} — ${total.toFixed(2)}</Button>
          <button onClick={() => setStep('shipping')} className="text-[9px] font-bold uppercase opacity-50 hover:opacity-100 underline text-center">Back to Shipping</button>
        </div>
      </div>
    );
  }

  if (step === 'shipping') {
    return (
      <div className="p-10 max-w-lg mx-auto h-full overflow-y-auto space-y-10">
        <h2 className={`text-xl font-bold uppercase border-b ${borderColor} pb-4`}>{t.shipping}</h2>
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-tighter">{t.fullName}</label>
            <input className={inputClasses} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-tighter">{t.email}</label>
            <input className={inputClasses} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-tighter">{t.address}</label>
            <input className={inputClasses} />
          </div>
        </div>
        <div className="pt-10 flex flex-col gap-4">
          <Button darkMode={darkMode} className="w-full py-6" onClick={() => setStep('payment')}>CONTINUE TO PAYMENT</Button>
          <button onClick={() => setStep('cart')} className="text-[9px] font-bold uppercase opacity-50 hover:opacity-100 underline text-center">Return to Cart</button>
        </div>
      </div>
    );
  }

  if (step === 'cart') {
    return (
      <div className="p-8 h-full flex flex-col">
        <div className={`flex justify-between items-center border-b ${borderColor} pb-5 mb-8`}>
          <h2 className="text-xl font-bold uppercase">{t.cart}</h2>
          <Button variant="ghost" darkMode={darkMode} onClick={() => setStep('browsing')}>[ X ]</Button>
        </div>
        
        {cart.length === 0 ? (
          <div className="flex-grow flex items-center justify-center opacity-30 text-[11px] uppercase tracking-[0.4em]">
            Your cart is currently empty
          </div>
        ) : (
          <>
            <div className="flex-grow space-y-8 overflow-y-auto mb-10 pr-4">
              {cart.map(item => (
                <div key={item.id} className={`flex gap-8 border-b ${borderColor} pb-8 group`}>
                  <div className={`w-28 h-28 shrink-0 border ${borderColor} ${darkMode ? 'bg-[#111]' : 'bg-gray-100'}`}>
                    <img src={item.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                     <div>
                       <div className="flex justify-between items-start">
                         <p className="text-[12px] font-bold uppercase tracking-tight">{item.name}</p>
                         <button onClick={() => removeFromCart(item.id)} className="text-[10px] hover:line-through opacity-40 font-bold">REMOVE</button>
                       </div>
                       <p className="text-[9px] opacity-60 uppercase mt-2 tracking-widest">{item.technique}</p>
                     </div>
                     <div className={`flex justify-between items-end border-t ${darkMode ? 'border-white/10' : 'border-black/10'} pt-4`}>
                        <span className="text-[10px] uppercase font-bold opacity-60">QTY {item.quantity}</span>
                        <span className="text-sm font-bold tracking-widest">${(item.price * item.quantity).toFixed(2)}</span>
                     </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={`border-t ${borderColor} pt-8 space-y-6`}>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-[0.3em] opacity-40">{t.total}</span>
                <span className="text-2xl font-bold tracking-tighter">${total.toFixed(2)}</span>
              </div>
              <Button darkMode={darkMode} onClick={() => setStep('shipping')} className="w-full py-6 text-sm">PROCEED TO CHECKOUT</Button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className={`px-6 py-5 border-b ${borderColor} flex justify-between items-center ${darkMode ? 'bg-white/5' : 'bg-gray-50/50'}`}>
        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em]">{t.title}</h2>
        <button onClick={() => setStep('cart')} className="hover:scale-110 transition-transform">
           <CartIcon count={cart.length} darkMode={darkMode} />
        </button>
      </div>
      <div className="flex-grow p-6 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-y-auto">
        {PRODUCTS.map(p => (
          <div key={p.id} className={`border ${borderColor} p-6 flex flex-col group transition-all duration-300 ${darkMode ? 'hover:bg-white hover:text-black' : 'hover:bg-black hover:text-white'} bg-transparent text-current`}>
            <div className={`relative overflow-hidden aspect-square border ${borderColor} mb-6 ${darkMode ? 'bg-[#111]' : 'bg-gray-50/50'}`}>
              <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
            </div>
            
            <div className="flex justify-between items-start mb-3">
              <p className="text-[11px] font-bold uppercase tracking-tight leading-none">{p.name[lang]}</p>
              <p className="text-sm font-bold tracking-tighter leading-none">${p.price.toFixed(2)}</p>
            </div>
            
            <div className={`space-y-1 mb-5 opacity-40 text-[9px] uppercase font-bold tracking-tighter border-t ${borderColor} pt-3`}>
              <div className="flex justify-between">
                <span>{t.tech}</span>
                <span>{p.technique[lang]}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.year}</span>
                <span>{p.year}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.edition}</span>
                <span>{p.edition}</span>
              </div>
            </div>

            <p className="text-[10px] uppercase leading-relaxed mb-8 flex-grow opacity-80 line-clamp-2">{p.description[lang]}</p>
            
            <Button variant="outline" className={`mt-auto py-4 text-[10px] ${darkMode ? 'group-hover:bg-black group-hover:text-white group-hover:border-black' : 'group-hover:bg-white group-hover:text-black group-hover:border-white'}`} onClick={() => addToCart(p)}>{t.buy}</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

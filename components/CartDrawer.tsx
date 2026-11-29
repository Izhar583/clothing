'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  Tag, 
  Check, 
  ShieldCheck 
} from 'lucide-react';

export function CartDrawer() {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity, 
    subtotal, 
    discount, 
    shippingFee, 
    total,
    couponCode,
    applyCoupon,
    removeCoupon,
    setIsCheckoutOpen
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  if (!isCartOpen) return null;

  const freeDeliveryThreshold = 3500;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const deliveryProgress = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const res = applyCoupon(inputCoupon);
    setCouponFeedback(res);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-900" />
            <h2 className="font-serif font-black text-lg text-emerald-950">
              Shopping Bag
            </h2>
            <span className="bg-amber-200 text-emerald-950 font-bold text-xs px-2 py-0.5 rounded-full">
              {cart.reduce((s, i) => s + i.quantity, 0)} suits
            </span>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="bg-emerald-50 px-4 py-2.5 border-b border-emerald-100 text-xs">
          {remainingForFreeDelivery > 0 ? (
            <div>
              <p className="text-emerald-900 font-medium flex items-center justify-between mb-1.5">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Add <strong>Rs. {remainingForFreeDelivery.toLocaleString()}</strong> for <strong>FREE Delivery</strong></span>
                </span>
                <span className="text-[11px] font-bold text-emerald-700">{deliveryProgress}%</span>
              </p>
              <div className="w-full bg-emerald-200 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-700 h-full transition-all duration-500 rounded-full"
                  style={{ width: `${deliveryProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>You have unlocked FREE Nationwide Express Shipping!</span>
            </div>
          )}
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-stone-100">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-serif text-lg font-bold text-stone-700">Your bag is empty</p>
              <p className="text-xs text-stone-500 max-w-xs">
                Explore our authentic Pakistani unstitched lawn, festive chiffon, and men’s boski collections.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-2 px-6 py-2.5 bg-emerald-900 hover:bg-emerald-800 text-amber-200 text-xs font-bold rounded-full transition-all"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="pt-3 first:pt-0 flex gap-3 items-center">
                <img
                  src={item.product.featuredImage}
                  alt={item.product.name}
                  className="w-16 h-20 object-cover rounded-xl bg-stone-100 shrink-0 border border-stone-200"
                />

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded-sm">
                    {item.product.pieces}
                  </span>
                  <h4 className="font-serif font-bold text-xs text-stone-900 truncate mt-0.5">
                    {item.product.name}
                  </h4>
                  <p className="text-[11px] text-stone-500">
                    {item.product.fabric}
                  </p>
                  <p className="text-xs font-black text-emerald-950 mt-1">
                    Rs. {item.product.price.toLocaleString()}
                  </p>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center border border-stone-200 rounded-md bg-stone-50 text-xs">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-stone-600 hover:bg-stone-200"
                      >
                        -
                      </button>
                      <span className="px-2 font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-stone-600 hover:bg-stone-200"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-stone-400 hover:text-rose-600 p-1"
                      title="Remove suit"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-bold text-sm text-stone-900">
                    Rs. {(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer with Voucher, Summary & Checkout */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-stone-200 bg-stone-50 space-y-3">
            
            {/* Voucher Code Form */}
            {couponCode ? (
              <div className="flex items-center justify-between bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg text-xs">
                <span className="flex items-center gap-1.5 font-bold text-amber-900">
                  <Tag className="w-3.5 h-3.5 text-amber-600" />
                  <span>Voucher: {couponCode} applied</span>
                </span>
                <button
                  onClick={removeCoupon}
                  className="text-amber-800 underline text-[11px] font-semibold"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    placeholder="Enter voucher (e.g. AZADI15)"
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg uppercase placeholder:normal-case focus:outline-hidden focus:border-emerald-700"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-stone-800 hover:bg-stone-900 text-white text-xs font-bold rounded-lg"
                  >
                    Apply
                  </button>
                </form>
                {couponFeedback && (
                  <p className={`text-[11px] mt-1 ${couponFeedback.success ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {couponFeedback.message}
                  </p>
                )}
                <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-stone-500">
                  <span>Try:</span>
                  <button 
                    type="button" 
                    onClick={() => { setInputCoupon('AZADI15'); }} 
                    className="underline text-emerald-800 font-semibold"
                  >
                    AZADI15 (15% off)
                  </button>
                  <span>or</span>
                  <button 
                    type="button" 
                    onClick={() => { setInputCoupon('WELCOME10'); }} 
                    className="underline text-emerald-800 font-semibold"
                  >
                    WELCOME10
                  </button>
                </div>
              </div>
            )}

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-stone-600 pt-2 border-t border-stone-200">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-medium text-stone-900">Rs. {subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Voucher Discount:</span>
                  <span>- Rs. {discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Nationwide Shipping:</span>
                <span>
                  {shippingFee === 0 ? (
                    <strong className="text-emerald-700 uppercase">FREE</strong>
                  ) : (
                    `Rs. ${shippingFee}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-black text-emerald-950 pt-2 border-t border-stone-200">
                <span>Total Amount:</span>
                <span>Rs. {total.toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3.5 px-4 bg-emerald-900 hover:bg-emerald-800 text-amber-200 font-bold text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>Order via Cash on Delivery (COD)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-stone-500 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Pay upon receiving parcel at your doorstep (TCS / Leopards)</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

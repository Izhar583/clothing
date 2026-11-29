'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { PAKISTANI_CITIES } from '@/data/products';
import { OrderDetails } from '@/types';
import { 
  X, 
  CheckCircle2, 
  Truck, 
  CreditCard, 
  PhoneCall, 
  ShieldCheck, 
  MapPin, 
  Copy, 
  Check,
  ShoppingBag
} from 'lucide-react';

export function CheckoutModal() {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    total, 
    shippingFee, 
    subtotal, 
    discount, 
    submitOrder,
    placedOrder,
    resetOrder
  } = useCart();

  const [formData, setFormData] = useState<OrderDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Lahore',
    province: 'Punjab',
    postalCode: '',
    paymentMethod: 'cod',
    orderNotes: '',
  });

  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isCheckoutOpen && !placedOrder) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address) {
      alert('Please fill in your Name, Pakistani Phone Number, and Complete Address.');
      return;
    }
    setLoading(true);
    // Simulate brief network delay
    setTimeout(async () => {
      await submitOrder(formData);
      setLoading(false);
    }, 800);
  };

  const handleCopyOrder = (orderId: string) => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // SUCCESS SCREEN
  if (placedOrder) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
        <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 text-center shadow-2xl border border-stone-200 relative">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
            Order Confirmed (شکریا)
          </span>

          <h2 className="text-2xl font-serif font-black text-stone-900 mt-2">
            Mubarak! Your Order is Placed
          </h2>

          <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
            Our dispatch center will pack your pure unstitched fabric and hand it over to TCS / Leopards Courier.
          </p>

          {/* Order Details Card */}
          <div className="bg-stone-50 rounded-2xl p-4 my-5 text-left border border-stone-200 text-xs space-y-2">
            <div className="flex justify-between items-center pb-2 border-b border-stone-200">
              <span className="text-stone-500">Order Reference ID:</span>
              <div className="flex items-center gap-1 font-mono font-bold text-emerald-950">
                <span>{placedOrder.id}</span>
                <button 
                  onClick={() => handleCopyOrder(placedOrder.id)} 
                  className="text-stone-400 hover:text-stone-700 p-1"
                  title="Copy tracking code"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="flex justify-between">
              <span className="text-stone-500">Customer:</span>
              <span className="font-semibold text-stone-800">{placedOrder.details.fullName} ({placedOrder.details.phone})</span>
            </div>

            <div className="flex justify-between">
              <span className="text-stone-500">Delivery Destination:</span>
              <span className="font-semibold text-stone-800">{placedOrder.details.city}, {placedOrder.details.province}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-stone-500">Payment Mode:</span>
              <span className="font-bold text-emerald-800 uppercase">
                {placedOrder.details.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : placedOrder.details.paymentMethod}
              </span>
            </div>

            <div className="flex justify-between pt-2 border-t border-stone-200 text-sm font-black text-stone-900">
              <span>Payable Amount:</span>
              <span className="text-emerald-900">Rs. {placedOrder.total.toLocaleString()}</span>
            </div>
          </div>

          <div className="bg-amber-50 rounded-xl p-3 text-[11px] text-amber-900 text-left border border-amber-200 mb-5 flex items-start gap-2">
            <Truck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Next Steps for Cash on Delivery:</p>
              <p>You will receive a confirmation WhatsApp/SMS on <strong>{placedOrder.details.phone}</strong>. Please keep exact cash ready upon rider arrival in 2-4 working days.</p>
            </div>
          </div>

          <button
            onClick={() => {
              resetOrder();
            }}
            className="w-full py-3 bg-emerald-900 hover:bg-emerald-800 text-amber-200 font-bold text-sm rounded-xl transition-all shadow-md"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // CHECKOUT FORM MODAL
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-stone-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-stone-50 px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-serif font-black text-emerald-950 flex items-center gap-2">
              <Truck className="w-5 h-5 text-emerald-800" />
              <span>Cash on Delivery Express Checkout</span>
            </h2>
            <p className="text-xs text-stone-500">Delivering to all cities & towns across Pakistan</p>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-1.5 text-stone-400 hover:text-stone-800 rounded-full hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          
          {/* Customer Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-800" />
              <span>1. Contact & Shipping Address</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ayesha Khan / Muhammad Usman"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg focus:outline-hidden focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Mobile / WhatsApp (03xx) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0300 1234567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg focus:outline-hidden focus:border-emerald-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Complete House Address *
              </label>
              <textarea
                required
                rows={2}
                placeholder="House #, Street #, Mohallah / Block / Society, Landmark"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg focus:outline-hidden focus:border-emerald-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  City (Pakistani City) *
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg focus:outline-hidden focus:border-emerald-700"
                >
                  {PAKISTANI_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Province
                </label>
                <select
                  value={formData.province}
                  onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg focus:outline-hidden focus:border-emerald-700"
                >
                  <option value="Punjab">Punjab</option>
                  <option value="Sindh">Sindh</option>
                  <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa (KPK)</option>
                  <option value="Balochistan">Balochistan</option>
                  <option value="Islamabad Capital Territory">Islamabad (ICT)</option>
                  <option value="Azad Kashmir">Azad Kashmir (AJK)</option>
                  <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                </select>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-3 pt-3 border-t border-stone-200">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-emerald-800" />
              <span>2. Select Payment Method</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <label 
                className={`p-3 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                  formData.paymentMethod === 'cod'
                    ? 'border-emerald-700 bg-emerald-50/50 ring-1 ring-emerald-700'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-stone-900">Cash on Delivery</span>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                    className="accent-emerald-800"
                  />
                </div>
                <p className="text-[11px] text-stone-500">Pay cash upon delivery (TCS/Leopards)</p>
              </label>

              <label 
                className={`p-3 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                  formData.paymentMethod === 'jazzcash'
                    ? 'border-emerald-700 bg-emerald-50/50 ring-1 ring-emerald-700'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-stone-900">JazzCash / EasyPaisa</span>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="jazzcash"
                    checked={formData.paymentMethod === 'jazzcash'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'jazzcash' })}
                    className="accent-emerald-800"
                  />
                </div>
                <p className="text-[11px] text-stone-500">Direct mobile wallet transfer</p>
              </label>

              <label 
                className={`p-3 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                  formData.paymentMethod === 'bank_transfer'
                    ? 'border-emerald-700 bg-emerald-50/50 ring-1 ring-emerald-700'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-stone-900">Bank Transfer</span>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank_transfer"
                    checked={formData.paymentMethod === 'bank_transfer'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'bank_transfer' })}
                    className="accent-emerald-800"
                  />
                </div>
                <p className="text-[11px] text-stone-500">Meezan / HBL / Alfalah IBFT</p>
              </label>
            </div>
          </div>

          {/* Order Summary & Submit */}
          <div className="pt-3 border-t border-stone-200 bg-stone-50 -mx-6 -mb-6 p-6">
            <div className="space-y-1 text-xs text-stone-600 mb-3">
              <div className="flex justify-between">
                <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)} suits):</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Voucher Discount:</span>
                  <span>- Rs. {discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Courier Shipping:</span>
                <span>{shippingFee === 0 ? 'FREE' : `Rs. ${shippingFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-black text-emerald-950 pt-2 border-t border-stone-200">
                <span>Total Payable at Doorstep:</span>
                <span>Rs. {total.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-emerald-900 hover:bg-emerald-800 disabled:opacity-60 text-amber-200 font-bold text-sm rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Confirming Order...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Confirm Cash on Delivery Order (Rs. {total.toLocaleString()})</span>
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

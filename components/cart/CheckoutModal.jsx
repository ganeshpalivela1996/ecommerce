'use client';

import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCheckoutOpen } from '@/store/slices/uiSlice';
import { clearCart, selectCartTotal } from '@/store/slices/cartSlice';
import { formatPrice } from '@/lib/api';

const initialForm = {
  name: '', email: '', phone: '', address: '', city: '', zip: '',
  cardNumber: '', expiry: '', cvv: '',
};

export default function CheckoutModal() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((s) => s.ui.checkoutOpen);
  const total = useAppSelector(selectCartTotal);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState('form');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.includes('@')) newErrors.email = 'Valid email required';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!/^\d{5,6}$/.test(form.zip)) newErrors.zip = 'Valid ZIP required';
    if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) newErrors.cardNumber = '16-digit card number required';
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) newErrors.expiry = 'Format: MM/YY';
    if (!/^\d{3,4}$/.test(form.cvv)) newErrors.cvv = '3-4 digit CVV';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setStep('success');
    dispatch(clearCart());
  };

  const handleClose = () => {
    dispatch(setCheckoutOpen(false));
    setStep('form');
    setForm(initialForm);
    setErrors({});
  };

  const handleInput = (field) => (e) => {
    let value = e.target.value;
    if (field === 'cardNumber') {
      value = value.replace(/\D/g, '').substring(0, 16).replace(/(.{4})/g, '$1 ').trim();
    }
    if (field === 'expiry') {
      value = value.replace(/\D/g, '').substring(0, 4);
      if (value.length >= 2) value = value.slice(0, 2) + '/' + value.slice(2);
    }
    if (field === 'cvv') value = value.replace(/\D/g, '').substring(0, 4);
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };



  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="w-full max-w-md bg-surface-card border border-surface-border rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
        {step === 'success' ? (
          <div className="flex flex-col items-center justify-center p-10 text-center gap-4">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center animate-scale-in">
              <svg className="w-10 h-10 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">Order Placed!</h2>
            <p className="text-slate-400 text-sm">
              Thank you for your purchase. You&apos;ll receive a confirmation email shortly at{' '}
              <span className="text-brand-400">{form.email}</span>.
            </p>
            <div className="bg-surface-elevated rounded-xl px-6 py-3 border border-surface-border w-full">
              <p className="text-slate-500 text-xs">Order Total</p>
              <p className="text-white font-bold text-xl">{formatPrice(total)}</p>
            </div>
            <button onClick={handleClose} className="btn-primary w-full mt-2">Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between p-5 border-b border-surface-border">
              <h2 className="font-display text-lg font-bold text-white">Checkout</h2>
              <button onClick={handleClose} className="p-2 rounded-lg hover:bg-surface-elevated text-slate-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Personal Info */}
              <div>
                <h3 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center font-bold">1</span>
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  <InputField label="Full Name" field="name" placeholder="John Doe" form={form}
                    errors={errors}
                    handleInput={handleInput} />
                  <InputField label="Email" field="email" placeholder="john@example.com" type="email" form={form}
                    errors={errors}
                    handleInput={handleInput} />
                  <InputField label="Phone" field="phone" placeholder="+1 (555) 000-0000" form={form}
                    errors={errors}
                    handleInput={handleInput} />
                </div>
              </div>

              {/* Shipping */}
              <div>
                <h3 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center font-bold">2</span>
                  Shipping Address
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  <InputField label="Street Address" field="address" placeholder="123 Main St" form={form}
                    errors={errors}
                    handleInput={handleInput} />
                  <div className="grid grid-cols-2 gap-3">
                    <InputField label="City" field="city" placeholder="New York" form={form}
                      errors={errors}
                      handleInput={handleInput} />
                    <InputField label="ZIP Code" field="zip" placeholder="10001" form={form}
                      errors={errors}
                      handleInput={handleInput} />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div>
                <h3 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center font-bold">3</span>
                  Payment Details
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  <InputField label="Card Number" field="cardNumber" placeholder="1234 5678 9012 3456" form={form}
                    errors={errors}
                    handleInput={handleInput} />
                  <div className="grid grid-cols-2 gap-3">
                    <InputField label="Expiry" field="expiry" placeholder="MM/YY" form={form}
                      errors={errors}
                      handleInput={handleInput} />
                    <InputField label="CVV" field="cvv" placeholder="123" form={form}
                      errors={errors}
                      handleInput={handleInput} />
                  </div>
                </div>
              </div>

              {/* Total */}
              <div className="bg-surface-elevated rounded-xl p-4 border border-surface-border">
                <div className="flex justify-between text-white font-bold">
                  <span>Total</span>
                  <span className="gradient-text">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing…
                  </>
                ) : `Place Order · ${formatPrice(total)}`}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}


function InputField({ label, field, placeholder, type = 'text', form, handleInput, errors }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5">{label}</label>
      <input
        type={type}
        value={form[field]}
        onChange={handleInput(field)}
        placeholder={placeholder}
        className={`input text-sm ${errors[field] ? 'border-red-500 focus:border-red-500' : ''}`}
      />
      {errors[field] && <p className="text-red-400 text-xs mt-1">{errors[field]}</p>}
    </div>
  );
}
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { formatMoney } from '@/lib/data';

const COUPONS: Record<string, number> = { TECH10: 10, SAVE20: 20, NEWUSER: 15 };

export default function CartPage() {
  const { items, removeItem, updateQty, total, itemCount } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [applied, setApplied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const applyCoupon = (code: string) => {
    const c = code.toUpperCase().trim();
    if (COUPONS[c]) {
      setApplied(c); setCouponInput(c);
      setMsg(`✅ ${COUPONS[c]}% discount applied!`);
    } else {
      setMsg('❌ Invalid coupon code');
    }
  };

  const discount  = applied ? Math.floor(total * COUPONS[applied] / 100) : 0;
  const shipping  = total > 5000 ? 0 : 999;
  const grandTotal = total - discount + shipping;

  return (
    <div className="px-8 pt-12 pb-24 max-w-7xl mx-auto">
      <h1 className="font-orbitron text-5xl mb-10 gradient-text">Your Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-24 text-muted">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="font-orbitron text-3xl mb-4 text-text">Your cart is empty</h2>
          <p className="text-xl mb-10">Looks like you haven&apos;t added anything yet.</p>
          <Link href="/collections/all" className="btn btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-10">

          <div className="card p-8 space-y-0 divide-y divide-white/5">
            {items.map(item => (
              <div key={item.variantId}
                className="grid grid-cols-[100px_1fr_auto] gap-6 items-center py-6">
                <Link href={`/products/${item.productId}`} className="rounded-xl overflow-hidden block">
                  <img src={item.image} alt={item.title} className="w-full h-24 object-cover" />
                </Link>
                <div>
                  <p className="font-orbitron text-base mb-1">{item.title}</p>
                  <p className="text-muted text-sm mb-3">{item.variantTitle}</p>
                  <p className="text-primary text-2xl font-bold">{formatMoney(item.price * item.quantity)}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <button className="qty-btn" onClick={() => updateQty(item.variantId, item.quantity - 1)}>−</button>
                    <span className="font-bold text-lg w-6 text-center">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.variantId, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.variantId)}
                  className="text-muted hover:text-accent transition-colors text-2xl bg-none border-none cursor-pointer p-2"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6 xl:sticky xl:top-40 self-start">

            <div className="card p-8">
              <h3 className="font-orbitron text-lg text-primary mb-5">🎁 Apply Coupon</h3>
              <div className="flex gap-3 mb-3">
                <input
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value)}
                  placeholder="Enter coupon code"
                  className="flex-1 !py-3 !px-4"
                  onKeyDown={e => e.key === 'Enter' && applyCoupon(couponInput)}
                />
                <button
                  onClick={() => applyCoupon(couponInput)}
                  className="btn btn-primary !rounded-xl !px-5 !py-3 !text-base"
                >
                  Apply
                </button>
              </div>
              {msg && (
                <p className={`text-sm mb-4 ${applied ? 'text-primary' : 'text-accent'}`}>{msg}</p>
              )}
              <div className="border-t border-white/5 pt-5">
                <p className="text-muted text-xs mb-3 uppercase tracking-wide">Available codes:</p>
                <div className="flex flex-col gap-2">
                  {Object.entries(COUPONS).map(([code, pct]) => (
                    <button
                      key={code}
                      onClick={() => applyCoupon(code)}
                      className="text-left px-4 py-3 rounded-xl bg-dark-light border border-dashed
                                 border-primary/30 text-sm cursor-pointer transition-all duration-200
                                 hover:border-primary hover:translate-x-1"
                    >
                      <strong className="text-primary">{code}</strong>
                      <span className="text-muted"> — {pct}% off</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="card p-8">
              <h3 className="font-orbitron text-lg text-primary mb-6">Order Summary</h3>
              <div className="space-y-3 divide-y divide-white/5">
                <div className="flex justify-between py-2 text-muted">
                  <span>Subtotal ({itemCount} items)</span>
                  <span>{formatMoney(total)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between py-2 text-muted">
                    <span>Discount ({COUPONS[applied!]}%)</span>
                    <span className="text-primary">−{formatMoney(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between py-2 text-muted">
                  <span>Shipping</span>
                  <span>{shipping === 0
                    ? <span className="text-primary font-semibold">FREE</span>
                    : formatMoney(shipping)}
                  </span>
                </div>
                <div className="flex justify-between pt-4 text-2xl font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formatMoney(grandTotal)}</span>
                </div>
              </div>
            </div>

            <button className="btn btn-primary w-full text-lg">Proceed to Checkout →</button>
            <Link href="/collections/all" className="btn btn-secondary w-full block text-center">
              Continue Shopping
            </Link>

            <div className="flex justify-center gap-6 text-muted text-sm pt-2">
              <span>🔒 Secure</span><span>🚀 Fast Ship</span><span>↩️ Easy Returns</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

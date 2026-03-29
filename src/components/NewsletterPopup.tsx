'use client';
import { useState, useEffect } from 'react';

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('newsletterShown')) return;
    if (window.location.pathname.includes('/cart')) return;
    const t = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(t);
  }, []);

  const close = () => { setVisible(false); localStorage.setItem('newsletterShown', 'true'); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(close, 2200);
  };

  if (!visible) return null;

  return (
    <div className="nl-overlay" onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="nl-box">
        <button onClick={close}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-none border-none
                     text-text text-3xl cursor-pointer flex items-center justify-center
                     hover:bg-primary hover:text-dark transition-all">
          ×
        </button>
        {submitted ? (
          <>
            <p className="text-5xl mb-4">🎉</p>
            <h3 className="font-orbitron text-2xl mb-3 text-primary">Welcome!</h3>
            <p className="text-muted">Your 10% code is on its way to your inbox.</p>
          </>
        ) : (
          <>
            <p className="text-4xl mb-4">📧</p>
            <h3 className="font-orbitron text-2xl mb-3">Subscribe & Save 10%</h3>
            <p className="text-muted mb-2">Get exclusive deals and updates delivered to your inbox!</p>
            <form onSubmit={submit} className="flex gap-4 mt-6 items-center">
              <input type="email" placeholder="Enter your email" value={email}
                onChange={e => setEmail(e.target.value)} required className="flex-1" />
              <button type="submit" className="btn btn-primary whitespace-nowrap">Subscribe</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

'use client';
import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  if (done) return (
    <p className="text-primary text-xl">🎉 You&apos;re subscribed! Check your inbox for your 10% code.</p>
  );

  return (
    <form onSubmit={e => { e.preventDefault(); setDone(true); }}
      className="flex gap-4 max-w-xl mx-auto flex-wrap justify-center">
      <input
        type="email"
        placeholder="Enter your email address"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        className="flex-1 min-w-[200px]"
      />
      <button type="submit" className="btn btn-primary whitespace-nowrap">Subscribe</button>
    </form>
  );
}

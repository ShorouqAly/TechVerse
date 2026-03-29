'use client';
import { useState } from 'react';
import { PageHero } from '../_shared';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero title="Contact Us" subtitle="We're here 24/7 to help with anything you need." />

      <section className="section">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

          <div>
            <h2 className="font-orbitron text-3xl text-primary mb-8">Get in Touch</h2>
            <div className="space-y-7">
              {[
                ['📍', 'Address',  '123 Tech Street, Silicon Valley, CA 94025'],
                ['📞', 'Phone',    '+1 (555) 123-4567'],
                ['✉️', 'Email',    'support@techverse.com'],
                ['🕐', 'Hours',    '24/7 Support — always available'],
              ].map(([icon, label, val]) => (
                <div key={label} className="flex gap-5 items-start">
                  <span className="text-3xl flex-shrink-0">{icon}</span>
                  <div>
                    <div className="font-bold text-primary mb-1">{label}</div>
                    <div className="text-muted">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {sent ? (
              <div className="card p-12 text-center">
                <div className="text-7xl mb-5">✅</div>
                <h3 className="font-orbitron text-2xl text-primary mb-3">Message Sent!</h3>
                <p className="text-muted">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form
                onSubmit={e => { e.preventDefault(); setSent(true); }}
                className="card p-10 flex flex-col gap-5"
              >
                <h3 className="font-orbitron text-2xl text-primary">Send a Message</h3>
                <div className="grid grid-cols-2 gap-5">
                  <input placeholder="Your Name" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })} required />
                  <input type="email" placeholder="Email Address" value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })} required />
                </div>
                <input placeholder="Subject" value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })} required />
                <textarea
                  placeholder="Your message..."
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className="resize-y"
                  required
                />
                <button type="submit" className="btn btn-primary w-full">Send Message 🚀</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

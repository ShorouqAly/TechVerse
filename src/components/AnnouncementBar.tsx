'use client';
import { useState, useEffect } from 'react';

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (localStorage.getItem('announcementClosed') === 'true') setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 w-full z-[10001] py-2 px-8 text-[#0a0e27] text-sm font-semibold shadow-md"
      style={{ background: 'linear-gradient(135deg,#00ff88,#00d4ff)' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-8 flex-wrap relative">
        <span>🚀 Free Shipping on Orders Over $50!</span>
        <span className="hidden sm:inline">🎁 Use Code: <strong>TECH10</strong> for 10% Off</span>
        <span className="hidden md:inline">⚡ Flash Sale – Limited Time Only!</span>
        <button
          onClick={() => { setVisible(false); localStorage.setItem('announcementClosed', 'true'); }}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full
                     bg-black/30 text-white border-none text-base leading-none cursor-pointer
                     hover:bg-black/50 transition-colors flex items-center justify-center"
        >×</button>
      </div>
    </div>
  );
}

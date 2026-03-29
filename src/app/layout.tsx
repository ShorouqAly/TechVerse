import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/lib/cart';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnnouncementBar from '@/components/AnnouncementBar';
import NewsletterPopup from '@/components/NewsletterPopup';

export const metadata: Metadata = {
  title: 'TechVerse – Premium Electronics',
  description: 'Your trusted destination for premium electronics. Cutting-edge technology at your fingertips.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <div className="bg-animation" />
          <AnnouncementBar />
          <Header />
          <main className="pt-[136px]">
            {children}
          </main>
          <Footer />
          <NewsletterPopup />
        </CartProvider>
      </body>
    </html>
  );
}

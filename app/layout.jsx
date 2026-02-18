import './globals.css';
import { Inter } from "next/font/google"
import StoreProvider from '@/components/StoreProvider';
import Navbar from '@/components/layout/Navbar';
import NotificationToast from '@/components/ui/NotificationToast';
import CheckoutModal from '@/components/cart/CheckoutModal';

const interClassName = Inter({
  subsets: ['latin'],
  display: "swap"
})

export const metadata = {
  title: 'LuxeShop — Premium E-Commerce',
  description: 'Discover premium products at unbeatable prices',
  keywords: 'ecommerce, shopping, premium, luxury',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${interClassName.className} min-h-screen bg-surface font-body`}>
        <StoreProvider>
          <Navbar />
          <main className="pt-16">{children}</main>
          <NotificationToast />
          <CheckoutModal />
        </StoreProvider>
      </body>
    </html>
  );
}

'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { usePathname } from 'next/navigation';

export default function Header() {
  const { totalItems } = useCart();
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-indigo-600">ShopHub</span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link
              href="/"
              className={`${
                isActive('/') ? 'text-indigo-600' : 'text-gray-700'
              } hover:text-indigo-600 transition-colors font-medium`}
            >
              Home
            </Link>
            <Link
              href="/products"
              className={`${
                isActive('/products') ? 'text-indigo-600' : 'text-gray-700'
              } hover:text-indigo-600 transition-colors font-medium`}
            >
              Products
            </Link>
            <Link
              href="/cart"
              className={`${
                isActive('/cart') ? 'text-indigo-600' : 'text-gray-700'
              } hover:text-indigo-600 transition-colors font-medium relative`}
            >
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>

          <div className="md:hidden">
            <Link
              href="/cart"
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium relative inline-block"
            >
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        <nav className="md:hidden pb-4 flex space-x-6">
          <Link
            href="/"
            className={`${
              isActive('/') ? 'text-indigo-600' : 'text-gray-700'
            } hover:text-indigo-600 transition-colors font-medium`}
          >
            Home
          </Link>
          <Link
            href="/products"
            className={`${
              isActive('/products') ? 'text-indigo-600' : 'text-gray-700'
            } hover:text-indigo-600 transition-colors font-medium`}
          >
            Products
          </Link>
        </nav>
      </div>
    </header>
  );
}

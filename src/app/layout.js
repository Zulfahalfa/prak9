// src/app/layout.js
'use client'

import './globals.css'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function RootLayout({ children }) {
  const pathname = usePathname()

  // Fungsi untuk mengecek apakah link aktif
  const isActive = (path) => {
    if (path === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(path)
  }

  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-900">
        <nav className="p-4 bg-white shadow-md flex gap-4">
          <Link 
            href="/" 
            className={`font-bold hover:text-blue-500 ${
              isActive('/') && pathname === '/' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-blue-600'
            }`}
          >
            Home
          </Link>
          
          <Link 
            href="/blog"
            className={`hover:text-blue-500 ${
              isActive('/blog') 
                ? 'text-blue-600 border-b-2 border-blue-600 font-semibold' 
                : 'text-blue-500'
            }`}
          >
            Blog
          </Link>
          
          <Link 
            href="/about"
            className={`hover:text-blue-500 ${
              isActive('/about') 
                ? 'text-blue-600 border-b-2 border-blue-600 font-semibold' 
                : 'text-blue-500'
            }`}
          >
            About
          </Link>
        </nav>

        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  )
}
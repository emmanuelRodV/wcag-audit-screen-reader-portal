'use client'

import React from 'react'
import Link from 'next/link'

interface NavMenuProps { variant?: 'good' | 'bad' }

export const NavigationMenuPattern: React.FC<NavMenuProps> = ({ variant = 'good' }) => {
  if (variant === 'bad') {
    // Non-semantic links, no landmark or skip link
    return (
      <nav className="flex space-x-4 bg-gray-100 p-2 rounded">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>
    )
  }

  // Accessible implementation
  return (
    <nav aria-label="Main" className="bg-blue-600 text-white p-3 rounded flex items-center space-x-4">
      {/* Skip link becomes visible on keyboard focus */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-black text-white p-2 rounded"
      >
        Skip to content
      </a>
      <ul className="flex space-x-4">
        {[
          { href: '/', label: 'Home' },
          { href: '/about', label: 'About' },
          { href: '/contact', label: 'Contact' },
        ].map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
} 
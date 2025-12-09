'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, LogOut, User, LogIn } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function Navbar() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  const studentLinks = [
    { href: '/student/dashboard', label: 'Dashboard' },
    { href: '/student/courses', label: 'Course Registration' },
    { href: '/student/resit', label: 'Resit Registration' },
    { href: '/student/hostel', label: 'hostel Registration' },
    { href: '/student/fees', label: 'Fee Payment Status' },
    { href: '/student/results', label: 'Results' },
    { href: '/student/graduation', label: 'Graduation List' },
  ]

  const lecturerLinks = [
    { href: '/lecturer/dashboard', label: 'Dashboard' },
    { href: '/lecturer/upload-results', label: 'Upload Results' },
  ]

  const links = user?.type === 'student' ? studentLinks : user?.type === 'lecturer' ? lecturerLinks : []
  const isLoginPage = pathname === '/login'

  const isActive = (href: string) => pathname === href

  const handleLogout = () => {
    logout()
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="relative h-16 w-16">
                <Image
                  src="/logo-regent-sub.png"
                  alt="Regent University Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-regent-red">
                  Regent University
                </h1>
                <p className="text-xs text-gray-600">
                  College of Science and Technology
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? user?.type === 'student' 
                      ? 'bg-regent-red text-white'
                      : 'bg-regent-gold text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user?.isAuthenticated ? (
              <div className="flex items-center space-x-4 ml-4 pl-4 border-l">
                <span className="text-sm text-gray-700 flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-regent-red transition-colors flex items-center space-x-1"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            ) : !isLoginPage ? (
              <Link
                href="/login"
                className="ml-4 px-4 py-2 bg-regent-red text-white rounded-md text-sm font-medium hover:bg-red-700 transition-colors flex items-center space-x-2"
              >
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Link>
            ) : null}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.href)
                    ? user?.type === 'student'
                      ? 'bg-regent-red text-white'
                      : 'bg-regent-gold text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {user?.isAuthenticated ? (
              <div className="pt-4 border-t mt-2">
                <div className="px-3 py-2 text-sm text-gray-700 flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  {user.name}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </button>
              </div>
            ) : !isLoginPage ? (
              <Link
                href="/login"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100 rounded-md flex items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <LogIn className="h-4 w-4 mr-2" />
                Login
              </Link>
            ) : null}
          </div>
        </div>
      )}
    </nav>
  )
}

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X,Building2, GraduationCap, Info, Phone, LogIn } from 'lucide-react';
import { usePathname } from 'next/navigation';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'For Business', href: '/common/business', icon: Building2 },
    { name: 'For Institutes', href: '/common/institute', icon: GraduationCap },
    { name: 'About', href: '/common/about', icon: Info },
    { name: 'Contact', href: '/common/contact', icon: Phone },
  ];
  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              CareerBox
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-1 px-3 py-2 text-sm font-medium rounded-full transition-all duration-200
                  ${pathname === item.href 
                    ? 'text-purple-600 bg-purple-50' 
                    : 'text-blue-500 hover:text-purple-600 hover:bg-purple-50'
                  }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            ))}

            {/* Community & Login Buttons */}
            <div className="flex items-center space-x-4">
              <Link
                href="https://chat.whatsapp.com/your-community-link"
                target="_blank"
                className="px-4 py-2 text-sm font-medium text-white bg-green-500 rounded-full hover:bg-green-600 transition-colors duration-200 flex items-center space-x-1"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.964 9.964 0 001.333 4.993L2 22l5.233-1.237a9.994 9.994 0 004.779 1.217h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.669-1.037-5.176-2.922-7.062A9.935 9.935 0 0012.012 2zm-.004 2c2.09 0 4.055.815 5.53 2.293a7.935 7.935 0 012.337 5.651c-.001 4.4-3.579 7.978-7.98 7.978a7.92 7.92 0 01-3.817-.972l-.673-.367-.745.175-1.968.465.48-1.785.217-.8-.403-.69a7.964 7.964 0 01-1.067-3.992C4.002 7.558 7.58 4 11.98 4z"/>
                </svg>
                <span>Community</span>
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors duration-200"
              >
                <LogIn className="w-4 h-4 mr-1" />
                <span>Login</span>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div

              className="md:hidden overflow-hidden bg-white border-t border-gray-100"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-base font-medium
                      ${pathname === item.href
                        ? 'text-purple-600 bg-purple-50'
                        : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50'
                      }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                ))}

                {/* Mobile Community & Login Buttons */}
                <div className="space-y-2 pt-2">
                  <Link
                    href="https://chat.whatsapp.com/your-community-link"
                    target="_blank"
                    className="flex items-center space-x-2 px-3 py-2 w-full text-white bg-green-500 rounded-lg hover:bg-green-600 transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.964 9.964 0 001.333 4.993L2 22l5.233-1.237a9.994 9.994 0 004.779 1.217h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.669-1.037-5.176-2.922-7.062A9.935 9.935 0 0012.012 2zm-.004 2c2.09 0 4.055.815 5.53 2.293a7.935 7.935 0 012.337 5.651c-.001 4.4-3.579 7.978-7.98 7.978a7.92 7.92 0 01-3.817-.972l-.673-.367-.745.175-1.968.465.48-1.785.217-.8-.403-.69a7.964 7.964 0 01-1.067-3.992C4.002 7.558 7.58 4 11.98 4z"/>
                    </svg>
                    <span>Join Community</span>
                  </Link>

                  <Link
                    href="/"
                    className="flex items-center space-x-2 px-3 py-2 w-full text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <LogIn className="w-5 h-5" />
                    <span>Login</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;

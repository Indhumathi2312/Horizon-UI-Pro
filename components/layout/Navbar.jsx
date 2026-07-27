'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import Container from '../common/Container';
import { navLinks, rightNavItems } from '@/data/navigation';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileDropdown = (name) => {
    setMobileDropdownOpen((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-2xl border-b border-slate-200/80 py-3.5 shadow-md shadow-slate-900/5'
          : 'bg-transparent py-4 border-b border-white/5'
      }`}
    >
      <Container className="flex items-center justify-between">
        {/* Left: Brand Logo & PRO Badge */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 transition-transform group-hover:scale-105">
            <Image
              src="/images/logos/horizon-logo.svg"
              alt="Horizon UI Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span
            className={`text-xl font-extrabold tracking-tight flex items-center gap-2 transition-colors duration-300 ${
              isScrolled ? 'text-navy-900' : 'text-white'
            }`}
          >
            HorizonUI
          </span>
          <span className="bg-[#7551FF] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider shadow-sm ml-0.5">
            PRO
          </span>
        </Link>

        {/* Center: Desktop Navigation Links with Dropdowns */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.name)}
              onMouseLeave={() => link.hasDropdown && setActiveDropdown(null)}
            >
              {link.hasDropdown ? (
                <button
                  onClick={() =>
                    setActiveDropdown(activeDropdown === link.name ? null : link.name)
                  }
                  className={`flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer py-1 ${
                    isScrolled
                      ? 'text-navy-900 hover:text-brand-500'
                      : 'text-horizonGray-200 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      activeDropdown === link.name ? 'rotate-180' : ''
                    } ${isScrolled ? 'text-navy-700' : 'text-horizonGray-400'}`}
                  />
                </button>
              ) : (
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors py-1 block ${
                    isScrolled
                      ? 'text-navy-900 hover:text-brand-500'
                      : 'text-horizonGray-200 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              )}

              {/* Hover / Click Dropdown Menu */}
              <AnimatePresence>
                {link.hasDropdown && activeDropdown === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute top-full left-0 mt-2 w-56 rounded-2xl p-2 border shadow-2xl z-50 backdrop-blur-2xl ${
                      isScrolled
                        ? 'bg-white/95 border-slate-200 text-navy-900'
                        : 'bg-navy-800/95 border-white/10 text-white'
                    }`}
                  >
                    {link.dropdownItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          isScrolled
                            ? 'text-navy-800 hover:text-brand-500 hover:bg-slate-100'
                            : 'text-horizonGray-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <span>{item.name}</span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Right: Actions (Live Preview & Get started with PRO button) */}
        <div className="hidden lg:flex items-center gap-6">
          <Link
            href={rightNavItems.livePreview.href}
            className={`text-sm font-medium transition-colors ${
              isScrolled
                ? 'text-navy-900 hover:text-brand-500'
                : 'text-horizonGray-200 hover:text-white'
            }`}
          >
            {rightNavItems.livePreview.name}
          </Link>

          <Link
            href={rightNavItems.cta.href}
            className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full border text-sm font-semibold transition-all duration-300 shadow-sm cursor-pointer ${
              isScrolled
                ? 'border-navy-900/20 hover:border-brand-500 text-navy-900 hover:text-brand-500 bg-transparent hover:bg-navy-900/5'
                : 'border-white/20 hover:border-brand-400 text-white bg-transparent hover:bg-white/5'
            }`}
          >
            <span>{rightNavItems.cta.name}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 rounded-xl border transition-colors ${
            isScrolled
              ? 'bg-white text-navy-900 border-slate-200'
              : 'bg-navy-800 text-horizonGray-300 border-white/10'
          }`}
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </Container>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden border-b px-4 pt-4 pb-6 mt-3 backdrop-blur-2xl ${
              isScrolled
                ? 'bg-white/95 text-navy-900 border-slate-200'
                : 'bg-navy-900/95 text-white border-white/10'
            }`}
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.hasDropdown ? (
                    <div>
                      <button
                        onClick={() => toggleMobileDropdown(link.name)}
                        className={`w-full flex items-center justify-between px-4 py-3 text-base font-medium rounded-xl transition-all ${
                          isScrolled
                            ? 'text-navy-900 hover:bg-slate-100'
                            : 'text-horizonGray-200 hover:bg-navy-800 hover:text-white'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileDropdownOpen[link.name] ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {mobileDropdownOpen[link.name] && (
                        <div className="pl-6 space-y-1 my-1">
                          {link.dropdownItems.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 text-sm rounded-lg ${
                                isScrolled
                                  ? 'text-slate-600 hover:text-navy-900 hover:bg-slate-100'
                                  : 'text-horizonGray-400 hover:text-white hover:bg-navy-800'
                              }`}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-4 py-3 text-base font-medium rounded-xl transition-all ${
                        isScrolled
                          ? 'text-navy-900 hover:bg-slate-100'
                          : 'text-horizonGray-200 hover:bg-navy-800 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}

              <div
                className={`pt-4 border-t space-y-3 ${
                  isScrolled ? 'border-slate-200' : 'border-white/10'
                }`}
              >
                <Link
                  href={rightNavItems.livePreview.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 text-center text-sm font-medium ${
                    isScrolled ? 'text-navy-900' : 'text-horizonGray-300 hover:text-white'
                  }`}
                >
                  {rightNavItems.livePreview.name}
                </Link>

                <Link
                  href={rightNavItems.cta.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border border-white/20 bg-brand-500 text-white text-sm font-semibold shadow-brand-glow text-center"
                >
                  <span>{rightNavItems.cta.name}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

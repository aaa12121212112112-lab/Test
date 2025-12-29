// components/layout/Header.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone, ChevronDown, Mail } from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { 
    name: 'Products', 
    href: '/products',
    submenu: [
      { name: 'PP Spunbond Fabric', href: '/products/pp-spunbond' },
      { name: 'Medical Fabrics', href: '/products/medical' },
      { name: 'Hygiene Fabrics', href: '/products/hygiene' },
      { name: 'Packaging Bags', href: '/products/packaging' },
      { name: 'Laminated Fabrics', href: '/products/laminated' },
    ]
  },
  { 
    name: 'Applications', 
    href: '/applications',
    submenu: [
      { name: 'Medical Applications', href: '/applications/medical' },
      { name: 'Hygiene Applications', href: '/applications/hygiene' },
      { name: 'Packaging Applications', href: '/applications/packaging' },
    ]
  },
  { name: 'Contact', href: '/contact-us' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDropdownToggle = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <>
      {/* Header */}
      <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm' 
          : 'bg-white/90 backdrop-blur-sm border-b border-gray-100'
      }`}>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            
            {/* Logo */}
            <div className="flex lg:flex-1">
              <Link href="/" className="flex items-center gap-3 group" onClick={closeAllMenus}>
                <div className="relative h-10 w-10">
                  <Image
                    src="/images/logo.png"
                    alt="SITA TEXTILES Logo"
                    fill
                    className="object-contain"
                    sizes="40px"
                    priority
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-light tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
                    SITA TEXTILES
                  </span>
                  <span className="text-xs font-medium text-blue-600 tracking-wide">
                    Non-Woven Excellence
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex lg:gap-8">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors py-2 px-1 relative group"
                    >
                      {item.name}
                      {item.submenu && (
                        <ChevronDown className="ml-1 h-4 w-4 inline-block transition-transform group-hover:rotate-180" />
                      )}
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                    </Link>
                  </div>
                  
                  {/* Desktop Dropdown */}
                  {item.submenu && (
                    <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                      <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-2">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-200 hover:pl-6"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-6">
              <div className="flex items-center gap-4">
                <a
                  href="tel:+918901212113"
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors group"
                >
                  <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <Phone className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-500">Call Us</div>
                    <div className="font-medium">+91 89012 12113</div>
                  </div>
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl font-medium text-sm"
                >
                  <Mail className="h-4 w-4" />
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden">
              <button
                type="button"
                className="p-2 text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 z-50 lg:hidden bg-black/20 backdrop-blur-sm"
            onClick={closeAllMenus}
          />
        )}

        {/* Mobile Menu Panel */}
        <div className={`lg:hidden fixed inset-y-0 right-0 z-50 w-full max-w-sm transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col h-full bg-white shadow-2xl">
            {/* Mobile Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <Link href="/" className="flex items-center gap-3" onClick={closeAllMenus}>
                <div className="relative h-10 w-10">
                  <Image
                    src="/images/logo.png"
                    alt="SITA TEXTILES Logo"
                    fill
                    className="object-contain"
                    sizes="40px"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-light text-gray-900">SITA TEXTILES</span>
                  <span className="text-xs font-medium text-blue-600">Non-Woven Excellence</span>
                </div>
              </Link>
              <button
                type="button"
                className="p-2 text-gray-700 hover:text-blue-600 transition-colors"
                onClick={closeAllMenus}
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Mobile Navigation */}
            <div className="flex-1 overflow-y-auto p-6">
              <nav className="space-y-1">
                {navigation.map((item) => (
                  <div key={item.name} className="border-b border-gray-100 last:border-0">
                    <div className="flex flex-col">
                      {item.submenu ? (
                        <>
                          <button
                            onClick={() => handleDropdownToggle(item.name)}
                            className="flex items-center justify-between w-full py-4 text-left text-gray-900 hover:text-blue-600 transition-colors"
                          >
                            <span className="font-medium">{item.name}</span>
                            <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
                              activeDropdown === item.name ? 'rotate-180' : ''
                            }`} />
                          </button>
                          <div className={`overflow-hidden transition-all duration-200 ${
                            activeDropdown === item.name ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                          }`}>
                            <div className="pb-4 pl-4 space-y-2">
                              {item.submenu.map((subItem) => (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  className="block py-2 text-gray-600 hover:text-blue-600 transition-colors"
                                  onClick={closeAllMenus}
                                >
                                  {subItem.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          className="py-4 text-gray-900 hover:text-blue-600 transition-colors font-medium"
                          onClick={closeAllMenus}
                        >
                          {item.name}
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </nav>

              {/* Mobile Contact Info */}
              <div className="mt-8 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl">
                <div className="space-y-4">
                  <a
                    href="tel:+918901212113"
                    className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
                    onClick={closeAllMenus}
                  >
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Call Us</div>
                      <div className="font-medium text-gray-900">+91 89012 12113</div>
                    </div>
                  </a>
                  <Link
                    href="/contact-us"
                    className="block w-full py-3 text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium shadow-lg"
                    onClick={closeAllMenus}
                  >
                    Request Free Quote
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile Footer */}
            <div className="p-6 border-t border-gray-100">
              <div className="text-center text-sm text-gray-500">
                <div className="font-medium text-gray-900 mb-1">SITA TEXTILES</div>
                <div>Premium Non-Woven Manufacturer</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-20" />
    </>
  );
}
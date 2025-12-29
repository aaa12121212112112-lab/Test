// components/layout/Footer.tsx - Minimalist Version
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="relative h-12 w-12 mb-4">
                <Image
                  src="/images/logo.png"
                  alt="SITA TEXTILES Logo"
                  fill
                  className="object-contain"
                  sizes="48px"
                />
              </div>
              <div className="text-xl font-light text-gray-900">SITA TEXTILES</div>
              <div className="text-sm text-blue-600 font-medium">Non-Woven Manufacturer</div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Precision engineered non-woven fabrics for medical, hygiene, and packaging applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6">Products</h3>
            <ul className="space-y-3">
              {[
                'PP Spunbond Fabric',
                'Medical Grade Fabrics',
                'Hygiene Fabrics',
                'Packaging Bags',
                'Laminated Fabrics',
              ].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/products#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-gray-500 hover:text-blue-600 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Applications */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6">Applications</h3>
            <ul className="space-y-3">
              {[
                'Medical & PPE',
                'Hygiene Products',
                'Packaging Solutions',
                'Industrial Uses',
                'Specialty Applications',
              ].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/applications#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-gray-500 hover:text-blue-600 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Bhiwani, Haryana</p>
                  <p className="text-xs text-gray-400 mt-1">Industrial Area, Sector 26</p>
                </div>
              </div>
              <a href="tel:+918901212113" className="flex items-center gap-3 text-gray-500 hover:text-blue-600 transition-colors">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+91 89012 12113</span>
              </a>
              <a href="mailto:contact@sitatextiles.com" className="flex items-center gap-3 text-gray-500 hover:text-blue-600 transition-colors">
                <Mail className="h-4 w-4" />
                <span className="text-sm">contact@sitatextiles.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} SITA TEXTILES • GSTIN: 06EUXPK6476B1Z3
            </div>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-gray-600 text-sm transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-gray-600 text-sm transition-colors">
                Terms
              </Link>
              <div className="text-xs text-blue-500 font-medium">
                🇮🇳 Made in India
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
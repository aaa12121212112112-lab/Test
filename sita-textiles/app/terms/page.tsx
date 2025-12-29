// app/terms/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, AlertTriangle, CheckCircle, Scale, Gavel, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service | SITA TEXTILES - Legal Terms & Conditions',
  description: 'Terms and conditions for using SITA TEXTILES website and services. Read our legal terms, conditions, and user agreement.',
  keywords: 'terms of service, terms and conditions, legal terms, user agreement, SITA TEXTILES terms',
};

export default function TermsPage() {
  const termsSections = [
    {
      title: 'Acceptance of Terms',
      icon: CheckCircle,
      content: `By accessing and using the SITA TEXTILES website (www.sitatextiles.com) and our services, 
      you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. 
      If you do not agree with any part of these terms, you must not use our website or services.`
    },
    {
      title: 'Use of Website',
      icon: FileText,
      content: `The content on this website is for general information purposes only. We reserve the right 
      to modify or discontinue any aspect of the website at any time. You agree to use the website only 
      for lawful purposes and in a manner that does not infringe the rights of others.`
    },
    {
      title: 'Product Information',
      icon: AlertTriangle,
      content: `While we strive to provide accurate product information, specifications, and pricing, 
      we do not warrant that product descriptions or other content on this site is accurate, complete, 
      reliable, current, or error-free. All products are subject to availability and prices are subject 
      to change without notice.`
    },
    {
      title: 'Intellectual Property',
      icon: Scale,
      content: `All content on this website, including text, graphics, logos, images, and software, 
      is the property of SITA TEXTILES or its content suppliers and is protected by copyright and 
      intellectual property laws. You may not reproduce, distribute, or create derivative works 
      without our express written permission.`
    },
    {
      title: 'Limitation of Liability',
      icon: Gavel,
      content: `SITA TEXTILES shall not be liable for any direct, indirect, incidental, special, 
      or consequential damages resulting from the use or inability to use our website or services. 
      This includes, but is not limited to, damages for loss of profits, data, or other intangible losses.`
    }
  ];

  const orderingTerms = [
    'All orders are subject to acceptance and availability',
    'Prices are subject to change without prior notice',
    'Minimum order quantities may apply to certain products',
    'Delivery times are estimates and not guaranteed',
    'Payment terms must be agreed upon before order processing',
    'Cancellation policies vary based on order status'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gray-800/30 border border-gray-700/30">
              <FileText className="h-5 w-5 text-gray-300" />
              <span className="text-sm font-medium text-gray-200 tracking-wide">
                LEGAL TERMS & CONDITIONS
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Legal terms and conditions governing your use of SITA TEXTILES website and services
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <div className="mb-12 p-8 rounded-2xl border border-gray-200 bg-white">
              <h2 className="text-2xl font-medium text-gray-900 mb-6">Terms of Service Agreement</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  These Terms of Service ("Terms") govern your access to and use of the SITA TEXTILES 
                  website, products, and services. Please read these Terms carefully before using our website.
                </p>
                <p>
                  By accessing or using our services, you agree to be bound by these Terms. If you are 
                  using our services on behalf of an organization, you represent that you have the authority 
                  to bind that organization to these Terms.
                </p>
                <p className="font-medium text-gray-900">
                  Last Updated: January 1, 2024
                </p>
              </div>
            </div>

            {/* Main Terms Sections */}
            <div className="space-y-8">
              {termsSections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <div key={index} className="p-8 rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-4 mb-6">
                      <Icon className="h-8 w-8 text-blue-600" />
                      <h2 className="text-2xl font-medium text-gray-900">{section.title}</h2>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{section.content}</p>
                  </div>
                );
              })}
            </div>

            {/* Ordering Terms */}
            <div className="mt-12 p-8 rounded-2xl border border-blue-200 bg-blue-50">
              <h2 className="text-2xl font-medium text-gray-900 mb-6">Ordering & Purchase Terms</h2>
              <ul className="space-y-3">
                {orderingTerms.map((term, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{term}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Important Notices */}
            <div className="mt-12 grid md:grid-cols-2 gap-8">
              <div className="p-6 rounded-xl border border-amber-200 bg-amber-50">
                <h3 className="text-xl font-medium text-amber-900 mb-4">⚠️ Important Notice</h3>
                <p className="text-amber-800">
                  These Terms do not constitute a sales agreement. Separate purchase agreements 
                  and terms will govern actual product sales and deliveries.
                </p>
              </div>
              <div className="p-6 rounded-xl border border-emerald-200 bg-emerald-50">
                <h3 className="text-xl font-medium text-emerald-900 mb-4">📞 Contact for Clarifications</h3>
                <p className="text-emerald-800">
                  For any questions regarding these Terms, please contact our legal department 
                  at <strong>legal@sitatextiles.com</strong> or call <strong>+91 89012 12113</strong>.
                </p>
              </div>
            </div>

            {/* Jurisdiction Clause - Emphasis on Bhiwani Court */}
            <div className="mt-12 p-8 rounded-2xl border-2 border-red-300 bg-red-50 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <svg className="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-2xl font-bold text-red-900">Jurisdiction & Governing Law</h2>
              </div>
              
              <div className="space-y-4">
                <p className="text-red-800 font-medium">
                  These Terms of Service shall be governed by and construed in accordance with the laws of India.
                </p>
                
                <div className="p-4 bg-white/50 rounded-lg border border-red-200">
                  <h3 className="text-lg font-bold text-red-900 mb-3">
                    ⚖️ Exclusive Jurisdiction Clause
                  </h3>
                  <p className="text-red-800 mb-3">
                    Any dispute, controversy, or claim arising out of or relating to these Terms of Service, 
                    including the breach, termination, or validity thereof, shall be subject to the 
                    <strong className="text-red-900"> exclusive jurisdiction</strong> of the courts located in 
                    <strong className="text-red-900"> Bhiwani, Haryana</strong>.
                  </p>
                  <div className="flex items-start gap-2 p-3 bg-red-100 rounded border border-red-200">
                    <svg className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-red-900 font-semibold">
                      All legal proceedings, disputes, and claims must be filed and adjudicated 
                      exclusively in the courts of Bhiwani, Haryana. No other court shall have 
                      jurisdiction over any matters related to these Terms.
                    </p>
                  </div>
                </div>
                
                <p className="text-red-700 text-sm">
                  By using our services, you expressly consent to the exclusive jurisdiction of 
                  the courts in Bhiwani, Haryana for any legal proceedings arising from these Terms.
                </p>
              </div>
            </div>

            {/* Changes to Terms */}
            <div className="mt-12 p-8 rounded-2xl border border-gray-200 bg-gray-50">
              <h3 className="text-xl font-medium text-gray-900 mb-4">Updates & Modifications</h3>
              <p className="text-gray-700">
                We reserve the right to modify these Terms at any time. Changes will be effective 
                immediately upon posting on our website. Your continued use of our services after 
                any changes constitutes your acceptance of the new Terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Back Links */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row gap-4">
            <Link 
              href="/privacy-policy" 
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              <Shield className="h-4 w-4" />
              View Privacy Policy
            </Link>
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
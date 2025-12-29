// app/privacy-policy/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield, Lock, Eye, Mail, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | SITA TEXTILES - Non-Woven Fabric Manufacturer',
  description: 'Privacy policy for SITA TEXTILES. Learn how we collect, use, and protect your personal information when you use our services.',
  keywords: 'privacy policy, data protection, confidentiality, SITA TEXTILES privacy',
};

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: 'Information We Collect',
      icon: Eye,
      points: [
        'Personal identification information (name, email address, phone number)',
        'Company details (business name, address, GST number)',
        'Product requirements and specifications',
        'Communication records and correspondence',
        'Website usage data through cookies and analytics'
      ]
    },
    {
      title: 'How We Use Your Information',
      icon: Shield,
      points: [
        'To respond to your inquiries and provide quotations',
        'To process orders and manage deliveries',
        'To improve our products and services',
        'To send important updates and notifications',
        'To comply with legal and regulatory requirements'
      ]
    },
    {
      title: 'Data Protection',
      icon: Lock,
      points: [
        'We implement appropriate security measures to protect your data',
        'Access to personal information is restricted to authorized personnel only',
        'We retain your information only for as long as necessary',
        'Your data is never sold or shared with third parties for marketing purposes',
        'All communications are secured through encryption where applicable'
      ]
    },
    {
      title: 'Your Rights',
      icon: Mail,
      points: [
        'Right to access your personal information',
        'Right to correct inaccurate data',
        'Right to request deletion of your information',
        'Right to withdraw consent for data processing',
        'Right to data portability where applicable'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-900 to-blue-800">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-blue-800/30 border border-blue-700/30">
              <Shield className="h-5 w-5 text-blue-300" />
              <span className="text-sm font-medium text-blue-200 tracking-wide">
                PRIVACY & DATA PROTECTION
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              How we protect and handle your personal information at SITA TEXTILES
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <div className="mb-12">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                At SITA TEXTILES, we are committed to protecting your privacy and ensuring the security 
                of your personal information. This Privacy Policy outlines how we collect, use, disclose, 
                and safeguard your data when you interact with our website and services.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                This policy is effective as of <span className="font-semibold">January 1, 2024</span> and applies 
                to all information collected through our website, communication channels, and business transactions.
              </p>
            </div>

            {/* Policy Sections */}
            <div className="space-y-12">
              {sections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <div key={index} className="p-8 rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex items-center gap-4 mb-6">
                      <Icon className="h-8 w-8 text-blue-600" />
                      <h2 className="text-2xl font-medium text-gray-900">{section.title}</h2>
                    </div>
                    <ul className="space-y-3">
                      {section.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Cookies Policy */}
            <div className="mt-12 p-8 rounded-2xl border border-blue-100 bg-blue-50">
              <h2 className="text-2xl font-medium text-gray-900 mb-6">Cookies & Tracking</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Our website uses cookies to enhance user experience and analyze website traffic. 
                  Cookies are small text files stored on your device that help us understand how you 
                  interact with our website.
                </p>
                <p>
                  You can control cookie settings through your browser preferences. However, disabling 
                  cookies may affect certain website functionalities.
                </p>
                <p className="font-medium">
                  We use cookies for:
                </p>
                <ul className="space-y-2 ml-6">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>Essential website functionality</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>Analytics and performance tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>Improving user experience</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact & Updates */}
            <div className="mt-12 grid md:grid-cols-2 gap-8">
              <div className="p-6 rounded-xl border border-gray-200 bg-white">
                <h3 className="text-xl font-medium text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-gray-500" />
                    <a href="mailto:privacy@sitatextiles.com" className="text-gray-700 hover:text-blue-600">
                      privacy@sitatextiles.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-gray-500" />
                    <a href="tel:+918901212113" className="text-gray-700 hover:text-blue-600">
                      +91 89012 12113
                    </a>
                  </div>
                </div>
              </div>
              <div className="p-6 rounded-xl border border-gray-200 bg-white">
                <h3 className="text-xl font-medium text-gray-900 mb-4">Policy Updates</h3>
                <p className="text-gray-700">
                  We may update this Privacy Policy periodically to reflect changes in our practices 
                  or legal requirements. The updated version will be posted on this page with a revised 
                  effective date.
                </p>
              </div>
            </div>

            {/* Jurisdiction Clause */}
            <div className="mt-12 p-8 rounded-2xl border border-amber-200 bg-amber-50">
              <h3 className="text-xl font-medium text-amber-900 mb-4">📌 Jurisdiction & Governing Law</h3>
              <p className="text-amber-800 mb-4">
                This Privacy Policy shall be governed by and construed in accordance with the laws of India. 
                Any disputes arising from or in connection with this policy shall be subject to the exclusive 
                jurisdiction of the courts in Bhiwani, Haryana.
              </p>
              <p className="text-amber-800">
                <strong>Important:</strong> All legal proceedings related to this Privacy Policy must be 
                initiated and resolved exclusively in the courts located in Bhiwani, Haryana.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Back Link */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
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
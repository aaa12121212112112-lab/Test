// app/contact-us/page.tsx
import ContactFormWeb3 from '@/components/ContactFormWeb3';
import { Mail, MapPin, Phone, Clock, Shield, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact SITA TEXTILES | Leading Non-Woven Manufacturer in Bhiwani, Haryana',
  description: 'Contact India\'s premier non-woven fabric manufacturer. Request quotes, samples, or custom solutions. Located in Bhiwani, Haryana with global reach.',
  keywords: 'contact non-woven manufacturer, Bhiwani textile company, fabric sample request, custom bag manufacturer, industrial fabrics contact',
  openGraph: {
    title: 'Contact SITA TEXTILES | Get Custom Non-Woven Solutions',
    description: 'Connect with leading non-woven fabric manufacturer for quotes and samples',
    type: 'website',
  },
};

export default function ContactUsPage() {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Primary Email',
      value: 'aaa12121212112112@gmail.com',
      description: 'All form submissions delivered instantly via Web3Forms',
      color: 'text-emerald-600'
    },
    {
      icon: MapPin,
      title: 'Manufacturing Unit',
      value: 'Bhiwani, Haryana',
      description: 'Industrial hub with strategic logistics access',
      color: 'text-blue-600'
    },
    {
      icon: Phone,
      title: 'Business Hours',
      value: 'Mon-Sat: 9:00 AM - 6:00 PM',
      description: 'IST | Quick response guaranteed',
      color: 'text-amber-600'
    },
    {
      icon: Clock,
      title: 'Response Time',
      value: 'Within 24 Hours',
      description: 'For all inquiries and quote requests',
      color: 'text-violet-600'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-b from-white to-gray-50">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05)_0px,transparent_50%)]" />
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-blue-50 border border-blue-100">
              <Mail className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700 tracking-wide">
                CONNECT WITH OUR TEAM
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Let's Create
              <span className="block font-serif italic text-blue-600 mt-2">Together</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Share your requirements with India's premier non-woven fabric manufacturer. 
              Our experts in Bhiwani, Haryana are ready to develop custom solutions for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-gray-200 p-8 lg:p-12">
                <div className="mb-10">
                  <h2 className="text-3xl font-light text-gray-900 mb-4">Share Your Requirements</h2>
                  <p className="text-gray-600">
                    Complete the form below for quotes, samples, or technical consultations.
                  </p>
                </div>
                
                {/* Success Indicator */}
                <div className="mb-8 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-emerald-600" />
                    <div>
                      <div className="font-medium text-emerald-900">Form Delivery Active</div>
                      <div className="text-sm text-emerald-700">
                        All submissions instantly delivered to our team via Web3Forms
                      </div>
                    </div>
                  </div>
                </div>

                <ContactFormWeb3 />
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Cards */}
              <div className="space-y-6">
                <h3 className="text-xl font-medium text-gray-900">Direct Contact</h3>
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <div key={info.title} className="p-6 rounded-xl border border-gray-200 hover:border-blue-200 transition-colors">
                      <div className="flex items-center gap-4 mb-3">
                        <Icon className={`h-6 w-6 ${info.color}`} />
                        <div className="font-medium text-gray-900">{info.title}</div>
                      </div>
                      <div className="text-lg font-medium text-gray-800 mb-1">{info.value}</div>
                      <div className="text-sm text-gray-500">{info.description}</div>
                    </div>
                  );
                })}
              </div>

              {/* Trust Indicators */}
              <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <div className="font-medium text-blue-900">Trust & Reliability</div>
                </div>
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <span>Certified Manufacturing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <span>Make in India Commitment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <span>Quick Sample Dispatch</span>
                  </div>
                </div>
              </div>

              {/* Direct Email CTA */}
              <div className="p-6 rounded-xl border-2 border-blue-200 bg-white">
                <h4 className="font-medium text-gray-900 mb-3">Prefer Direct Email?</h4>
                <a 
                  href="mailto:aaa12121212112112@gmail.com?subject=SITA TEXTILES Inquiry&body=Hello, I'm interested in your non-woven fabric solutions."
                  className="inline-flex items-center justify-center gap-3 w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium"
                >
                  <Mail className="h-4 w-4" />
                  Email Our Team
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Test Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-gray-300" />
                <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Testing</span>
                <div className="h-px w-8 bg-gray-300" />
              </div>
              <h2 className="text-3xl font-light text-gray-900 mb-4">
                Verify Our Response System
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Test our contact form with sample data to experience our responsive communication
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Test Data */}
              <div className="p-8 rounded-2xl border border-gray-200 bg-white">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Test Information</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Name', value: 'Test Inquiry' },
                    { label: 'Email', value: 'test@example.com' },
                    { label: 'Subject', value: 'Sample Request' },
                    { label: 'Message', value: 'Testing contact form response time' }
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                      <span className="text-gray-600">{item.label}</span>
                      <code className="text-gray-900 bg-gray-50 px-3 py-1 rounded text-sm">{item.value}</code>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expected Results */}
              <div className="p-8 rounded-2xl border border-gray-200 bg-white">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Immediate Response</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Success Confirmation</div>
                      <div className="text-sm text-gray-500">Instant on-screen confirmation</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <Mail className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Email Delivery</div>
                      <div className="text-sm text-gray-500">Received within seconds via Web3Forms</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
                      <Clock className="h-4 w-4 text-amber-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Team Response</div>
                      <div className="text-sm text-gray-500">Our team follows up within 24 hours</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
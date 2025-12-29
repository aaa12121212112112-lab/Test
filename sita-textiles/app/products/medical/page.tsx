// app/products/medical/page.tsx
import { 
  Shield, 
  Thermometer, 
  Droplets, 
  Wind, 
  Zap, 
  CheckCircle,
  Sparkles,
  ChevronRight 
} from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Medical Grade Non-Woven Fabrics | PPE, Surgical Gowns & Medical Textiles',
  description: 'ISO-certified medical grade non-woven fabrics for PPE, surgical gowns, face masks, drapes. Fluid resistant, breathable fabrics for healthcare.',
  keywords: 'medical non-woven fabric, PPE fabric, surgical gown material, face mask fabric, medical disposable fabric',
  openGraph: {
    title: 'Medical Grade Fabrics | Healthcare Textiles',
    description: 'Medical grade non-woven fabrics for healthcare applications',
    type: 'website',
  },
};

export default function MedicalProductsPage() {
  const medicalProducts = [
    {
      category: 'PPE & Protective Wear',
      products: [
        {
          name: 'PPE Coverall Fabric',
          gsm: '25-40 GSM',
          features: ['Fluid resistant', 'Breathable', 'Full body protection']
        },
        {
          name: 'Isolation Gown Fabric',
          gsm: '20-35 GSM',
          features: ['Barrier protection', 'Comfortable', 'Disposable']
        },
        {
          name: 'Lab Coat Fabric',
          gsm: '30-45 GSM',
          features: ['Reusable option', 'Pocket design', 'Professional finish']
        }
      ],
      icon: Shield,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: 'Surgical & Procedure',
      products: [
        {
          name: 'Surgical Gown Fabric',
          gsm: '30-50 GSM',
          features: ['Sterilizable', 'Fluid repellent', 'Anti-static']
        },
        {
          name: 'Surgical Drape Fabric',
          gsm: '40-60 GSM',
          features: ['Adhesive zones', 'Fluid collection', 'Transparent areas']
        },
        {
          name: 'Procedure Gown Fabric',
          gsm: '25-35 GSM',
          features: ['Lightweight', 'Comfortable', 'Cost-effective']
        }
      ],
      icon: Thermometer,
      color: 'from-emerald-500 to-teal-500'
    },
    {
      category: 'Patient Care & Safety',
      products: [
        {
          name: 'Disposable Bed Sheet Fabric',
          gsm: '25-40 GSM',
          features: ['Soft surface', 'Absorbent', 'Waterproof backing']
        },
        {
          name: 'Patient Gown Fabric',
          gsm: '25-35 GSM',
          features: ['Easy to wear', 'Comfortable', 'Disposable']
        },
        {
          name: 'Protective Drape Fabric',
          gsm: '30-45 GSM',
          features: ['Large size', 'Secure fit', 'Hygienic']
        }
      ],
      icon: CheckCircle,
      color: 'from-violet-500 to-purple-500'
    }
  ];

  const certifications = [
    { standard: 'ISO 13485', description: 'Medical device quality management', icon: CheckCircle },
    { standard: 'AAMI PB70 Level 4', description: 'Highest fluid barrier protection', icon: Shield },
    { standard: 'FDA 21 CFR 878', description: 'US medical device compliance', icon: Sparkles },
    { standard: 'EU MDR 2017/745', description: 'European medical regulation', icon: Zap }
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
              <Shield className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700 tracking-wide">
                MEDICAL GRADE FABRICS
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Healthcare
              <span className="block font-serif italic text-blue-600 mt-2">Protection Solutions</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Engineered medical grade fabrics that redefine infection control and patient safety. 
              Precision manufacturing for critical healthcare applications.
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="space-y-16">
            {medicalProducts.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.category}>
                  <div className="flex items-center gap-4 mb-10">
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-light text-gray-900">{category.category}</h2>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8">
                    {category.products.map((product, index) => (
                      <div key={index} className="p-6 rounded-xl border border-gray-200 hover:border-blue-200 transition-all hover:shadow-lg">
                        <div className="mb-4">
                          <h3 className="text-xl font-medium text-gray-900 mb-2">{product.name}</h3>
                          <div className="text-sm text-blue-600 font-medium">{product.gsm}</div>
                        </div>
                        
                        <div className="space-y-3 mb-6">
                          <div className="text-sm font-medium text-gray-500">Key Properties</div>
                          <ul className="space-y-2">
                            {product.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Link
                          href={`/contact-us?product=${encodeURIComponent(product.name)}`}
                          className="inline-flex items-center gap-2 text-blue-600 font-medium text-sm"
                        >
                          <span>Request Technical Data</span>
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Certifications</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Compliance & Standards
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our medical fabrics meet global regulatory requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-blue-100 bg-white">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="h-6 w-6 text-blue-600" />
                    <div className="font-medium text-gray-900">{cert.standard}</div>
                  </div>
                  <p className="text-sm text-gray-600">{cert.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-indigo-900">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-light text-white mb-6">
              Medical Fabric Solutions
            </h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Partner with us for custom medical fabric solutions engineered for hospitals, 
              medical device manufacturers, and PPE production facilities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Request Medical Samples</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/applications/medical"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>View Medical Applications</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
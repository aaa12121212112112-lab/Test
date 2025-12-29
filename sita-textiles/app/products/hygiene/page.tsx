// app/products/hygiene/page.tsx
import { 
  Droplets, 
  Shield, 
  Wind, 
  Leaf, 
  Star, 
  Thermometer,
  CheckCircle,
  ChevronRight 
} from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hygiene Non-Woven Fabrics | Bed Sheets, Wipes & Sanitation Products',
  description: 'Premium hygiene grade non-woven fabrics for disposable bed sheets, wipes, aprons, curtains. Soft, absorbent fabrics for institutional hygiene.',
  keywords: 'hygiene non-woven fabric, disposable bed sheets, wipes fabric, sanitation products, institutional hygiene fabric',
  openGraph: {
    title: 'Hygiene Fabrics | Sanitation Solutions',
    description: 'Non-woven fabrics for hygiene and sanitation applications',
    type: 'website',
  },
};

export default function HygieneProductsPage() {
  const hygieneProducts = [
    {
      category: 'Healthcare Hygiene',
      description: 'Critical solutions for medical environments',
      products: [
        {
          name: 'Disposable Bed Sheet Fabric',
          gsm: '25-40 GSM',
          features: ['Soft surface', 'Waterproof backing', 'Hypoallergenic']
        },
        {
          name: 'Hospital Curtain Fabric',
          gsm: '30-50 GSM',
          features: ['Privacy', 'Washable option', 'Fire retardant']
        },
        {
          name: 'Medical Apron Fabric',
          gsm: '20-35 GSM',
          features: ['Fluid resistant', 'Comfortable', 'Disposable']
        }
      ],
      icon: Shield,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: 'Institutional Hygiene',
      description: 'Cleanliness solutions for commercial spaces',
      products: [
        {
          name: 'Hotel Linen Fabric',
          gsm: '25-40 GSM',
          features: ['Soft texture', 'Absorbent', 'Cost-effective']
        },
        {
          name: 'Table Cover Fabric',
          gsm: '20-30 GSM',
          features: ['Printable surface', 'Water resistant', 'Disposable']
        },
        {
          name: 'Wipes & Cleaning Fabric',
          gsm: '30-60 GSM',
          features: ['High absorbency', 'Strong wet', 'Biodegradable']
        }
      ],
      icon: Star,
      color: 'from-emerald-500 to-teal-500'
    },
    {
      category: 'Personal Hygiene',
      description: 'Everyday hygiene for domestic use',
      products: [
        {
          name: 'Sanitary Product Fabric',
          gsm: '20-35 GSM',
          features: ['Soft & gentle', 'Highly absorbent', 'Skin-safe']
        },
        {
          name: 'Personal Apron Fabric',
          gsm: '15-25 GSM',
          features: ['Lightweight', 'Comfortable', 'Disposable']
        },
        {
          name: 'Cleaning Cloth Fabric',
          gsm: '40-80 GSM',
          features: ['Durable', 'Absorbent', 'Reusable option']
        }
      ],
      icon: Leaf,
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const specialFeatures = [
    {
      feature: 'Antimicrobial Treatment',
      description: 'Enhanced infection control properties',
      icon: Shield,
      color: 'text-emerald-600'
    },
    {
      feature: 'Super Absorbent',
      description: 'Quick moisture management capabilities',
      icon: Droplets,
      color: 'text-blue-600'
    },
    {
      feature: 'Wet Strength Enhanced',
      description: 'Maintains integrity when wet',
      icon: Wind,
      color: 'text-cyan-600'
    },
    {
      feature: 'Biodegradable Options',
      description: 'Eco-friendly disposal solutions',
      icon: Leaf,
      color: 'text-green-600'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-b from-white to-gray-50">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.05)_0px,transparent_50%)]" />
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100">
              <Leaf className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700 tracking-wide">
                HYGIENE GRADE FABRICS
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Cleanliness &
              <span className="block font-serif italic text-emerald-600 mt-2">Comfort Solutions</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Engineered hygiene fabrics that combine superior comfort with effective sanitation. 
              Designed for healthcare, hospitality, and domestic applications.
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {hygieneProducts.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.category} className="group relative">
                  <div className={`absolute -inset-0.5 bg-gradient-to-br ${category.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity blur`} />
                  <div className="relative p-6 rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-gray-900">{category.category}</h3>
                        <p className="text-sm text-gray-500">{category.description}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {category.products.map((product, idx) => (
                        <div key={idx} className="p-4 rounded-lg border border-gray-100">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-gray-900">{product.name}</div>
                            <div className="text-sm font-medium text-emerald-600">{product.gsm}</div>
                          </div>
                          <ul className="space-y-1">
                            {product.features.map((feature, fIdx) => (
                              <li key={fIdx} className="text-xs text-gray-600 flex items-center gap-2">
                                <CheckCircle className="h-3 w-3 text-emerald-500" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Special Features */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Special Features</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Enhanced Performance Options
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Custom features for specialized hygiene requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-emerald-100 bg-white">
                  <Icon className={`h-8 w-8 mb-4 ${feature.color}`} />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{feature.feature}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-emerald-900 to-teal-900">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-light text-white mb-6">
              Hygiene Fabric Solutions
            </h2>
            <p className="text-emerald-100 text-lg mb-10 leading-relaxed">
              Discover our comprehensive range of hygiene fabrics engineered for 
              institutional, commercial, and domestic applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-emerald-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Request Hygiene Samples</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/applications/hygiene"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>Explore Applications</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
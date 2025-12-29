// app/products/pp-spunbond/page.tsx
import { Layers, Ruler, Palette, Shield, Thermometer, Wind, Zap, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PP Spunbond Non-Woven Fabric | Premium Quality Polypropylene Fabrics',
  description: 'Premium PP Spunbond non-woven fabric 8-150 GSM. Medical, hygiene, and packaging grade fabrics. Custom widths, colors, and finishes.',
  keywords: 'PP Spunbond fabric, non-woven polypropylene, spunbond fabric GSM, medical non-woven, packaging fabric',
  openGraph: {
    title: 'PP Spunbond Fabric | SITA TEXTILES',
    description: 'Premium quality polypropylene spunbond fabrics',
    type: 'website',
  },
};

export default function PPSpunbondPage() {
  const gsmRanges = [
    {
      range: '8-20 GSM',
      applications: 'Ultra-lightweight disposable products',
      features: ['Breathable', 'Economical', 'Flexible'],
      icon: Wind,
      color: 'from-blue-400 to-cyan-400'
    },
    {
      range: '20-50 GSM',
      applications: 'Medical, hygiene, and light packaging',
      features: ['Good strength', 'Medium barrier', 'Versatile'],
      icon: Shield,
      color: 'from-emerald-400 to-green-400'
    },
    {
      range: '50-100 GSM',
      applications: 'Heavy packaging and industrial use',
      features: ['High durability', 'Enhanced barrier', 'Reusable'],
      icon: Zap,
      color: 'from-amber-400 to-orange-400'
    },
    {
      range: '100-150 GSM',
      applications: 'Specialized and premium applications',
      features: ['Maximum strength', 'Superior barrier', 'Long lifecycle'],
      icon: Shield,
      color: 'from-violet-400 to-purple-400'
    }
  ];

  const specifications = [
    { parameter: 'Material Composition', value: '100% Virgin Polypropylene (PP)', icon: Shield },
    { parameter: 'Manufacturing Process', value: 'Spunbond (SMS available)', icon: Thermometer },
    { parameter: 'Fabric Width', value: 'Up to 160cm (Customizable)', icon: Ruler },
    { parameter: 'Standard Colors', value: 'White, Blue, Green, Custom', icon: Palette },
    { parameter: 'UV Resistance', value: 'UV Stabilized variants available', icon: Thermometer },
    { parameter: 'Anti-static Properties', value: 'Available as per requirement', icon: Zap }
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
              <Layers className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700 tracking-wide">
                PREMIUM SPUNBOND FABRIC
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              PP Spunbond
              <span className="block font-serif italic text-blue-600 mt-2">Fabric Excellence</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Engineered polypropylene spunbond fabric offering superior performance across 
              8-150 GSM range. Precision manufactured for medical, hygiene, and packaging 
              applications.
            </p>
          </div>
        </div>
      </section>

      {/* GSM Ranges */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">GSM Ranges</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Precision Weight Categories
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Optimized fabric weights for specific application requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {gsmRanges.map((range) => {
              const Icon = range.icon;
              return (
                <div key={range.range} className="group relative">
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${range.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity blur`} />
                  <div className="relative p-6 rounded-2xl border border-gray-200 bg-white">
                    <div className="mb-4">
                      <div className="text-3xl font-bold text-gray-900 mb-2">{range.range}</div>
                      <div className="text-sm text-gray-500">Gram per Square Meter</div>
                    </div>
                    
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Icon className="h-5 w-5 text-gray-400" />
                        <div className="font-medium text-gray-900">Primary Applications</div>
                      </div>
                      <p className="text-sm text-gray-600">{range.applications}</p>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-gray-500 mb-3">Key Features</div>
                      <div className="space-y-2">
                        {range.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-light text-gray-900 mb-4">
                Technical Specifications
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Comprehensive specifications defining our quality standards
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {specifications.map((spec, index) => {
                const Icon = spec.icon;
                return (
                  <div key={index} className="p-6 rounded-xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-4 mb-4">
                      <Icon className="h-6 w-6 text-blue-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-500">{spec.parameter}</div>
                        <div className="font-medium text-gray-900">{spec.value}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-light text-gray-900 mb-4">
                Application Versatility
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our PP Spunbond fabric serves diverse industries with precision
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  industry: 'Medical',
                  applications: ['PPE Coveralls', 'Surgical Gowns', 'Face Masks', 'Medical Drapes'],
                  color: 'text-blue-600'
                },
                {
                  industry: 'Hygiene',
                  applications: ['Bed Sheets', 'Wipes', 'Aprons', 'Sanitary Products'],
                  color: 'text-emerald-600'
                },
                {
                  industry: 'Packaging',
                  applications: ['Carry Bags', 'Industrial Packaging', 'Shopping Bags', 'Protective Covers'],
                  color: 'text-amber-600'
                }
              ].map((industry, index) => (
                <div key={index} className="p-6 rounded-xl border border-gray-200">
                  <h3 className={`text-xl font-medium mb-6 ${industry.color}`}>{industry.industry}</h3>
                  <ul className="space-y-3">
                    {industry.applications.map((app, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <div className={`h-2 w-2 rounded-full ${industry.color.replace('text', 'bg')}`} />
                        <span className="text-gray-700">{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-light text-white mb-6">
              Request Fabric Samples
            </h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Experience our premium PP Spunbond fabric quality firsthand. 
              Request samples tailored to your specific application needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Request Free Samples</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>View All Products</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
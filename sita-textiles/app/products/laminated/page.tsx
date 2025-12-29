// app/products/laminated/page.tsx
import { 
  Layers, 
  Shield, 
  Droplets, 
  Wind, 
  Zap, 
  Thermometer,
  CheckCircle,
  ChevronRight 
} from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Laminated Non-Woven Fabrics | Enhanced Barrier Properties',
  description: 'Premium laminated non-woven fabrics with enhanced barrier properties. Waterproof, moisture resistant fabrics for specialized applications.',
  keywords: 'laminated non-woven fabric, waterproof non-woven, barrier fabric, coated non-woven, enhanced protection fabric',
  openGraph: {
    title: 'Laminated Fabrics | Enhanced Protection',
    description: 'Laminated non-woven fabrics with barrier properties',
    type: 'website',
  },
};

export default function LaminatedProductsPage() {
  const laminationTypes = [
    {
      type: 'PE Laminated',
      description: 'Polyethylene coating for waterproof barrier',
      applications: ['Medical protective wear', 'Industrial covers', 'Outdoor applications'],
      properties: ['Waterproof', 'Moisture barrier', 'Flexible'],
      icon: Droplets,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      type: 'PP Laminated',
      description: 'Polypropylene coating for general barrier',
      applications: ['Packaging materials', 'Disposable products', 'Industrial liners'],
      properties: ['Good barrier', 'Cost-effective', 'Recyclable'],
      icon: Shield,
      color: 'from-emerald-500 to-teal-500'
    },
    {
      type: 'PET Laminated',
      description: 'Polyester coating for high strength',
      applications: ['Technical textiles', 'Geotextiles', 'Heavy duty covers'],
      properties: ['High strength', 'UV resistant', 'Durable'],
      icon: Zap,
      color: 'from-amber-500 to-orange-500'
    },
    {
      type: 'Aluminum Laminated',
      description: 'Metallized coating for insulation',
      applications: ['Thermal insulation', 'Radiation protection', 'Specialty packaging'],
      properties: ['Thermal barrier', 'Light reflective', 'Specialized'],
      icon: Thermometer,
      color: 'from-gray-600 to-slate-600'
    }
  ];

  const enhancementOptions = [
    {
      feature: 'Moisture Barrier',
      description: 'Complete protection against liquids and moisture',
      icon: Droplets,
      level: 'High'
    },
    {
      feature: 'UV Resistance',
      description: 'Protection against ultraviolet degradation',
      icon: Thermometer,
      level: 'Medium-High'
    },
    {
      feature: 'Chemical Resistance',
      description: 'Resistance to chemicals and solvents',
      icon: Shield,
      level: 'Medium'
    },
    {
      feature: 'Tear Strength',
      description: 'Enhanced resistance to tearing and punctures',
      icon: Zap,
      level: 'High'
    },
    {
      feature: 'Breathability',
      description: 'Moisture vapor transmission capability',
      icon: Wind,
      level: 'Adjustable'
    },
    {
      feature: 'Anti-static',
      description: 'Static electricity dissipation',
      icon: Zap,
      level: 'Optional'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-b from-white to-gray-50">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.05)_0px,transparent_50%)]" />
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-violet-50 border border-violet-100">
              <Layers className="h-4 w-4 text-violet-600" />
              <span className="text-sm font-medium text-violet-700 tracking-wide">
                LAMINATED FABRICS
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Enhanced Barrier
              <span className="block font-serif italic text-violet-600 mt-2">Protection</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Advanced laminated non-woven fabrics offering superior barrier properties 
              for specialized applications requiring enhanced protection and durability.
            </p>
          </div>
        </div>
      </section>

      {/* Lamination Types */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Lamination Types</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Specialized Coating Solutions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Various lamination options for specific barrier requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {laminationTypes.map((lamination) => {
              const Icon = lamination.icon;
              return (
                <div key={lamination.type} className="group relative">
                  <div className={`absolute -inset-0.5 bg-gradient-to-br ${lamination.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity blur`} />
                  <div className="relative p-8 rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-4 mb-6">
                      <Icon className="h-8 w-8 text-violet-600" />
                      <div>
                        <h3 className="text-xl font-medium text-gray-900">{lamination.type}</h3>
                        <p className="text-gray-600 text-sm">{lamination.description}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <div className="text-sm font-medium text-gray-500 mb-3">Common Applications</div>
                      <div className="space-y-2">
                        {lamination.applications.map((app, idx) => (
                          <div key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-violet-500" />
                            {app}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-gray-500 mb-3">Key Properties</div>
                      <div className="flex flex-wrap gap-2">
                        {lamination.properties.map((prop, idx) => (
                          <span key={idx} className="px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-sm">
                            {prop}
                          </span>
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

      {/* Enhancement Options */}
      <section className="py-20 bg-gradient-to-b from-violet-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-light text-gray-900 mb-4">
                Performance Enhancements
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Customizable properties for specialized requirements
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enhancementOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <div key={index} className="p-6 rounded-xl border border-violet-100 bg-white">
                    <div className="flex items-start justify-between mb-4">
                      <Icon className="h-6 w-6 text-violet-600 mt-1" />
                      <div className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-sm font-medium">
                        {option.level}
                      </div>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">{option.feature}</h3>
                    <p className="text-sm text-gray-600">{option.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-violet-900 to-purple-900">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-light text-white mb-6">
              Laminated Fabric Solutions
            </h2>
            <p className="text-violet-100 text-lg mb-10 leading-relaxed">
              Explore our range of laminated fabrics engineered for specialized 
              barrier requirements and enhanced protection needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-violet-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Request Technical Details</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>View All Fabrics</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
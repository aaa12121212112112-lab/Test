// app/products/packaging/page.tsx
import { 
  Package, 
  Leaf, 
  Zap, 
  Palette, 
  Shield, 
  Recycle,
  Sparkles,
  ChevronRight 
} from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Non-Woven Bags & Packaging Materials | Custom Carry Bags Manufacturer',
  description: 'Custom non-woven bags for retail, shopping, promotional, and industrial packaging. Eco-friendly, durable bags with printing options.',
  keywords: 'non-woven bags, shopping bags, promotional bags, retail packaging, custom printed bags, eco-friendly bags',
  openGraph: {
    title: 'Packaging Bags | Custom Non-Woven Solutions',
    description: 'Non-woven bags for packaging and promotional use',
    type: 'website',
  },
};

export default function PackagingProductsPage() {
  const bagTypes = [
    {
      type: 'U-Cut Bags',
      description: 'Standard handle design for general use',
      features: ['Classic design', 'Easy production', 'Cost-effective'],
      gsm: '60-100 GSM',
      icon: Package,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      type: 'D-Cut Bags',
      description: 'Ergonomic handle for comfortable carrying',
      features: ['Better grip', 'Distributed weight', 'Premium feel'],
      gsm: '70-110 GSM',
      icon: Shield,
      color: 'from-emerald-500 to-teal-500'
    },
    {
      type: 'W-Cut Bags',
      description: 'Wide handle for heavier loads',
      features: ['Extra strength', 'Heavy duty', 'Comfortable'],
      gsm: '80-120 GSM',
      icon: Zap,
      color: 'from-amber-500 to-orange-500'
    },
    {
      type: 'Loop Handle Bags',
      description: 'Premium bags with reinforced loop handles',
      features: ['Luxury appearance', 'Maximum strength', 'Reusable'],
      gsm: '90-150 GSM',
      icon: Sparkles,
      color: 'from-violet-500 to-purple-500'
    },
    {
      type: 'Die Cut Handle Bags',
      description: 'Custom handle shapes and designs',
      features: ['Unique design', 'Brand identity', 'Custom shapes'],
      gsm: '70-120 GSM',
      icon: Palette,
      color: 'from-pink-500 to-rose-500'
    },
    {
      type: 'Flat Handle Bags',
      description: 'Simple design without gussets',
      features: ['Space efficient', 'Easy storage', 'Lightweight'],
      gsm: '60-90 GSM',
      icon: Recycle,
      color: 'from-gray-500 to-slate-500'
    }
  ];

  const printingOptions = [
    {
      technique: 'Offset Printing',
      colors: '1-6 Colors',
      bestFor: 'Detailed graphics, photographs',
      quality: 'High Resolution',
      icon: Palette
    },
    {
      technique: 'Flexographic Printing',
      colors: '1-4 Colors',
      bestFor: 'Large quantities, solid colors',
      quality: 'Cost Effective',
      icon: Zap
    },
    {
      technique: 'Screen Printing',
      colors: '1-2 Colors',
      bestFor: 'Bold designs, special inks',
      quality: 'Vibrant Colors',
      icon: Sparkles
    },
    {
      technique: 'Digital Printing',
      colors: 'Full Color',
      bestFor: 'Small batches, prototypes',
      quality: 'Quick Setup',
      icon: Shield
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-b from-white to-gray-50">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.05)_0px,transparent_50%)]" />
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-amber-50 border border-amber-100">
              <Package className="h-4 w-4 text-amber-600" />
              <span className="text-sm font-medium text-amber-700 tracking-wide">
                PACKAGING SOLUTIONS
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Non-Woven Bags
              <span className="block font-serif italic text-amber-600 mt-2">for Every Purpose</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Custom-engineered non-woven bags combining durability with environmental responsibility. 
              Premium solutions for retail, promotional, and industrial packaging.
            </p>
          </div>
        </div>
      </section>

      {/* Bag Types */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Bag Types</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Comprehensive Bag Collection
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Specialized bag designs for diverse packaging requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bagTypes.map((bag) => {
              const Icon = bag.icon;
              return (
                <div key={bag.type} className="group relative">
                  <div className={`absolute -inset-0.5 bg-gradient-to-br ${bag.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity blur`} />
                  <div className="relative p-6 rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-4 mb-4">
                      <Icon className="h-8 w-8 text-amber-600" />
                      <div>
                        <h3 className="text-xl font-medium text-gray-900">{bag.type}</h3>
                        <div className="text-sm text-amber-600 font-medium">{bag.gsm}</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4">{bag.description}</p>
                    
                    <div className="space-y-2">
                      <div className="text-sm font-medium text-gray-500">Key Features</div>
                      <ul className="space-y-1">
                        {bag.features.map((feature, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Printing Options */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Printing & Customization
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Advanced printing techniques for maximum brand impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {printingOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-amber-100 bg-white">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="h-6 w-6 text-amber-600" />
                    <div className="font-medium text-gray-900">{option.technique}</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Colors:</span>
                      <span className="font-medium text-gray-900">{option.colors}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Best for:</span>
                      <p className="text-gray-900 font-medium text-sm">{option.bestFor}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Quality:</span>
                      <p className="text-gray-900 font-medium text-sm">{option.quality}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-900 to-orange-900">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-light text-white mb-6">
              Custom Bag Solutions
            </h2>
            <p className="text-amber-100 text-lg mb-10 leading-relaxed">
              Create unique non-woven bags designed specifically for your brand 
              and packaging requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-amber-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Request Custom Quote</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/applications/packaging"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>View Packaging Applications</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
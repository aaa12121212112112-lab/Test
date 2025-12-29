// app/products/page.tsx
import { 
  Layers, 
  Package, 
  Sparkles, 
  Shield, 
  Palette, 
  Zap, 
  Leaf, 
  ChevronRight 
} from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Non-Woven Products | PP Spunbond Fabric & Carry Bags Manufacturer',
  description: 'Comprehensive range of premium non-woven products: PP Spunbond fabric 8-150 GSM, carry bags, laminated fabrics, and specialty solutions.',
  keywords: 'non-woven products, PP Spunbond fabric, carry bags, laminated non-woven, specialty fabrics, medical non-woven',
  openGraph: {
    title: 'Non-Woven Products | SITA TEXTILES',
    description: 'Premium non-woven fabrics and carry bags',
    type: 'website',
  },
};

export default function ProductsPage() {
  const productCategories = [
    {
      category: 'PP Spunbond Non-Woven Fabric',
      description: 'Premium polypropylene spunbond fabric in 8-150 GSM range',
      items: [
        { name: '8-20 GSM', desc: 'Ultra-lightweight for disposables' },
        { name: '20-50 GSM', desc: 'Medical & hygiene applications' },
        { name: '50-100 GSM', desc: 'Packaging & industrial use' },
        { name: '100-150 GSM', desc: 'Specialized heavy applications' }
      ],
      features: ['UV Stabilized', 'Anti-static', 'Custom Colors', 'Various Widths'],
      icon: Layers,
      gradient: 'from-blue-500 to-cyan-500',
      link: '/products/pp-spunbond'
    },
    {
      category: 'Non-Woven Carry Bags',
      description: 'Custom bags for retail, promotional, and industrial packaging',
      items: [
        { name: 'U-Cut Bags', desc: 'Standard handle design' },
        { name: 'D-Cut Bags', desc: 'Ergonomic handle' },
        { name: 'W-Cut Bags', desc: 'Wide handle for heavy loads' },
        { name: 'Loop Handle Bags', desc: 'Premium reinforced handles' }
      ],
      features: ['Custom Printing', 'Laminated Options', 'Reinforced Handles', 'Various Sizes'],
      icon: Package,
      gradient: 'from-emerald-500 to-teal-500',
      link: '/products/packaging'
    },
    {
      category: 'Medical Grade Fabrics',
      description: 'ISO-certified fabrics for healthcare applications',
      items: [
        { name: 'PPE Fabrics', desc: 'Protective wear materials' },
        { name: 'Surgical Gowns', desc: 'Sterilizable barrier fabrics' },
        { name: 'Face Mask Fabrics', desc: 'High filtration efficiency' },
        { name: 'Patient Care', desc: 'Hygiene and comfort fabrics' }
      ],
      features: ['Fluid Resistant', 'Breathable', 'Sterilizable', 'Hypoallergenic'],
      icon: Shield,
      gradient: 'from-violet-500 to-purple-500',
      link: '/products/medical'
    },
    {
      category: 'Hygiene Fabrics',
      description: 'Soft, absorbent fabrics for institutional and domestic use',
      items: [
        { name: 'Bed Sheet Fabrics', desc: 'Disposable bedding materials' },
        { name: 'Wipes Fabrics', desc: 'Cleaning and sanitation' },
        { name: 'Apron Fabrics', desc: 'Protective wear' },
        { name: 'Curtain Fabrics', desc: 'Privacy and separation' }
      ],
      features: ['Soft Texture', 'Highly Absorbent', 'Biodegradable Options', 'Cost-effective'],
      icon: Leaf,
      gradient: 'from-amber-500 to-orange-500',
      link: '/products/hygiene'
    },
    {
      category: 'Laminated Fabrics',
      description: 'Enhanced barrier properties for specialized applications',
      items: [
        { name: 'PE Laminated', desc: 'Waterproof barrier fabrics' },
        { name: 'PP Laminated', desc: 'General barrier protection' },
        { name: 'PET Laminated', desc: 'High strength coated fabrics' },
        { name: 'Special Coatings', desc: 'Custom barrier solutions' }
      ],
      features: ['Waterproof', 'Moisture Barrier', 'Enhanced Strength', 'Custom Properties'],
      icon: Sparkles,
      gradient: 'from-pink-500 to-rose-500',
      link: '/products/laminated'
    },
    {
      category: 'Specialty Solutions',
      description: 'Custom-engineered fabrics for specific requirements',
      items: [
        { name: 'Colored Fabrics', desc: 'Custom color matching' },
        { name: 'Printed Fabrics', desc: 'Branding and patterns' },
        { name: 'Technical Textiles', desc: 'Industrial applications' },
        { name: 'Custom Blends', desc: 'Special material combinations' }
      ],
      features: ['Full Customization', 'Bulk Orders', 'Export Quality', 'Quick Turnaround'],
      icon: Palette,
      gradient: 'from-gray-600 to-slate-600',
      link: '/contact-us'
    }
  ];

  const specifications = [
    { parameter: 'Material', specification: '100% Polypropylene (PP)', benefits: 'Non-toxic, Recyclable, Food-safe' },
    { parameter: 'GSM Range', specification: '8 GSM to 150 GSM', benefits: 'Versatile application options' },
    { parameter: 'Width', specification: 'Up to 160cm (Customizable)', benefits: 'Flexible manufacturing' },
    { parameter: 'Colors', specification: 'White, Blue, Green, Custom colors', benefits: 'Brand identification' },
    { parameter: 'Finish Options', specification: 'Plain, Laminated, Coated, Printed', benefits: 'Enhanced functionality' },
    { parameter: 'Certifications', specification: '', benefits: 'Quality assurance' }
  ];

  const advantages = [
    {
      title: 'Make in India Quality',
      description: 'Manufactured in our Bhiwani, Haryana facility',
      icon: Shield,
      color: 'text-blue-600'
    },
    {
      title: 'Custom Engineering',
      description: 'Tailored solutions for specific requirements',
      icon: Palette,
      color: 'text-emerald-600'
    },
    {
      title: 'Technical Expertise',
      description: 'Decades of non-woven manufacturing experience',
      icon: Zap,
      color: 'text-amber-600'
    },
    {
      title: 'Sustainable Options',
      description: 'Eco-friendly and recyclable products',
      icon: Leaf,
      color: 'text-green-600'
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
              <Layers className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700 tracking-wide">
                PREMIUM PRODUCT RANGE
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Our Products
              <span className="block font-serif italic text-blue-600 mt-2">Portfolio</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Explore our comprehensive range of premium non-woven fabrics and solutions, 
              engineered for diverse applications and manufactured to exacting standards.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.category}
                  href={category.link}
                  className="group relative block"
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-br ${category.gradient} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity blur`} />
                  <div className="relative p-8 rounded-2xl border border-gray-200 bg-white h-full">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-gray-900">{category.category}</h3>
                        <p className="text-sm text-gray-500">{category.description}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <div className="text-sm font-medium text-gray-500 mb-3">Product Range</div>
                      <ul className="space-y-2">
                        {category.items.map((item, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                            <span className="font-medium">{item.name}:</span>
                            <span className="text-gray-600">{item.desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-gray-500 mb-3">Key Features</div>
                      <div className="flex flex-wrap gap-2">
                        {category.features.map((feature, idx) => (
                          <span key={idx} className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex items-center gap-2 text-blue-600 font-medium">
                      <span>View Details</span>
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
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

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-8 py-6 text-left text-sm font-medium text-gray-900 uppercase tracking-wider">
                      Parameter
                    </th>
                    <th className="px-8 py-6 text-left text-sm font-medium text-gray-900 uppercase tracking-wider">
                      Specification
                    </th>
                    <th className="px-8 py-6 text-left text-sm font-medium text-gray-900 uppercase tracking-wider">
                      Benefits
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {specifications.map((spec, index) => (
                    <tr key={spec.parameter} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-8 py-6">
                        <div className="text-sm font-medium text-gray-900">{spec.parameter}</div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="text-gray-700">{spec.specification}</div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="text-gray-600">{spec.benefits}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Why Choose Our Products
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Advantages that set our non-woven products apart
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage) => {
              const Icon = advantage.icon;
              return (
                <div key={advantage.title} className="p-8 rounded-2xl border border-gray-200 hover:border-blue-200 transition-all hover:shadow-xl text-center">
                  <Icon className={`h-12 w-12 mx-auto mb-6 ${advantage.color}`} />
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{advantage.title}</h3>
                  <p className="text-gray-600">{advantage.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-light text-white mb-6">
              Ready to Order?
            </h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Contact us for samples, quotes, or custom manufacturing requirements. 
              Our technical team is ready to assist you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Request Quote</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/applications"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>View Applications</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
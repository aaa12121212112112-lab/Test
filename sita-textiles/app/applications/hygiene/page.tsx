// app/applications/hygiene/page.tsx
import { 
  Droplets, 
  Shield, 
  Wind, 
  Leaf, 
  Star, 
  Thermometer,
  CheckCircle,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hygiene Solutions | Non-Woven Fabrics for Cleanliness & Sanitation',
  description: 'Premium non-woven fabrics for hygiene products: disposable bed sheets, wipes, aprons, curtains. Healthcare and institutional hygiene solutions.',
  keywords: 'hygiene non-woven fabric, disposable bed sheets, healthcare hygiene, sanitation products, medical wipes fabric',
  openGraph: {
    title: 'Hygiene Applications | Non-Woven Fabric Solutions',
    description: 'Hygiene products for healthcare, hospitality, and institutional use',
    type: 'website',
  },
};

export default function HygieneApplicationsPage() {
  const hygieneCategories = [
    {
      category: 'Healthcare Hygiene',
      description: 'Critical solutions for medical environments',
      icon: Shield,
      products: [
        'Disposable Bed Sheets & Pillow Covers',
        'Patient Gowns & Drapes',
        'Medical Aprons & Bibs',
        'Hospital Curtains & Screens',
        'Examination Table Covers',
        'Underpads & Protective Layers'
      ],
      features: [
        { label: 'Fluid Resistant', icon: Droplets },
        { label: 'Hypoallergenic', icon: Shield },
        { label: 'Breathable', icon: Wind },
        { label: 'Sterilizable', icon: Thermometer }
      ]
    },
    {
      category: 'Hospitality & Institutional',
      description: 'Cleanliness solutions for commercial spaces',
      icon: Star,
      products: [
        'Hotel Bed Linens (disposable)',
        'Table Covers & Napkins',
        'Spa & Salon Protective Wear',
        'Airline & Travel Hygiene Kits',
        'Educational Institution Supplies',
        'Corporate Office Hygiene Solutions'
      ],
      features: [
        { label: 'Soft Texture', icon: Star },
        { label: 'Quick Absorbent', icon: Droplets },
        { label: 'Odor Control', icon: Wind },
        { label: 'Cost Effective', icon: Leaf }
      ]
    },
    {
      category: 'Personal & Domestic Hygiene',
      description: 'Everyday hygiene for homes and personal use',
      icon: Leaf,
      products: [
        'Disposable Wipes & Cleaning Cloths',
        'Personal Protective Aprons',
        'Food Service Covers',
        'Home Care Products',
        'Baby Care Solutions',
        'Pet Care Hygiene Products'
      ],
      features: [
        { label: 'Biodegradable Options', icon: Leaf },
        { label: 'Gentle on Skin', icon: Star },
        { label: 'High Absorbency', icon: Droplets },
        { label: 'Eco-friendly', icon: Shield }
      ]
    }
  ];

  const advantages = [
    {
      title: 'Infection Control',
      description: 'Disposable nature prevents cross-contamination and infection spread',
      icon: Shield,
      color: 'text-emerald-600'
    },
    {
      title: 'Economic Efficiency',
      description: 'Eliminates laundry costs and reduces cleaning labor requirements',
      icon: Leaf,
      color: 'text-amber-600'
    },
    {
      title: 'Environmental Responsibility',
      description: 'Biodegradable and compostable variants for sustainable hygiene',
      icon: Sparkles,
      color: 'text-blue-600'
    },
    {
      title: 'Custom Engineering',
      description: 'Tailored solutions for specific institutional requirements',
      icon: CheckCircle,
      color: 'text-violet-600'
    }
  ];

  const customizationOptions = [
    { feature: 'Antimicrobial Treatments', description: 'Enhanced infection control' },
    { feature: 'Super Absorbent Layers', description: 'Quick moisture management' },
    { feature: 'Wet Strength Additives', description: 'Durability in wet conditions' },
    { feature: 'Custom GSM & Thickness', description: 'Precision engineered solutions' },
    { feature: 'Brand Colors & Printing', description: 'Institutional branding' },
    { feature: 'Specialty Perforations', description: 'Easy dispensing & usage' }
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
              <Shield className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700 tracking-wide">
                HYGIENE & SANITATION SOLUTIONS
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Advancing
              <span className="block font-serif italic text-emerald-600 mt-2">Cleanliness Standards</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Engineered non-woven fabrics that redefine hygiene across healthcare, hospitality, 
              and domestic environments. Superior protection meets sustainable innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {hygieneCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.category} className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity blur" />
                  <div className="relative p-8 rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-gray-900">{category.category}</h3>
                        <p className="text-sm text-gray-500">{category.description}</p>
                      </div>
                    </div>

                    {/* Products */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">Product Solutions</h4>
                      <ul className="space-y-3">
                        {category.products.map((product, idx) => (
                          <li key={idx} className="flex items-center gap-3">
                            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span className="text-gray-700">{product}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">Key Features</h4>
                      <div className="flex flex-wrap gap-2">
                        {category.features.map((feature, idx) => (
                          <div
                            key={idx}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm"
                          >
                            <feature.icon className="h-3 w-3" />
                            {feature.label}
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

      {/* Advantages */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Advantages</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Why Non-Woven for Hygiene?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Superior properties that establish non-woven fabrics as the standard for modern hygiene
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {advantages.map((advantage) => {
              const Icon = advantage.icon;
              return (
                <div key={advantage.title} className="p-8 rounded-2xl border border-gray-200 bg-white hover:border-emerald-200 transition-all hover:shadow-lg">
                  <Icon className={`h-12 w-12 mb-6 ${advantage.color}`} />
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{advantage.title}</h3>
                  <p className="text-gray-600">{advantage.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customization Options */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-light text-gray-900 mb-4">
                Custom Engineering Capabilities
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Tailored solutions developed for specific institutional and commercial requirements
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {customizationOptions.map((option, index) => (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:border-emerald-200 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-8 w-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div className="font-medium text-gray-900">{option.feature}</div>
                  </div>
                  <p className="text-sm text-gray-600">{option.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-emerald-900 to-teal-900">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-light text-white mb-6">
              Elevate Your Hygiene Standards
            </h2>
            <p className="text-emerald-100 text-lg mb-10 leading-relaxed">
              Partner with us for premium hygiene solutions engineered for your specific 
              institutional or commercial requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-emerald-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Explore Hygiene Fabrics</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>Request Custom Solution</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Hygiene Non-Woven Fabrics",
            "description": "Premium non-woven fabrics for healthcare, hospitality, and domestic hygiene applications",
            "category": "Hygiene Products",
            "material": "Polypropylene Spunbond",
            "keywords": hygieneCategories.flatMap(cat => cat.products)
          })
        }}
      />
    </>
  );
}
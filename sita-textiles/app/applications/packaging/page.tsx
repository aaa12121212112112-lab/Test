// app/applications/packaging/page.tsx
import { 
  Package, 
  Leaf, 
  Zap, 
  Palette, 
  Shield, 
  TrendingUp,
  Recycle,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Packaging Solutions | Non-Woven Bags & Eco-Friendly Packaging',
  description: 'Custom non-woven bags for retail, shopping, promotional, and industrial packaging. Sustainable packaging alternatives to plastic.',
  keywords: 'non-woven bags packaging, shopping bags, promotional bags, retail packaging, eco-friendly bags, custom printed bags',
  openGraph: {
    title: 'Packaging Applications | Sustainable Bag Solutions',
    description: 'Eco-friendly non-woven bags for retail and promotional use',
    type: 'website',
  },
};

export default function PackagingApplicationsPage() {
  const packagingCategories = [
    {
      category: 'Retail & Shopping',
      description: 'Durable solutions for commercial packaging',
      icon: Package,
      examples: [
        'Supermarket & Grocery Bags',
        'Boutique & Fashion Store Packaging',
        'Department Store Shopping Bags',
        'Mall & Retail Center Bags',
        'Gift & Specialty Store Packaging'
      ],
      features: [
        { label: 'Premium Branding', icon: Palette },
        { label: 'Reusable Design', icon: Recycle },
        { label: 'Enhanced Durability', icon: Zap }
      ]
    },
    {
      category: 'Promotional & Corporate',
      description: 'Brand-building packaging solutions',
      icon: TrendingUp,
      examples: [
        'Trade Show & Exhibition Giveaways',
        'Corporate Gifting Solutions',
        'Conference & Event Kits',
        'Product Launch Promotions',
        'Brand Awareness Campaigns'
      ],
      features: [
        { label: 'High Visibility', icon: Sparkles },
        { label: 'Custom Printing', icon: Palette },
        { label: 'Premium Finish', icon: Shield }
      ]
    },
    {
      category: 'Industrial & Commercial',
      description: 'Functional packaging for business needs',
      icon: Shield,
      examples: [
        'Garment & Apparel Packaging',
        'Footwear & Accessory Bags',
        'Electronics & Hardware Packaging',
        'Wholesale & Bulk Packaging',
        'Industrial Component Bags'
      ],
      features: [
        { label: 'Protective Features', icon: Shield },
        { label: 'Cost Efficiency', icon: TrendingUp },
        { label: 'Custom Sizing', icon: Package }
      ]
    }
  ];

  const printingTechniques = [
    {
      technique: 'Offset Printing',
      description: 'Superior quality for detailed designs',
      bestFor: 'Photographic images, complex graphics',
      colors: '1-6 Colors',
      icon: Palette
    },
    {
      technique: 'Flexographic Printing',
      description: 'Cost-effective for large quantities',
      bestFor: 'Solid colors, simple designs',
      colors: '1-4 Colors',
      icon: TrendingUp
    },
    {
      technique: 'Screen Printing',
      description: 'Vibrant inks and special effects',
      bestFor: 'Bold designs, metallic/glossy effects',
      colors: '1-2 Colors',
      icon: Sparkles
    },
    {
      technique: 'Digital Printing',
      description: 'No setup, quick turnaround',
      bestFor: 'Small batches, prototypes',
      colors: 'Full Color',
      icon: Zap
    }
  ];

  const environmentalImpact = [
    {
      metric: '50+',
      unit: 'Reuses',
      description: 'Average number of times non-woven bags are reused',
      icon: Recycle
    },
    {
      metric: '70%',
      unit: 'Reduction',
      description: 'Less carbon footprint compared to plastic bags',
      icon: Leaf
    },
    {
      metric: '100%',
      unit: 'Recyclable',
      description: 'Can be recycled into new non-woven products',
      icon: Shield
    }
  ];

  const businessBenefits = [
    {
      title: 'Brand Amplification',
      description: 'Every reuse becomes a brand advertisement',
      icon: TrendingUp,
      color: 'text-amber-600'
    },
    {
      title: 'Customer Preference',
      description: 'Eco-conscious choice appreciated by modern consumers',
      icon: Sparkles,
      color: 'text-emerald-600'
    },
    {
      title: 'Cost Efficiency',
      description: 'Durable construction reduces replacement costs',
      icon: Shield,
      color: 'text-blue-600'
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
                SUSTAINABLE PACKAGING SOLUTIONS
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Redefining
              <span className="block font-serif italic text-amber-600 mt-2">Packaging Excellence</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Eco-friendly non-woven bags that combine durability with environmental responsibility. 
              Custom solutions for retail, promotional, and industrial packaging needs.
            </p>
          </div>
        </div>
      </section>

      {/* Packaging Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {packagingCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.category} className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-br from-amber-400 to-orange-400 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity blur" />
                  <div className="relative p-8 rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-gray-900">{category.category}</h3>
                        <p className="text-sm text-gray-500">{category.description}</p>
                      </div>
                    </div>

                    {/* Examples */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">Common Applications</h4>
                      <ul className="space-y-3">
                        {category.examples.map((example, idx) => (
                          <li key={idx} className="flex items-center gap-3">
                            <div className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                            <span className="text-gray-700">{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">Primary Features</h4>
                      <div className="space-y-3">
                        {category.features.map((feature, idx) => {
                          const FeatureIcon = feature.icon;
                          return (
                            <div key={idx} className="flex items-center gap-3">
                              <FeatureIcon className="h-4 w-4 text-amber-600" />
                              <span className="text-sm text-gray-700">{feature.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Environmental Impact */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Sustainability</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Environmental Responsibility
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Non-woven bags as the sustainable alternative to single-use plastics
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {environmentalImpact.map((impact, index) => {
              const Icon = impact.icon;
              return (
                <div key={index} className="p-8 rounded-2xl border border-amber-100 bg-white text-center">
                  <Icon className="h-12 w-12 mx-auto mb-4 text-amber-600" />
                  <div className="text-4xl font-bold text-gray-900 mb-1">{impact.metric}</div>
                  <div className="text-lg font-medium text-amber-600 mb-3">{impact.unit}</div>
                  <p className="text-gray-600">{impact.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Printing Techniques */}
      <section className="py-20 bg-white">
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
            {printingTechniques.map((technique, index) => {
              const Icon = technique.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:border-amber-200 transition-all hover:shadow-lg">
                  <Icon className="h-8 w-8 mb-4 text-amber-600" />
                  <h3 className="text-lg font-medium text-gray-900 mb-3">{technique.technique}</h3>
                  <p className="text-sm text-gray-600 mb-4">{technique.description}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Colors:</span>
                      <span className="font-medium text-gray-900">{technique.colors}</span>
                    </div>
                    <div>
                      <span className="text-gray-700">Best for:</span>
                      <p className="text-gray-900 font-medium">{technique.bestFor}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-light text-gray-900 mb-4">
                Business Advantages
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Strategic benefits of choosing non-woven packaging
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {businessBenefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="p-8 rounded-2xl border border-gray-200 bg-white text-center">
                    <Icon className={`h-12 w-12 mx-auto mb-6 ${benefit.color}`} />
                    <h3 className="text-xl font-medium text-gray-900 mb-3">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-900 to-orange-900">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-light text-white mb-6">
              Launch Your Packaging Project
            </h2>
            <p className="text-amber-100 text-lg mb-10 leading-relaxed">
              Create custom non-woven bags designed specifically for your brand 
              and business requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-amber-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Explore Bag Collections</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>Get Custom Quote</span>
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
            "name": "Non-Woven Packaging Bags",
            "description": "Custom non-woven bags for retail, promotional, and industrial packaging",
            "category": "Packaging",
            "material": "Polypropylene Spunbond",
            "sustainable": true,
            "keywords": ["Eco-friendly packaging", "Custom bags", "Retail packaging"]
          })
        }}
      />
    </>
  );
}
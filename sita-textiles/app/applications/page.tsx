import Image from 'next/image';
import Link from 'next/link';
import { 
  Stethoscope, 
  Shield, 
  Package, 
  Factory, 
  Leaf, 
  Zap, 
  Palette, 
  Thermometer,
  Droplets,
  Wind,
  Star,
  ChevronRight
} from 'lucide-react';

export const metadata = {
  title: 'Non-Woven Applications | Medical, Hygiene, Packaging & Industrial Solutions',
  description: 'Discover SITA TEXTILES non-woven fabric applications for medical, hygiene, packaging, and industrial uses. Custom solutions for diverse industry needs.',
  keywords: 'non-woven applications, medical fabric, hygiene products, packaging solutions, industrial non-woven, custom fabric applications',
  openGraph: {
    title: 'Non-Woven Applications | SITA TEXTILES',
    description: 'Versatile solutions for medical, hygiene, packaging, and industrial applications',
    type: 'website',
  },
};

export default function ApplicationsPage() {
  const applications = [
    {
      id: 'medical',
      title: 'Medical Applications',
      description: 'High-performance non-woven fabrics engineered for critical healthcare environments',
      icon: Stethoscope,
      products: [
        'PPE Coveralls & Gowns',
        'Surgical Gowns & Drapes',
        'Face Masks (3-ply, N95)',
        'Caps & Shoe Covers',
        'Bed Sheets & Pillow Covers',
        'Patient Gowns',
        'Medical Packaging'
      ],
      features: [
        { label: 'Sterilizable', icon: Thermometer },
        { label: 'Fluid Resistant', icon: Droplets },
        { label: 'Breathable', icon: Wind },
        { label: 'Hypoallergenic', icon: Shield },
        { label: 'Disposable', icon: Leaf }
      ],
      benefits: 'Advanced barrier properties provide optimal protection against contamination while ensuring comfort for healthcare professionals and patients.',
      gradient: 'from-blue-500 to-cyan-500',
      image: '/images/medical-applications.jpg',
      imageAlt: 'Medical non-woven applications including surgical gowns, masks, and medical supplies'
    },
    {
      id: 'hygiene',
      title: 'Hygiene Products',
      description: 'Soft, absorbent fabrics designed for personal and institutional hygiene applications',
      icon: Shield,
      products: [
        'Disposable Bed Sheets',
        'Aprons & Bibs',
        'Pillow Covers',
        'Hospital Curtains',
        'Table Covers',
        'Wipes & Cleaning Cloths',
        'Sanitary Products'
      ],
      features: [
        { label: 'Soft & Comfortable', icon: Star },
        { label: 'Highly Absorbent', icon: Droplets },
        { label: 'Liquid Barrier', icon: Shield },
        { label: 'Odor Control', icon: Wind },
        { label: 'Biodegradable Options', icon: Leaf }
      ],
      benefits: 'Ensures superior hygiene standards in healthcare, hospitality, and domestic environments while providing exceptional comfort.',
      gradient: 'from-emerald-500 to-teal-500',
      image: '/images/hygiene-applications.jpg',
      imageAlt: 'Hygiene products made from non-woven fabrics including bed sheets, wipes, and covers'
    },
    {
      id: 'packaging',
      title: 'Packaging Solutions',
      description: 'Durable, eco-friendly non-woven bags for sustainable packaging requirements',
      icon: Package,
      products: [
        'U-Cut Carry Bags',
        'D-Cut Shopping Bags',
        'W-Cut Retail Bags',
        'Loop Handle Bags',
        'Die Cut Handle Bags',
        'Promotional Bags',
        'Gift Bags'
      ],
      features: [
        { label: 'High Tensile Strength', icon: Zap },
        { label: 'Water Resistant', icon: Droplets },
        { label: 'Reusable', icon: Leaf },
        { label: 'Printable Surface', icon: Palette },
        { label: 'Recyclable', icon: Shield }
      ],
      benefits: 'Offers an environmentally responsible alternative to plastic bags while delivering exceptional durability and reusability.',
      gradient: 'from-amber-500 to-orange-500',
      image: '/images/packaging-applications.jpg',
      imageAlt: 'Various non-woven bags and packaging solutions'
    },
    {
      id: 'industrial',
      title: 'Industrial Applications',
      description: 'Technical fabrics engineered for demanding industrial environments',
      icon: Factory,
      products: [
        'Filtration Media',
        'Geotextiles',
        'Crop Covers',
        'Furniture Interlinings',
        'Automotive Interiors',
        'Insulation Materials',
        'Protective Covers'
      ],
      features: [
        { label: 'UV Stabilized', icon: Thermometer },
        { label: 'Chemical Resistant', icon: Shield },
        { label: 'Tear Resistant', icon: Zap },
        { label: 'Custom Properties', icon: Palette },
        { label: 'Cost Effective', icon: Star }
      ],
      benefits: 'Delivers specialized solutions for diverse industrial requirements with customizable properties and enhanced performance.',
      gradient: 'from-gray-600 to-gray-800',
      image: '/images/industrial-applications.jpg',
      imageAlt: 'Industrial non-woven applications including filtration media and protective covers'
    }
  ];

  const advantages = [
    {
      title: 'Sustainable Solutions',
      description: 'Recyclable and biodegradable options that minimize environmental impact',
      icon: Leaf,
      color: 'text-emerald-600'
    },
    {
      title: 'Economic Efficiency',
      description: 'Cost-effective manufacturing without compromising quality or performance',
      icon: Star,
      color: 'text-amber-600'
    },
    {
      title: 'Engineered Versatility',
      description: 'Customizable properties for specific strength, absorbency, or barrier requirements',
      icon: Palette,
      color: 'text-blue-600'
    },
    {
      title: 'Enhanced Durability',
      description: 'Superior tensile strength and tear resistance for extended lifecycle',
      icon: Zap,
      color: 'text-violet-600'
    },
    {
      title: 'Tailored Customization',
      description: 'Available in various GSM, colors, prints, and specialized finishes',
      icon: Shield,
      color: 'text-cyan-600'
    },
    {
      title: 'Optimized Logistics',
      description: 'Lightweight construction for easy handling and cost-effective transportation',
      icon: Package,
      color: 'text-gray-600'
    }
  ];

  const industries = [
    { name: 'Healthcare', count: '40+', description: 'Hospitals, clinics, laboratories' },
    { name: 'Retail', count: '30+', description: 'Shopping, fashion, supermarkets' },
    { name: 'Hospitality', count: '25+', description: 'Hotels, restaurants, events' },
    { name: 'Agriculture', count: '15+', description: 'Farming, nurseries, horticulture' },
    { name: 'Automotive', count: '12+', description: 'Vehicle interiors, components' },
    { name: 'Construction', count: '18+', description: 'Building materials, geotextiles' },
    { name: 'E-commerce', count: '35+', description: 'Packaging, shipping solutions' },
    { name: 'Manufacturing', count: '28+', description: 'Industrial components, filtration' }
  ];

  return (
    <>
      {/* Hero Section with Image */}
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05)_0px,transparent_50%)]" />
          {/* Hero Image */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 lg:w-2/5">
            <div className="relative w-full h-full">
              <Image
                src="/images/applications-hero.jpg"
                alt="Various applications of non-woven fabrics"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 1024px) 33vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent" />
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-3x1">


            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Engineered for
              <span className="block font-serif italic text-blue-600 mt-2">Every Application</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Discover how SITA TEXTILES premium non-woven fabrics transform industries through 
              specialized solutions for medical, hygiene, packaging, and industrial applications.
            </p>

            <Link
              href="#medical"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-medium"
            >
              <span>Explore Applications</span>
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Applications Showcase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="space-y-32">
            {applications.map((app, index) => {
              const Icon = app.icon;
              return (
                <div 
                  key={app.id}
                  id={app.id}
                  className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
                >
                  <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    {/* Category Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${app.gradient} flex items-center justify-center`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-sm font-medium text-gray-500 uppercase tracking-widest">
                        {app.title.split(' ')[0]}
                      </div>
                    </div>

                    <h2 className="text-4xl font-light text-gray-900 mb-6">
                      {app.title}
                    </h2>
                    
                    <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                      {app.description}
                    </p>

                    {/* Products Grid */}
                    <div className="mb-10">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Products We Supply For</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {app.products.map((product, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                            <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${app.gradient}`} />
                            <span className="text-gray-700">{product}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-10">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Key Features</h3>
                      <div className="flex flex-wrap gap-3">
                        {app.features.map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 text-gray-700 text-sm font-medium"
                          >
                            <feature.icon className="h-4 w-4" />
                            {feature.label}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefits Card */}
                    <div className="mb-10 p-6 rounded-xl border border-gray-200 bg-gray-50">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${app.gradient}`} />
                        <h4 className="font-medium text-gray-900">Primary Benefits</h4>
                      </div>
                      <p className="text-gray-600">{app.benefits}</p>
                    </div>

                    <div className="flex gap-4">
                      <Link
                        href={`/contact-us?application=${app.id}`}
                        className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-medium"
                      >
                        <span>Request Samples</span>
                        <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        href="/products"
                        className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 font-medium"
                      >
                        View Products
                      </Link>
                    </div>
                  </div>

                  {/* Application Image */}
                  <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                      <div className="aspect-[4/3] relative overflow-hidden">
                        {/* Main Image */}
                        <Image
                          src={app.image}
                          alt={app.imageAlt}
                          fill
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        
                        {/* Gradient Overlay */}
                        <div className={`absolute inset-0 bg-gradient-to-t ${app.gradient} opacity-20`} />
                        
                        {/* Pattern Overlay */}
                        <div className="absolute inset-0 opacity-10">
                          <svg className="w-full h-full">
                            <pattern
                              id={`pattern-${app.id}`}
                              width="40"
                              height="40"
                              patternUnits="userSpaceOnUse"
                            >
                              <circle cx="20" cy="20" r="2" fill="white" />
                            </pattern>
                            <rect width="100%" height="100%" fill={`url(#pattern-${app.id})`} />
                          </svg>
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute inset-0 flex items-end p-8">
                          <div className="relative">
                            <div className={`absolute -top-12 left-0 h-16 w-16 rounded-2xl bg-gradient-to-br ${app.gradient} flex items-center justify-center shadow-lg`}>
                              <Icon className="h-8 w-8 text-white" />
                            </div>
                            <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 ml-12">
                              <div className="text-gray-900 font-semibold text-lg mb-2">{app.title}</div>
                              <div className="text-gray-600 text-sm">Premium Non-Woven Solutions</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floating Stats */}
                    <div className="absolute -bottom-6 -right-6 z-10">
                      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6 rounded-2xl shadow-xl">
                        <div className="text-2xl font-bold mb-1">{app.products.length}+</div>
                        <div className="text-sm text-gray-300">Product Types</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Advantages</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Why Non-Woven Stands Out
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Superior properties that make non-woven fabrics the preferred choice across industries
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((advantage) => {
              const Icon = advantage.icon;
              return (
                <div key={advantage.title} className="group p-8 rounded-2xl border border-gray-200 bg-white hover:border-blue-200 transition-all hover:shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <Icon className={`h-8 w-8 ${advantage.color}`} />
                    <h3 className="text-xl font-medium text-gray-900">{advantage.title}</h3>
                  </div>
                  <p className="text-gray-600">{advantage.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries Served with Image */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-light text-gray-900 mb-6">
                Trusted Across Industries
              </h2>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                Our non-woven solutions serve diverse sectors with specialized requirements. 
                From healthcare to construction, we deliver fabrics engineered for specific 
                application needs.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {industries.slice(0, 4).map((industry) => (
                  <div key={industry.name} className="group p-6 rounded-xl border border-gray-200 hover:border-blue-200 transition-all hover:shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-2xl text-blue-600 font-semibold">{industry.count}</div>
                      <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                        <div className="h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500" />
                      </div>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">{industry.name}</h3>
                    <p className="text-sm text-gray-500">{industry.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/industries-served.jpg"
                  alt="Various industries served by non-woven fabrics"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent" />
              </div>
              
              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <div className="text-3xl font-bold text-blue-600 mb-2">200+</div>
                <div className="text-gray-900 font-medium">Industry Partners</div>
                <div className="text-sm text-gray-500 mt-1">Served Worldwide</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Solutions CTA with Background Image */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/custom-solutions-bg.jpg"
            alt="Custom non-woven fabric development"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 to-blue-800/80" />
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
              <Palette className="h-4 w-4 text-blue-200" />
              <span className="text-sm font-medium text-blue-100 tracking-wide">
                CUSTOM SOLUTIONS AVAILABLE
              </span>
            </div>

            <h2 className="text-4xl font-light text-white mb-6">
              Need Tailored Applications?
            </h2>
            
            <p className="text-blue-100 text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
              We specialize in developing custom non-woven fabrics engineered for specific 
              application requirements. Partner with us to create solutions that perfectly 
              match your unique needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Request Custom Development</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                Browse Standard Products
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
            "@type": "ItemList",
            "itemListElement": applications.map((app, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "Service",
                "name": app.title,
                "description": app.description,
                "image": app.image,
                "provider": {
                  "@type": "Organization",
                  "name": "SITA TEXTILES",
                  "location": "Bhiwani, Haryana, India"
                }
              }
            }))
          })
        }}
      />
    </>
  );
}
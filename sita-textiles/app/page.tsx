import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Shield, Award, Globe, Leaf, ChevronRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const applications = [
    {
      title: 'Medical',
      description: 'High-quality fabrics for PPE Coveralls, Surgical Gowns, Face Masks, and more.',
      link: '/applications/medical',
      image: '/images/medical-app.jpg',
      icon: Shield,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Hygiene',
      description: 'Fabrics for Disposable Bedsheets, Aprons, Pillow Covers, and Curtains.',
      link: '/applications/hygiene',
      image: '/images/hygiene-app.jpg',
      icon: Leaf,
      gradient: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'Packaging',
      description: 'Durable materials for U-Cut, D-Cut, W-Cut, and Loop Handle Carry Bags.',
      link: '/applications/packaging',
      image: '/images/packaging-app.jpg',
      icon: Globe,
      gradient: 'from-amber-500 to-orange-500'
    },
  ];

  const stats = [
    { value: '350+', label: 'Monthly Production (tons)', sublabel: 'Capacity' },
    { value: '25+', label: 'Product Variants', sublabel: 'Diversity' },
    { value: '160cm', label: 'Max Fabric Width', sublabel: 'Capability' },
    { value: '150 GSM', label: 'Highest GSM Range', sublabel: 'Quality' },
  ];

  return (
    <>
      {/* Minimalist Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-white to-gray-50">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.05)_1px,transparent_0)] bg-[size:40px_40px]" />
        </div>

        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            {/* Subtle Badge */}
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-blue-50 border border-blue-100">
              <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-sm font-medium text-blue-700 tracking-wide">
                MAKE IN INDIA • EST. 2005
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Precision Crafted
              <span className="block font-serif italic text-blue-600 mt-2">Non-Woven Excellence</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              SITA TEXTILES defines the standard for premium PP Spunbond fabrics—serving medical, hygiene, 
              and packaging industries with uncompromising quality and sustainable innovation.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="font-medium text-lg">Explore Products</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-300"
              >
                <span className="font-medium text-lg">Request Sample</span>
                <div className="h-5 w-5 rounded-full border-2 border-blue-600 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                  <ChevronRight className="h-3 w-3 text-blue-600 group-hover:text-white transition-colors" />
                </div>
              </Link>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl">
              {stats.map((stat) => (
                <div key={stat.label} className="text-left">
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                  <div className="text-xs text-gray-400 mt-1">{stat.sublabel}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Element */}
        <div className="absolute bottom-10 right-10 hidden lg:block">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-xl" />
            <div className="relative p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">Certified Quality</div>
                  <div className="text-xs text-gray-500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Showcase - Gallery Style */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Applications</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Engineered for Purpose
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Specialized solutions tailored to meet the demanding requirements of modern industries.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {applications.map((app) => {
              const Icon = app.icon;
              return (
                <Link
                  key={app.title}
                  href={app.link}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-gray-300 transition-all duration-500 hover:shadow-2xl"
                >
                  {/* Image Container */}
                  <div className="h-64 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-10`} />
                    <div className="absolute top-6 right-6 z-20">
                      <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${app.gradient} flex items-center justify-center`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    
                    {/* Actual Image */}
                    <Image
                      src={app.image}
                      alt={`${app.title} applications - SITA TEXTILES`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Fallback if image doesn't load */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 hidden" aria-hidden="true" />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-medium text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {app.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {app.description}
                    </p>
                    <div className="inline-flex items-center gap-2 text-blue-600 font-medium">
                      <span>Learn more</span>
                      <div className="h-6 w-6 rounded-full border border-blue-600 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                        <ChevronRight className="h-3 w-3 group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent transform translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy Section with Company Image */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <Sparkles className="h-5 w-5 text-amber-500" />
                <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Our Philosophy</span>
              </div>
              <h2 className="text-4xl font-light text-gray-900 mb-6">
                Where Precision Meets Innovation
              </h2>
              <div className="space-y-6 text-gray-600">
                <p>
                  At <strong className="text-gray-900">SITA TEXTILES</strong>, we believe in manufacturing excellence 
                  that transcends specifications. Under the visionary leadership of <strong className="text-gray-900">CEO Vishal Kaushik</strong>, 
                  we've established a benchmark for quality in Bhiwani's industrial landscape.
                </p>
                <p>
                  Our fabrics—ranging from 8 to 150 GSM—are engineered for superior performance in 
                  <strong className="text-gray-900"> medical disposables</strong>, 
                  <strong className="text-gray-900"> hygiene products</strong>, and 
                  <strong className="text-gray-900"> sustainable packaging</strong>. 
                  Every roll embodies our commitment to durability, flexibility, and environmental responsibility.
                </p>
                <p>
                  We champion the <strong className="text-blue-600">Make in India</strong> initiative, delivering 
                  globally competitive solutions while maintaining uncompromising standards of quality and service.
                </p>
              </div>
            </div>

            {/* Company Image Section */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/images/factory-manufacturing.jpg"
                    alt="SITA TEXTILES manufacturing facility in Bhiwani, Haryana"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="text-white">
                    <div className="text-lg font-semibold">State-of-the-Art Manufacturing</div>
                    <div className="text-sm opacity-90">Bhiwani, Haryana Facility</div>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-6 -right-6">
                <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-6 rounded-2xl shadow-2xl">
                  <div className="text-2xl font-bold mb-1">Certified Quality</div>
                  <div className="text-sm text-blue-300"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with Product Images */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Product Images Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden aspect-square">
                  <Image
                    src="/images/pp-fabric-rolls.jpg"
                    alt="PP Spunbond fabric rolls - SITA TEXTILES"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-square">
                  <Image
                    src="/images/non-woven-bags.jpg"
                    alt="Non-woven carry bags production - SITA TEXTILES"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </div>
              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden aspect-square">
                  <Image
                    src="/images/fabric-testing.jpg"
                    alt="Quality testing of non-woven fabrics - SITA TEXTILES"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-square">
                  <Image
                    src="/images/packaging-line.jpg"
                    alt="Packaging line for non-woven products - SITA TEXTILES"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>

            {/* Values Grid */}
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <Award className="h-5 w-5 text-blue-500" />
                <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Our Values</span>
              </div>
              <h2 className="text-4xl font-light text-gray-900 mb-8">
                Commitment to Excellence
              </h2>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { 
                    title: 'Sustainable Innovation', 
                    description: 'Eco-conscious manufacturing practices',
                    icon: Leaf,
                    color: 'text-emerald-600'
                  },
                  { 
                    title: 'Quality Assurance', 
                    description: 'ISO-certified production standards',
                    icon: Award,
                    color: 'text-blue-600'
                  },
                  { 
                    title: 'Technical Expertise', 
                    description: 'Decades of industry experience',
                    icon: Shield,
                    color: 'text-amber-600'
                  },
                  { 
                    title: 'Global Standards', 
                    description: 'Export-quality fabric production',
                    icon: Globe,
                    color: 'text-violet-600'
                  },
                ].map((value) => {
                  const Icon = value.icon;
                  return (
                    <div key={value.title} className="p-6 bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-colors hover:shadow-lg">
                      <Icon className={`h-8 w-8 mb-4 ${value.color}`} />
                      <h3 className="font-medium text-gray-900 mb-2">{value.title}</h3>
                      <p className="text-sm text-gray-500">{value.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action - Minimal */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-light text-white mb-6">
              Ready to Elevate Your Products?
            </h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Partner with us for premium non-woven solutions tailored to your specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>Request Free Sample</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>View Full Catalog</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
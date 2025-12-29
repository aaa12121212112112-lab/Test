// app/about/page.tsx
import Link from 'next/link';
import { Building, Target, Eye, Award, Users, Globe, Leaf, Shield, Sparkles, TrendingUp } from 'lucide-react';

export const metadata = {
  title: 'About SITA TEXTILES | Leading Non-Woven Manufacturer in Bhiwani, Haryana',
  description: 'Learn about SITA TEXTILES - a premier manufacturer of PP Spunbond Non-Woven fabric in Bhiwani, Haryana. Quality, innovation, and sustainability since 2005.',
  keywords: 'non-woven manufacturer, Bhiwani, Haryana, SITA TEXTILES, PP Spunbond, about us, manufacturing company',
  openGraph: {
    title: 'About SITA TEXTILES | Excellence in Non-Woven Manufacturing',
    description: 'Leading manufacturer of premium non-woven fabrics in Bhiwani, Haryana',
    type: 'website',
  },
};

export default function AboutPage() {
  const timeline = [
    { year: '2005', title: 'Foundation', description: 'Company established in Bhiwani, Haryana' },
    { year: '2010', title: 'Expansion', description: 'Production capacity doubled with new machinery' },
    { year: '2020', title: 'Innovation', description: 'Launched eco-friendly fabric range' },
    { year: '2024', title: 'Leadership', description: 'Became regional leader in non-woven manufacturing' },
  ];

  const leadership = [
    {
      name: 'Vishal Kaushik',
      role: 'CEO & Founder',
      bio: 'Visionary leader with 20+ years in textile manufacturing. Passionate about sustainable innovation.',
      highlight: 'Pioneered eco-friendly non-woven solutions'
    },
    {
      name: 'Pawan Kaushik',
      role: 'Head of Production',
      bio: 'Technical expert specializing in PP Spunbond technology and quality control.',
      highlight: '25+ years manufacturing expertise'
    },
    {
      name: 'Karan Kaushik',
      role: 'Quality Director',
      bio: 'Ensures ISO compliance and product excellence across all manufacturing stages.',
      highlight: 'ISO certification specialist'
    }
  ];

  return (
    <>
      {/* Hero Section with Structured Data */}
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-b from-white to-gray-50">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05)_0px,transparent_50%)]" />
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">


            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Crafting Excellence
              <span className="block font-serif italic text-blue-600 mt-2">Since 2005</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              SITA TEXTILES, founded and led by <strong className="text-gray-900">CEO Vishal Kaushik</strong>, 
              is a premier manufacturer of PP Spunbond Non-Woven fabric in Bhiwani, Haryana. 
              Our journey embodies the <strong className="text-blue-600">Make in India</strong> initiative, 
              combining traditional craftsmanship with modern innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <Sparkles className="h-5 w-5 text-amber-500" />
                <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Our Journey</span>
              </div>
              
              <h2 className="text-4xl font-light text-gray-900 mb-8">
                From Vision to Industry Leader
              </h2>
              
              <div className="space-y-6 text-gray-600">
                <p>
                  Established in the industrial heartland of <strong>Bhiwani, Haryana</strong>, 
                  SITA TEXTILES began with a simple vision: to create superior non-woven fabrics 
                  that meet global standards while supporting local manufacturing.
                </p>
                <p>
                  Under the strategic leadership of <strong>CEO Vishal Kaushik</strong>, we've 
                  grown from a modest operation to a state-of-the-art manufacturing facility 
                  producing 8-150 GSM fabrics. Our location in Haryana's industrial hub provides 
                  strategic advantages for quality control and nationwide distribution.
                </p>
                <p>
                  We champion sustainable manufacturing practices, ensuring that every roll of 
                  fabric not only meets quality benchmarks but also contributes to environmental 
                  responsibility.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-500" />
              
              <div className="space-y-10">
                {timeline.map((item) => (
                  <div key={item.year} className="relative pl-16">
                    <div className="absolute left-0 top-0 h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <span className="text-white font-bold">{item.year}</span>
                    </div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="relative p-8 rounded-2xl bg-white border border-gray-200 group hover:border-blue-200 transition-colors">
              <div className="absolute -top-4 -left-4 h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Target className="h-8 w-8 text-white" />
              </div>
              <div className="pt-8">
                <h3 className="text-2xl font-medium text-gray-900 mb-6">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To redefine non-woven fabric manufacturing through precision engineering, 
                  sustainable practices, and unwavering commitment to quality. We strive to 
                  exceed customer expectations while contributing positively to the 
                  manufacturing ecosystem in Bhiwani, Haryana and beyond.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="relative p-8 rounded-2xl bg-white border border-gray-200 group hover:border-blue-200 transition-colors">
              <div className="absolute -top-4 -left-4 h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <div className="pt-8">
                <h3 className="text-2xl font-medium text-gray-900 mb-6">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To establish India as a global leader in innovative non-woven solutions. 
                  We envision a future where sustainable fabric technology enhances 
                  industrial applications while minimizing environmental impact, 
                  making Bhiwani, Haryana synonymous with manufacturing excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Leadership</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Guided by Experience
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our leadership team combines decades of textile expertise with innovative vision
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((leader) => (
              <div key={leader.name} className="group text-center p-8 rounded-2xl border border-gray-200 hover:border-blue-200 transition-all hover:shadow-lg">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold">
                  {leader.name.charAt(0)}
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">{leader.name}</h3>
                <div className="text-blue-600 font-medium mb-4">{leader.role}</div>
                <p className="text-gray-600 mb-4">{leader.bio}</p>
                <div className="text-sm font-medium text-gray-500">{leader.highlight}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Our Guiding Principles
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Values that define our approach to manufacturing and partnership
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Quality Excellence',
                description: 'ISO-certified manufacturing with rigorous quality control',
                icon: Award,
                color: 'text-blue-600'
              },
              {
                title: 'Sustainable Innovation',
                description: 'Eco-conscious manufacturing and recyclable products',
                icon: Leaf,
                color: 'text-emerald-600'
              },
              {
                title: 'Customer Partnership',
                description: 'Building lasting relationships through exceptional service',
                icon: Users,
                color: 'text-amber-600'
              },
              {
                title: 'Integrity & Trust',
                description: 'Transparent operations and ethical business practices',
                icon: Shield,
                color: 'text-violet-600'
              },
              {
                title: 'Continuous Growth',
                description: 'Ongoing R&D and process optimization',
                icon: TrendingUp,
                color: 'text-cyan-600'
              },
              {
                title: 'Global Standards',
                description: 'Manufacturing excellence that meets international benchmarks',
                icon: Globe,
                color: 'text-indigo-600'
              }
            ].map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="p-6 rounded-xl border border-gray-200 bg-white hover:border-blue-200 transition-colors">
                  <Icon className={`h-8 w-8 mb-4 ${value.color}`} />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-light text-white mb-6">
              Partner in Excellence
            </h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Join hands with SITA TEXTILES for premium non-woven solutions manufactured 
              in our state-of-the-art facility in Bhiwani, Haryana.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                Get in Touch
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                Explore Our Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "SITA TEXTILES",
            "url": "https://sitatextiles.com",
            "logo": "https://sitatextiles.com/logo.png",
            "description": "Leading manufacturer of PP Spunbond Non-Woven fabric in Bhiwani, Haryana",
            "founder": "Vishal Kaushik",
            "foundingDate": "2005",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Bhiwani",
              "addressRegion": "Haryana",
              "addressCountry": "IN"
            },
            "sameAs": [
              "https://linkedin.com/company/sita-textiles",
              "https://twitter.com/sitatextiles"
            ]
          })
        }}
      />
    </>
  );
}
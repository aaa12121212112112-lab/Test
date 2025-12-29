// app/applications/medical/page.tsx
import { 
  Stethoscope, 
  Shield, 
  Thermometer, 
  Droplets, 
  Wind,
  AlertCircle,
  CheckCircle,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Medical Applications | Non-Woven Fabrics for Healthcare & PPE',
  description: 'Medical grade non-woven fabrics for PPE, surgical gowns, masks, drapes. Infection control solutions for healthcare institutions.',
  keywords: 'medical non-woven fabric, PPE material, surgical gown fabric, healthcare textiles, medical disposables, infection control fabric',
  openGraph: {
    title: 'Medical Applications | Healthcare Fabric Solutions',
    description: 'Medical grade fabrics for PPE and infection control',
    type: 'website',
  },
};

export default function MedicalApplicationsPage() {
  const medicalCategories = [
    {
      category: 'Personal Protective Equipment',
      description: 'Advanced protection for healthcare professionals',
      icon: Shield,
      applications: [
        {
          name: 'PPE Coveralls',
          specs: '25-40 GSM Fluid Resistant',
          features: ['Full body protection', 'Breathable construction', 'Liquid barrier']
        },
        {
          name: 'Isolation Gowns',
          specs: '20-35 GSM Barrier',
          features: ['Fluid resistance', 'Comfort fit', 'Disposable design']
        },
        {
          name: 'Shoe & Head Covers',
          specs: '15-25 GSM Protective',
          features: ['Non-slip design', 'Secure fit', 'Easy donning']
        }
      ]
    },
    {
      category: 'Surgical & Procedure',
      description: 'Sterile solutions for operating environments',
      icon: Stethoscope,
      applications: [
        {
          name: 'Surgical Gowns',
          specs: '30-50 GSM High Barrier',
          features: ['Sterile packaging', 'Fluid repellent', 'Anti-static']
        },
        {
          name: 'Surgical Drapes',
          specs: '40-60 GSM Absorbent',
          features: ['Adhesive fixation', 'Fluid collection', 'Transparent zones']
        },
        {
          name: 'Face Masks',
          specs: '20-35 GSM 3-Layer',
          features: ['High BFE/PFE', 'Comfortable wear', 'Easy breathing']
        }
      ]
    },
    {
      category: 'Patient Care & Safety',
      description: 'Comfort and protection for patients',
      icon: AlertCircle,
      applications: [
        {
          name: 'Disposable Bed Sheets',
          specs: '25-40 GSM Protective',
          features: ['Soft surface', 'High absorbency', 'Waterproof backing']
        },
        {
          name: 'Pillow & Mattress Covers',
          specs: '20-30 GSM Hygienic',
          features: ['Hypoallergenic', 'Breathable', 'Moisture resistant']
        },
        {
          name: 'Patient Gowns & Drapes',
          specs: '25-35 GSM Comfort',
          features: ['Easy wear design', 'Comfortable fit', 'Disposable']
        }
      ]
    }
  ];

  const regulatoryCompliance = [
    { standard: 'AAMI PB70 Level 4', description: 'Highest fluid barrier protection', icon: Shield },
    { standard: 'ISO 13485 Certified', description: 'Medical device quality management', icon: CheckCircle },
    { standard: 'FDA 21 CFR 878', description: 'US medical device compliance', icon: Thermometer },
    { standard: 'EU MDR 2017/745', description: 'European medical device regulation', icon: Sparkles }
  ];

  const keyBenefits = [
    {
      title: 'Infection Barrier',
      description: 'Advanced barrier properties against microorganisms and fluids',
      icon: Shield,
      color: 'text-blue-600'
    },
    {
      title: 'Cost Efficiency',
      description: 'Reduces laundry, sterilization, and labor costs significantly',
      icon: CheckCircle,
      color: 'text-emerald-600'
    },
    {
      title: 'Operational Efficiency',
      description: 'Saves time in healthcare settings with disposable solutions',
      icon: Sparkles,
      color: 'text-amber-600'
    },
    {
      title: 'Patient Safety',
      description: 'Prevents cross-contamination and enhances patient outcomes',
      icon: AlertCircle,
      color: 'text-violet-600'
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
              <Shield className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700 tracking-wide">
                HEALTHCARE PROTECTION SOLUTIONS
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">
              Advancing
              <span className="block font-serif italic text-blue-600 mt-2">Medical Safety</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl">
              Engineered non-woven fabrics that redefine infection control and patient safety 
              in healthcare environments. Precision protection meets medical excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Medical Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="space-y-20">
            {medicalCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.category}>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-light text-gray-900">{category.category}</h2>
                      <p className="text-gray-600">{category.description}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8">
                    {category.applications.map((app, index) => (
                      <div key={index} className="group p-6 rounded-xl border border-gray-200 hover:border-blue-200 transition-all hover:shadow-lg">
                        <div className="mb-4">
                          <h3 className="text-xl font-medium text-gray-900 mb-2">{app.name}</h3>
                          <div className="text-sm text-blue-600 font-medium">{app.specs}</div>
                        </div>
                        
                        <div className="space-y-3 mb-6">
                          <h4 className="text-sm font-medium text-gray-500">Key Features</h4>
                          <ul className="space-y-2">
                            {app.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Link
                          href={`/products/medical#${app.name.toLowerCase().replace(/\s+/g, '-')}`}
                          className="inline-flex items-center gap-2 text-blue-600 font-medium text-sm"
                        >
                          <span>Technical Specifications</span>
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regulatory Compliance */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gray-300" />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Compliance</span>
              <div className="h-px w-8 bg-gray-300" />
            </div>
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Meeting Global Standards
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our medical fabrics comply with international regulatory requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {regulatoryCompliance.map((compliance, index) => {
              const Icon = compliance.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-blue-100 bg-white">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="h-6 w-6 text-blue-600" />
                    <div className="font-medium text-gray-900">{compliance.standard}</div>
                  </div>
                  <p className="text-sm text-gray-600">{compliance.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-light text-gray-900 mb-4">
                Healthcare Advantages
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Why non-woven fabrics are essential in modern healthcare
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {keyBenefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="p-8 rounded-2xl border border-gray-200 hover:border-blue-200 transition-all hover:shadow-xl">
                    <Icon className={`h-12 w-12 mb-6 ${benefit.color}`} />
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
      <section className="py-20 bg-gradient-to-br from-blue-900 to-indigo-900">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-light text-white mb-6">
              Medical Fabric Solutions
            </h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Partner with us for custom medical fabric solutions engineered for hospitals, 
              medical device manufacturers, and PPE production.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-900 rounded-lg hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                <span>View Medical Fabrics</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
              >
                <span>Request Medical Consultation</span>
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
            "name": "Medical Grade Non-Woven Fabrics",
            "description": "Medical grade fabrics for PPE, surgical gowns, and healthcare applications",
            "category": "Medical Supplies",
            "material": "Polypropylene Spunbond",
            "audience": {
              "@type": "Audience",
              "audienceType": "Healthcare Professionals"
            }
          })
        }}
      />
    </>
  );
}
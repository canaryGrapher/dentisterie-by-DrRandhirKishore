import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { 
  CheckCircledIcon, 
  ArrowRightIcon, 
  StarIcon,
  ActivityLogIcon,
  ClockIcon,
  Crosshair1Icon,
  HomeIcon,
  ChatBubbleIcon
} from '@radix-ui/react-icons';
import { SERVICES } from '@/data/services';
import { SERVICE_DETAILS, DEFAULT_SERVICE_DETAIL } from '@/data/serviceDetails';
import { CLINIC_INFO } from '@/data/clinic';

// Generate static params for all services
export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.id,
  }));
}

// Generate metadata for each service page
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find(s => s.id === slug);
  
  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  const serviceTitle = service.title;
  const serviceDescription = service.longDescription || service.description;
  const location = `${CLINIC_INFO.location.area}, ${CLINIC_INFO.location.city}`;
  const doctorName = CLINIC_INFO.doctorName;
  
  // Create comprehensive SEO title and description
  const seoTitle = `${serviceTitle} in ${location} | ${doctorName} | Dentisterie`;
  const seoDescription = `${serviceDescription} Expert ${serviceTitle.toLowerCase()} treatment by ${doctorName} in Greater Kailash-1, New Delhi. Advanced dental care with microscopic precision. Book consultation today.`;

  // Generate keywords based on service
  const serviceKeywords = {
    'rct': ['root canal treatment', 'RCT', 'endodontics', 'microscopic endodontics', 'root canal therapy', 'dental root canal', 'painless root canal'],
    'implants': ['dental implants', 'tooth implants', 'implant dentistry', 'dental implant surgery', 'single tooth implant', 'full mouth implants'],
    'cosmetic': ['cosmetic dentistry', 'dental veneers', 'teeth veneers', 'dental aesthetics', 'smile makeover', 'dental bonding'],
    'smile-design': ['smile design', 'digital smile design', 'smile makeover', 'aesthetic dentistry', 'porcelain veneers', 'smile transformation'],
    'invisalign': ['Invisalign', 'clear aligners', 'invisible braces', 'orthodontic treatment', 'teeth straightening', 'clear braces'],
    'whitening': ['teeth whitening', 'dental whitening', 'professional whitening', 'teeth bleaching', 'whitening treatment'],
    'cad-cam': ['CAD-CAM crowns', 'digital crowns', 'ceramic crowns', 'same-day crowns', 'digital dentistry', 'crown restoration']
  };

  const keywords = [
    serviceTitle.toLowerCase(),
    ...(serviceKeywords[service.id as keyof typeof serviceKeywords] || []),
    'dentist in Greater Kailash',
    'dentist in New Delhi',
    'best dentist in GK-1',
    'dental clinic Greater Kailash',
    'dental care New Delhi',
    'microscopic dentistry',
    'boutique dental clinic',
    doctorName,
    'Dentisterie',
    location
  ].join(', ');

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: keywords,
    authors: [{ name: doctorName }],
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: `https://dentisterie.co.in/services/${slug}`,
      siteName: 'Dentisterie',
      images: [
        {
          url: service.image,
          width: 1200,
          height: 630,
          alt: `${serviceTitle} by ${doctorName}`,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [service.image],
    },
    alternates: {
      canonical: `https://dentisterie.co.in/services/${slug}`,
    },
    other: {
      'geo.region': 'IN-DL',
      'geo.placename': location,
      'geo.position': '28.5504;77.2419',
      'ICBM': '28.5504, 77.2419',
    },
  };
}

// Service page component
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find(s => s.id === slug);
  
  if (!service) {
    notFound();
  }

  const details = SERVICE_DETAILS[service.title as keyof typeof SERVICE_DETAILS] || DEFAULT_SERVICE_DETAIL;
  const location = CLINIC_INFO.location;

  // Structured data for service page
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'MedicalService',
    'serviceType': service.title,
    'provider': {
      '@type': 'Dentist',
      'name': CLINIC_INFO.doctorName,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': location.address,
        'addressLocality': location.area,
        'addressRegion': 'Delhi',
        'postalCode': '110048',
        'addressCountry': 'IN'
      },
      'telephone': CLINIC_INFO.contact.phone,
      'url': 'https://dentisterie.co.in'
    },
    'description': service.longDescription,
    'areaServed': {
      '@type': 'City',
      'name': 'New Delhi'
    },
    'availableChannel': {
      '@type': 'ServiceChannel',
      'serviceUrl': `https://dentisterie.co.in/services/${slug}`,
      'servicePhone': CLINIC_INFO.contact.phone
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <div className="min-h-screen bg-brand-offwhite">
        {/* Dynamic Header */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-2xl border-b border-gray-100 px-6 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link href="/" className="flex items-center gap-5 group">
              <div className="w-12 h-12 bg-brand-purple rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-purple/20 group-hover:bg-brand-dark transition-colors">
                <ActivityLogIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">{service.tag}</p>
                <h2 className="text-2xl font-bold text-brand-dark tracking-tighter">{service.title}</h2>
              </div>
            </Link>
            <Link 
              href="/"
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-purple hover:text-brand-dark transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative h-[60vh] w-full shrink-0 overflow-hidden">
          <Image 
            src={details.heroImage} 
            fill
            alt={`${service.title} treatment by ${CLINIC_INFO.doctorName} in ${location.area}`}
            className="object-cover scale-105"
            loading="eager"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-offwhite via-brand-dark/10 to-transparent"></div>
          <div className="absolute bottom-20 left-0 w-full px-6">
            <div className="max-w-7xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-brand-gold/20 backdrop-blur-md border border-brand-gold/30 px-5 py-2 rounded-full mb-6">
                <StarIcon className="w-[14px] h-[14px] text-brand-gold fill-current" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">Precision Boutique Protocol</span>
              </div>
              <h1 className="text-5xl md:text-9xl font-serif-elegant italic text-brand-dark leading-none drop-shadow-sm">
                {service.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mt-4 max-w-2xl font-light drop-shadow-lg">
                Expert {service.title.toLowerCase()} in {location.area}, New Delhi by {CLINIC_INFO.doctorName}
              </p>
            </div>
          </div>
        </section>

        {/* SEO Rich Content Section */}
        <section className="py-16 bg-white border-b border-brand-stone/30">
          <div className="max-w-4xl mx-auto px-6">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">
                {service.title} in {location.area}, New Delhi
              </h2>
              <div className="text-gray-700 leading-relaxed space-y-4 text-lg">
                <p>
                  Looking for expert <strong>{service.title.toLowerCase()}</strong> in <strong>{location.area}</strong>? 
                  At <strong>Dentisterie</strong>, led by <strong>{CLINIC_INFO.doctorName}</strong>, we specialize in 
                  advanced {service.title.toLowerCase()} procedures using state-of-the-art technology and microscopic precision.
                </p>
                <p>
                  Our dental clinic in <strong>Greater Kailash-1, New Delhi</strong> offers world-class 
                  {service.title.toLowerCase()} services with a focus on patient comfort, clinical excellence, and long-term results. 
                  With over 17 years of experience and training from Italy, Dr. Randhir Kishore brings international expertise 
                  to every treatment.
                </p>
                <p>
                  {service.longDescription}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophical Overview */}
        <section className="py-24 bg-brand-offwhite border-b border-brand-stone/30">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
            <h3 className="text-[10px] font-bold tracking-[0.5em] text-brand-purple uppercase">The Commitment</h3>
            <p className="text-2xl md:text-3xl font-serif-elegant italic text-gray-500 leading-relaxed">
              &ldquo;{details.overview}&rdquo;
            </p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-4xl md:text-6xl font-serif-elegant italic text-brand-dark text-center mb-16">
              Why Choose Our <span className="not-italic font-bold uppercase tracking-tighter text-brand-purple">{service.title}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {details.benefits.map((benefit, i) => (
                <div key={i} className="bg-brand-cream p-8 rounded-[32px] border border-brand-stone/20 hover:border-brand-purple/30 transition-all group">
                  <div className="w-14 h-14 bg-brand-purple/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-purple group-hover:text-white transition-all">
                    <CheckCircledIcon className="w-7 h-7 text-brand-purple group-hover:text-white" />
                  </div>
                  <p className="text-lg font-medium text-brand-dark leading-relaxed">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Grid-Based Treatment Pathway */}
        <section className="py-32 bg-brand-cream">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center mb-24">
              <h3 className="text-4xl md:text-6xl font-serif-elegant italic text-brand-dark text-center">
                The Journey of <span className="not-italic font-bold uppercase tracking-tighter text-brand-purple">Care</span>
              </h3>
              <div className="w-24 h-1 bg-brand-gold mt-6 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
              {details.process.map((step, i) => (
                <div key={i} className="group relative">
                  {/* Step Connector Label */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 bg-brand-purple text-white rounded-2xl flex items-center justify-center text-2xl font-serif-elegant italic shadow-lg">
                      {i + 1}
                    </div>
                    <div className="h-[1px] flex-grow bg-brand-stone group-hover:bg-brand-gold transition-colors duration-700"></div>
                  </div>

                  {/* Content Card */}
                  <div className="space-y-8">
                    <div className="relative aspect-[16/10] rounded-[50px] overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-700 group-hover:-translate-y-2">
                      <Image 
                        src={step.image} 
                        fill
                        alt={`${step.label} - ${service.title} treatment step ${i + 1}`}
                        className="object-cover transition-all duration-1000 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-brand-purple/5 opacity-50 group-hover:opacity-0 transition-opacity"></div>
                    </div>
                    
                    <div className="space-y-4 px-2">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold">Stage 0{i + 1}</h4>
                      <h5 className="text-3xl md:text-4xl font-serif-elegant italic text-brand-dark group-hover:text-brand-purple transition-colors">{step.label}</h5>
                      <p className="text-lg text-gray-500 font-light leading-relaxed max-w-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Final Outcome Card */}
              <div className="bg-brand-dark rounded-[50px] p-12 flex flex-col justify-center items-start border border-brand-purple/20 shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-purple/20 rounded-full blur-[80px]"></div>
                <div className="w-20 h-20 bg-brand-purple/30 rounded-3xl flex items-center justify-center text-brand-glow mb-10 border border-brand-purple/30 relative z-10">
                  <CheckCircledIcon className="w-10 h-10" />
                </div>
                <h3 className="text-4xl md:text-5xl font-serif-elegant italic text-white mb-6 relative z-10">
                  Precision Meets <br /> <span className="text-brand-gold not-italic font-bold uppercase tracking-tighter">Permanence</span>
                </h3>
                <p className="text-brand-glow/60 font-light leading-relaxed mb-10 max-w-xs relative z-10">
                  Every step in our clinical protocol is designed to ensure that your restoration lasts a lifetime.
                </p>
                <Link 
                  href="/#contact"
                  className="bg-brand-gold text-brand-dark px-10 py-5 rounded-full font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-white transition-all shadow-xl flex items-center gap-3 relative z-10"
                >
                  Book Consultation <ArrowRightIcon className="w-[14px] h-[14px]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Footnotes */}
        <section className="py-24 bg-white border-t border-brand-stone/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-purple shrink-0 shadow-sm group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <ActivityLogIcon className="w-7 h-7" />
                </div>
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-2">Scientific Success</h5>
                  <p className="text-sm text-gray-500 leading-relaxed font-light">Industry-leading outcomes achieved through microscopic diagnosis and digital planning.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-purple shrink-0 shadow-sm group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <ClockIcon className="w-7 h-7" />
                </div>
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-2">Optimized Time</h5>
                  <p className="text-sm text-gray-500 leading-relaxed font-light">Efficient clinical protocols designed for maximum guest comfort without sacrificing quality.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-purple shrink-0 shadow-sm group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <CheckCircledIcon className="w-7 h-7" />
                </div>
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-2">Clinical Care</h5>
                  <p className="text-sm text-gray-500 leading-relaxed font-light">Comprehensive follow-up and monitoring schedule for long-term health and stability.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location & Contact CTA */}
        <section className="py-24 bg-brand-cream border-t border-brand-stone/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-white rounded-[40px] p-12 md:p-16 shadow-xl">
              <div className="text-center mb-12">
                <h3 className="text-4xl md:text-5xl font-serif-elegant italic text-brand-dark mb-4">
                  Visit Our Clinic in <span className="not-italic font-bold uppercase tracking-tighter text-brand-purple">{location.area}</span>
                </h3>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                  Experience world-class {service.title.toLowerCase()} at our boutique dental clinic in Greater Kailash-1, New Delhi
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Link 
                  href={location.mapUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-brand-cream p-6 rounded-[32px] border border-transparent hover:border-brand-purple/20 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                    <Crosshair1Icon className="w-[22px] h-[22px]" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{location.cardTitle}</h4>
                    <p className="text-sm font-medium text-brand-dark">{location.address}</p>
                    <span className="text-[9px] text-brand-purple font-bold uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">{location.hoverText}</span>
                  </div>
                </Link>

                <div className="bg-brand-cream p-6 rounded-[32px] border border-transparent shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48">
                  <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                    <ClockIcon className="w-[22px] h-[22px]" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{CLINIC_INFO.hours.cardTitle}</h4>
                    <p className="text-sm font-bold text-brand-dark">{CLINIC_INFO.hours.weekdays}</p>
                    <p className="text-[11px] text-brand-purple font-medium">{CLINIC_INFO.hours.time}</p>
                  </div>
                </div>

                <Link 
                  href={`tel:${CLINIC_INFO.contact.phone.replace(/\s/g, '')}`}
                  className="bg-brand-cream p-6 rounded-[32px] border border-transparent hover:border-brand-purple/20 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                    <HomeIcon className="w-[22px] h-[22px]" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{CLINIC_INFO.contact.phoneCardTitle}</h4>
                    <p className="text-md md:text-lg font-bold text-brand-purple">{CLINIC_INFO.contact.phone}</p>
                    <span className="text-[9px] md:text-sm text-brand-purple font-bold uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">{CLINIC_INFO.contact.phoneHoverText}</span>
                  </div>
                </Link>

                <Link 
                  href={`https://wa.me/${CLINIC_INFO.contact.whatsapp}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-brand-cream p-6 rounded-[32px] border border-transparent hover:border-brand-whatsapp/20 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-whatsapp/5 flex items-center justify-center text-brand-whatsapp group-hover:bg-brand-whatsapp group-hover:text-white transition-all">
                    <ChatBubbleIcon className="w-[22px] h-[22px]" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{CLINIC_INFO.contact.whatsappCardTitle}</h4>
                    <p className="text-md md:text-lg font-bold text-brand-dark">{CLINIC_INFO.contact.whatsappCardSubtitle}</p>
                    <span className="text-[9px] md:text-sm text-brand-whatsapp font-bold uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">{CLINIC_INFO.contact.whatsappHoverText}</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}


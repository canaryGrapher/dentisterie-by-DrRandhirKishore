import { CLINIC_INFO } from '@/data/clinic';
import { SERVICES } from '@/data/services';

export default function StructuredData() {
  const siteUrl = 'https://dentisterie.in';
  
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'DentalClinic',
    name: CLINIC_INFO.name,
    description: 'Premium dental clinic in Greater Kailash-1, New Delhi offering microscopic dentistry, dental implants, smile design, and comprehensive dental care.',
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    image: 'https://ik.imagekit.io/dentisterie/Main%20Website/Dr.%20Randhir%20Kishore',
    telephone: CLINIC_INFO.contact.phone,
    email: CLINIC_INFO.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC_INFO.location.address,
      addressLocality: CLINIC_INFO.location.area,
      addressRegion: CLINIC_INFO.location.city,
      postalCode: '110048',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '28.5355',
      longitude: '77.2190',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    priceRange: '$$',
    areaServed: {
      '@type': 'City',
      name: 'New Delhi',
    },
  };

  const doctorSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: CLINIC_INFO.doctorName,
    jobTitle: 'Dentist',
    description: CLINIC_INFO.qualifications,
    worksFor: {
      '@type': 'DentalClinic',
      name: CLINIC_INFO.name,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC_INFO.location.address,
      addressLocality: CLINIC_INFO.location.area,
      addressRegion: CLINIC_INFO.location.city,
      postalCode: '110048',
      addressCountry: 'IN',
    },
    telephone: CLINIC_INFO.contact.phone,
    email: CLINIC_INFO.contact.email,
  };

  const medicalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: CLINIC_INFO.name,
    description: 'Premium dental clinic specializing in microscopic dentistry, dental implants, smile design, and cosmetic dentistry.',
    url: siteUrl,
    telephone: CLINIC_INFO.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC_INFO.location.address,
      addressLocality: CLINIC_INFO.location.area,
      addressRegion: CLINIC_INFO.location.city,
      postalCode: '110048',
      addressCountry: 'IN',
    },
    medicalSpecialty: [
      'Dentistry',
      'Endodontics',
      'Prosthodontics',
      'Cosmetic Dentistry',
      'Oral Surgery',
      'Orthodontics',
    ],
    areaServed: {
      '@type': 'City',
      name: 'New Delhi',
    },
  };

  const serviceSchema = SERVICES.map((service) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    description: service.description,
    provider: {
      '@type': 'DentalClinic',
      name: CLINIC_INFO.name,
    },
    areaServed: {
      '@type': 'City',
      name: 'New Delhi',
    },
  }));

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${siteUrl}#services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'About',
        item: `${siteUrl}#about`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Contact',
        item: `${siteUrl}#contact`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalBusinessSchema) }}
      />
      {serviceSchema.map((service, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}


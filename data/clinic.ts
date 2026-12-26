export const CLINIC_INFO = {
  name: 'Dentisterie',
  doctorName: 'Dr. Randhir Kishore',
  qualifications: 'BDS, MS — Implantology (Italy) | Microscopic Endodontics',
  location: {
    address: 'S-182, Greater Kailash 1, New Delhi',
    area: 'Greater Kailash - 1',
    city: 'New Delhi',
    fullAddress: 'S-182, Greater Kailash 1, New Delhi - 110048',
    mapUrl: 'https://maps.app.goo.gl/XxC1Ey2ESTqvFxpb9',
    cardTitle: 'The Boutique',
    hoverText: 'View Location',
  },
  contact: {
    phone: '+919818683664',
    whatsapp: '+919818683664',
    email: 'info@dentisterie.in',
    phoneCardTitle: 'Call to book an appointment',
    phoneHoverText: 'Call Now',
    whatsappCardTitle: 'Instant Messaging',
    whatsappCardSubtitle: 'Chat on WhatsApp to book',
    whatsappHoverText: 'Chat Now',
  },
  hours: {
    weekdays: 'Monday — Sunday',
    time: '10:00 AM — 07:00 PM',
    full: 'Monday to Sunday: 10:00 AM — 07:00 PM',
    cardTitle: 'Clinic Hours',
  },
  contactSection: {
    badge: {
      icon: 'StarIcon',
      text: 'Guest Relations',
    },
    heading: {
      line1: 'Experience',
      line2: 'Luxury Care',
    },
    description: 'Our concierge team is dedicated to curating an environment of absolute comfort and precision. Reach out to schedule your private consultation.',
    form: {
      title: 'Request Consultation',
      subtitle: 'A bespoke experience awaits you.',
      fields: {
        fullName: {
          label: 'Full Name',
          placeholder: 'Alexander Pierce',
        },
        phone: {
          label: 'Phone Number',
          placeholder: '+91 00000 00000',
        },
        email: {
          label: 'Email Address',
          placeholder: 'alexander@luxury.com',
        },
        date: {
          label: 'Preferred Date',
        },
        timeSlot: {
          label: 'Preferred Time Slot',
          defaultOption: 'Select a slot',
          options: [
            { value: '10-1', label: '10:00 AM — 01:00 PM' },
            { value: '1-4', label: '01:00 PM — 04:00 PM' },
            { value: '4-7', label: '04:00 PM — 07:00 PM' },
          ],
        },
      },
      button: {
        text: 'Reserve Consultation',
        loadingTimeout: 1500,
      },
      privacy: {
        text: 'Confidential & Private',
      },
      success: {
        title: 'Sent with Care',
        message: 'Thank you for your consultation request. Our guest relations team will contact you shortly to confirm your visit.',
        buttonText: 'Send another request',
      },
    },
  },
  highlights: [
    { label: '17+ Years', description: 'Experience' },
    { label: 'Micro-Precision', description: '20x Magnification' },
    { label: 'Italy Trained', description: 'International Expertise' },
    { label: 'Digital Lab', description: 'In-House CAD-CAM' },
    { label: 'Ethical Care', description: 'Patient-First Approach' },
  ],
  philosophy: {
    title: 'Our Clinical Promise',
    points: [
      'Microscopic Integrity',
      'Compassionate Comfort',
      'Italian Protocols',
      'Bespoke Smile Mapping',
    ],
  },
};


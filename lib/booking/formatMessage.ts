import { BookingRequest } from './types';

/** Plain-text summary of a booking, used for the WhatsApp fallback. */
export function formatBookingMessage(req: BookingRequest): string {
  const lines = [
    'Hello Dentisterie, I would like to book a consultation.',
    `Name: ${req.fullName}`,
    `Phone: ${req.phone}`,
    req.email && `Email: ${req.email}`,
    req.treatment && `Treatment: ${req.treatment}`,
    req.date && `Preferred date: ${req.date}`,
    req.timeSlot && `Preferred time: ${req.timeSlot}`,
    req.message && `Note: ${req.message}`,
  ];
  return lines.filter(Boolean).join('\n');
}

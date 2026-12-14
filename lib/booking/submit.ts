import { CLINIC_INFO } from '@/data/clinic';
import { formatBookingMessage } from './formatMessage';
import { BookingRequest, BookingResult } from './types';

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

/**
 * Sends a booking request.
 * With NEXT_PUBLIC_WEB3FORMS_KEY set, it is emailed to the clinic through Web3Forms (free plan).
 * Without a key, or if the email service fails, WhatsApp opens with the details filled in.
 */
export async function submitBooking(req: BookingRequest): Promise<BookingResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  if (accessKey) {
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New consultation request from ${req.fullName}`,
          from_name: 'Dentisterie website',
          ...req,
        }),
      });
      const data = await res.json();
      if (data.success) return { ok: true, via: 'email' };
    } catch {
      // fall through to WhatsApp
    }
  }

  return openWhatsApp(req);
}

function openWhatsApp(req: BookingRequest): BookingResult {
  const url = `https://wa.me/${CLINIC_INFO.contact.whatsapp}?text=${encodeURIComponent(formatBookingMessage(req))}`;
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (!win) window.location.href = url;
  return { ok: true, via: 'whatsapp' };
}

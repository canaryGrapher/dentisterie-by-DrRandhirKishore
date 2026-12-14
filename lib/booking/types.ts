export interface BookingRequest {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  treatment: string;
  message: string;
}

export type BookingResult =
  | { ok: true; via: 'email' }
  | { ok: true; via: 'whatsapp' }
  | { ok: false; error: string };

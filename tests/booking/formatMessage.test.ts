import { describe, expect, it } from 'vitest';
import { formatBookingMessage } from '@/lib/booking/formatMessage';

const base = { fullName: 'Asha', phone: '9999999999', email: '', date: '', timeSlot: '', treatment: '', message: '' };

describe('formatBookingMessage', () => {
  it('includes name and phone', () => {
    const text = formatBookingMessage(base);
    expect(text).toContain('Name: Asha');
    expect(text).toContain('Phone: 9999999999');
  });

  it('leaves out empty optional fields', () => {
    expect(formatBookingMessage(base)).not.toContain('Email:');
  });

  it('includes optional fields when filled', () => {
    const text = formatBookingMessage({ ...base, treatment: 'Dental Implants', date: '2027-01-05' });
    expect(text).toContain('Treatment: Dental Implants');
    expect(text).toContain('Preferred date: 2027-01-05');
  });
});

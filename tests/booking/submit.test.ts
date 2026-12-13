import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { submitBooking } from '@/lib/booking/submit';

const req = { fullName: 'Asha', phone: '9999999999', email: 'a@example.com', date: '', timeSlot: '', treatment: '', message: '' };
const open = vi.fn(() => ({}));

beforeEach(() => {
  vi.stubGlobal('window', { open, location: { href: '' } });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  open.mockClear();
});

describe('submitBooking', () => {
  it('opens WhatsApp with the details when no email key is set', async () => {
    vi.stubEnv('NEXT_PUBLIC_WEB3FORMS_KEY', '');
    const result = await submitBooking(req);
    expect(result).toEqual({ ok: true, via: 'whatsapp' });
    expect(open.mock.calls[0][0]).toContain('https://wa.me/918595354050?text=');
    expect(decodeURIComponent(open.mock.calls[0][0] as string)).toContain('Name: Asha');
  });

  it('emails through Web3Forms when a key is set', async () => {
    vi.stubEnv('NEXT_PUBLIC_WEB3FORMS_KEY', 'test-key');
    const fetchMock = vi.fn(async () => ({ json: async () => ({ success: true }) }));
    vi.stubGlobal('fetch', fetchMock);
    const result = await submitBooking(req);
    expect(result).toEqual({ ok: true, via: 'email' });
    const body = JSON.parse((fetchMock.mock.calls[0] as unknown as [string, { body: string }])[1].body);
    expect(body).toMatchObject({ access_key: 'test-key', fullName: 'Asha' });
    expect(open).not.toHaveBeenCalled();
  });

  it('falls back to WhatsApp if the email service fails', async () => {
    vi.stubEnv('NEXT_PUBLIC_WEB3FORMS_KEY', 'test-key');
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('offline'); }));
    const result = await submitBooking(req);
    expect(result).toEqual({ ok: true, via: 'whatsapp' });
  });
});

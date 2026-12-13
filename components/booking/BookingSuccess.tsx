import { CheckCircledIcon } from '@radix-ui/react-icons';
import { CLINIC_INFO } from '@/data/clinic';

interface BookingSuccessProps {
  via: 'email' | 'whatsapp';
  onReset: () => void;
}

export default function BookingSuccess({ via, onReset }: BookingSuccessProps) {
  const { success } = CLINIC_INFO.contactSection.form;
  return (
    <div className="text-center space-y-4 py-8" role="status">
      <CheckCircledIcon className="w-12 h-12 text-brand-purple mx-auto" aria-hidden="true" />
      <h3 className="text-3xl font-serif-elegant italic text-brand-dark">{success.title}</h3>
      <p className="text-gray-600">
        {via === 'email'
          ? success.message
          : 'WhatsApp has opened with your details. Press send there and our team will confirm your visit.'}
      </p>
      <button type="button" onClick={onReset} className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-purple">
        {success.buttonText}
      </button>
    </div>
  );
}

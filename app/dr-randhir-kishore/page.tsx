import Image from 'next/image';
import StandardPage from '@/components/page/StandardPage';
import { DOCTOR_CONTENT } from '@/data/content/pages/doctor';
import { PAGES } from '@/data/seo';
import { DOCTOR_PHOTO } from '@/lib/site';
import { buildMetadata } from '@/lib/seo/metadata';
import { doctorSchema } from '@/lib/seo/schema';

export const metadata = buildMetadata({ ...PAGES.doctor, image: DOCTOR_PHOTO });

export default function DoctorPage() {
  return (
    <StandardPage pageKey="doctor" content={DOCTOR_CONTENT} schema={[doctorSchema()]}>
      <section className="py-16 bg-white">
        <div className="max-w-md mx-auto px-6">
          <div className="relative aspect-[4/5] rounded-[48px] overflow-hidden shadow-2xl border-[12px] border-brand-cream">
            <Image src={DOCTOR_PHOTO} fill alt="Dr. Randhir Kishore, dentist and implantologist in Greater Kailash 1, New Delhi" className="object-cover" sizes="400px" />
          </div>
        </div>
      </section>
    </StandardPage>
  );
}

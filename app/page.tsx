import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import ServicesSection from '@/components/sections/ServicesSection';
import AboutSection from '@/components/sections/AboutSection';
import SanctuarySection from '@/components/sections/SanctuarySection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/Footer';
import FlagshipLinks from '@/components/page/FlagshipLinks';
import TrustStrip from '@/components/home/TrustStrip';
import HomeFaqBlog from '@/components/home/HomeFaqBlog';
import { PAGES } from '@/data/seo';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata(PAGES.home, { absoluteTitle: true });

/** Layout follows the site structure: menu, hero, flagship cards, trust strip, treatments, FAQs and blog, visit and book. */
export default function Home() {
  return (
    <div className="min-h-screen selection:bg-brand-purple selection:text-white bg-brand-offwhite">
      <Navbar />
      <main>
        <Hero />
        <FlagshipLinks heading="Signature care at Dentisterie" />
        <TrustStrip />
        {/* id="services" keeps old /#services links working */}
        <div id="services" className="reveal">
          <ServicesSection />
        </div>
        <div className="reveal">
          <AboutSection />
        </div>
        {/* id="gallery" keeps old /#gallery links working; real cases live on /smile-gallery */}
        <div id="gallery">
          <SanctuarySection />
        </div>
        <HomeFaqBlog />
        <div className="reveal">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}

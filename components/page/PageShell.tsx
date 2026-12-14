import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

/** Shared frame for inner pages: menu, main content and footer. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-offwhite selection:bg-brand-purple selection:text-white">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

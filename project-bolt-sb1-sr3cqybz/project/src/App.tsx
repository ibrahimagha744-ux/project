import Header from './components/Header';
import Hero from './components/Hero';
import InquiryCard from './components/InquiryCard';
import AboutSection from './components/AboutSection';
import VehiclesSection from './components/VehiclesSection';
import ZonesSection from './components/ZonesSection';
import TimingsSection from './components/TimingsSection';
import RulesSection from './components/RulesSection';
import Footer from './components/Footer';

function scrollToInquiry() {
  document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="border-t border-hairline bg-cream">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <Hero onCtaClick={scrollToInquiry} />
            <div className="px-6 pb-16 lg:px-0 lg:py-24">
              <InquiryCard />
            </div>
          </div>
        </section>
        <AboutSection />
        <VehiclesSection />
        <ZonesSection />
        <TimingsSection />
        <RulesSection />
      </main>
      <Footer />
    </div>
  );
}

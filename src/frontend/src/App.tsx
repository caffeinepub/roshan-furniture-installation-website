import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { PricingSection } from './components/sections/PricingSection';
import { ReviewsSection } from './components/sections/ReviewsSection';
import { BookingSection } from './components/sections/BookingSection';
import { AboutSection } from './components/sections/AboutSection';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection />
        <ReviewsSection />
        <BookingSection />
      </main>
      <SiteFooter />
      <Toaster />
    </div>
  );
}

export default App;

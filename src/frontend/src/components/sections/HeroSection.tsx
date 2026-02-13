import { Button } from '@/components/ui/button';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { getWhatsAppLink, getPhoneLink } from '@/config/contact';

export function HeroSection() {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-installation.dim_1600x900.png"
          alt="Professional furniture installation in Mumbai"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Professional Furniture Installation in Mumbai
          </h1>
          <p className="text-xl md:text-2xl mb-6 text-muted-foreground font-medium">
            Book Your Installation Today – Fast & Professional Service
          </p>
          <p className="text-base md:text-lg mb-8 text-muted-foreground">
            Expert furniture assembly and installation services across Mumbai. From beds and wardrobes to modular
            kitchens and office setups – we handle it all with precision and care.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <Button size="lg" onClick={scrollToBooking} className="text-base">
              Book Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={getPhoneLink()}>
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>Experienced Professionals</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>Same-Day Service Available</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>All Areas in Mumbai</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

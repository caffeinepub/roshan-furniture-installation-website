import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { services } from '@/config/services';
import { ArrowRight } from 'lucide-react';

export function ServicesSection() {
  const scrollToBooking = (serviceId?: string) => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Dispatch custom event to pre-select service
      if (serviceId) {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('selectService', { detail: serviceId }));
        }, 300);
      }
    }
  };

  return (
    <section id="services" className="py-16 scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional furniture installation services in Mumbai for homes, offices, and commercial spaces
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={service.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <span className="text-4xl">{service.icon}</span>
                  {index < 2 && (
                    <img
                      src={
                        index === 0
                          ? '/assets/generated/service-wardrobe.dim_1024x1024.png'
                          : '/assets/generated/service-kitchen.dim_1024x1024.png'
                      }
                      alt={service.name}
                      className="h-16 w-16 rounded-lg object-cover"
                    />
                  )}
                </div>
                <CardTitle>{service.name}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Starting from ₹{service.startingPrice}</span>
                  <Button size="sm" variant="outline" onClick={() => scrollToBooking(service.id)}>
                    Book Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

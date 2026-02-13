import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { services } from '@/config/services';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 bg-muted/20 scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Affordable rates for professional furniture installation services in Mumbai
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {services.map((service) => (
            <Card key={service.id}>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{service.icon}</span>
                  <Badge variant="secondary">Starting Price</Badge>
                </div>
                <CardTitle className="text-xl">{service.name}</CardTitle>
                <CardDescription className="text-2xl font-bold text-foreground mt-2">
                  ₹{service.startingPrice}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Pricing Disclaimer:</strong> The prices shown are starting rates and may vary based on the
            complexity of the job, furniture size, location within Mumbai, and specific site conditions. Final pricing
            will be confirmed after assessment. Contact us for a detailed quote.
          </AlertDescription>
        </Alert>
      </div>
    </section>
  );
}

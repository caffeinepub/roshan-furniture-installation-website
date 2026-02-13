import { Card, CardContent } from '@/components/ui/card';
import { CONTACT_INFO } from '@/config/contact';
import { Award, Clock, MapPin, Shield } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose {CONTACT_INFO.businessName}?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Led by {CONTACT_INFO.ownerName}, we bring years of expertise in furniture installation across{' '}
            {CONTACT_INFO.serviceArea}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Expert Craftsmen</h3>
                <p className="text-sm text-muted-foreground">
                  Skilled professionals with years of experience in furniture assembly
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Quick Service</h3>
                <p className="text-sm text-muted-foreground">
                  Fast and efficient installation without compromising on quality
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">All Mumbai Areas</h3>
                <p className="text-sm text-muted-foreground">
                  We serve all neighborhoods across Mumbai with reliable service
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Quality Guaranteed</h3>
                <p className="text-sm text-muted-foreground">
                  Professional workmanship with attention to detail and customer satisfaction
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

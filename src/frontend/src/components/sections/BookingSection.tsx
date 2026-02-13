import { BookingForm } from '@/components/booking/BookingForm';
import { ContactActions } from '@/components/ContactActions';

export function BookingSection() {
  return (
    <section id="booking" className="py-16 bg-muted/20 scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Book Your Installation</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Fill out the form below or contact us directly via WhatsApp or phone
            </p>
            <ContactActions />
          </div>

          <BookingForm />
        </div>
      </div>
    </section>
  );
}

import { Button } from '@/components/ui/button';
import { Phone, MessageCircle } from 'lucide-react';
import { getWhatsAppLink, getPhoneLink } from '@/config/contact';

export function ContactActions() {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Button variant="outline" asChild>
        <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="mr-2 h-4 w-4" />
          WhatsApp Us
        </a>
      </Button>
      <Button variant="outline" asChild>
        <a href={getPhoneLink()}>
          <Phone className="mr-2 h-4 w-4" />
          Call Now
        </a>
      </Button>
    </div>
  );
}

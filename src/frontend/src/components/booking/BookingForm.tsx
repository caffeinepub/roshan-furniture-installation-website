import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { services } from '@/config/services';
import { useSubmitBooking } from '@/hooks/useSubmitBooking';
import { validateBookingTime } from './timeUtils';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    serviceType: '',
    preferredDate: '',
    preferredTime: '',
    additionalRequests: '',
  });

  const [validationError, setValidationError] = useState('');
  const { mutate: submitBooking, isPending, isSuccess, isError, error } = useSubmitBooking();

  // Listen for service selection from other components
  useEffect(() => {
    const handleSelectService = (event: CustomEvent) => {
      setFormData((prev) => ({ ...prev, serviceType: event.detail }));
    };
    window.addEventListener('selectService', handleSelectService as EventListener);
    return () => window.removeEventListener('selectService', handleSelectService as EventListener);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // Validate required fields
    if (!formData.name || !formData.phone || !formData.address || !formData.serviceType || !formData.preferredDate || !formData.preferredTime) {
      setValidationError('Please fill in all required fields');
      return;
    }

    // Validate 24-hour advance booking
    const dateTimeString = `${formData.preferredDate}T${formData.preferredTime}`;
    const validation = validateBookingTime(dateTimeString);
    
    if (!validation.isValid) {
      setValidationError(validation.error || 'Invalid date/time');
      return;
    }

    // Submit booking
    submitBooking({
      name: formData.name,
      contactInfo: formData.phone,
      preferredDateTime: validation.timestamp!,
      roomType: formData.serviceType,
      additionalRequests: formData.additionalRequests,
    });
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      address: '',
      serviceType: '',
      preferredDate: '',
      preferredTime: '',
      additionalRequests: '',
    });
    setValidationError('');
  };

  if (isSuccess) {
    return (
      <div className="bg-card rounded-lg p-8 shadow-lg">
        <div className="text-center">
          <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Booking Confirmed!</h3>
          <p className="text-muted-foreground mb-6">
            Thank you for booking with us. We will contact you shortly to confirm your appointment details.
          </p>
          <Button onClick={handleReset}>Book Another Service</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-lg p-6 md:p-8 shadow-lg space-y-6">
      {validationError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{validationError}</AlertDescription>
        </Alert>
      )}

      {isError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error?.message || 'Failed to submit booking. Please try again or contact us directly.'}
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="name">
          Full Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">
          Phone Number <span className="text-destructive">*</span>
        </Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+91 98765 43210"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">
          Address in Mumbai <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="address"
          placeholder="Enter your complete address in Mumbai"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          rows={3}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="serviceType">
          Service Type <span className="text-destructive">*</span>
        </Label>
        <Select value={formData.serviceType} onValueChange={(value) => setFormData({ ...formData, serviceType: value })}>
          <SelectTrigger id="serviceType">
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {services.map((service) => (
              <SelectItem key={service.id} value={service.id}>
                {service.icon} {service.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="preferredDate">
            Preferred Date <span className="text-destructive">*</span>
          </Label>
          <Input
            id="preferredDate"
            type="date"
            value={formData.preferredDate}
            onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
            min={new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferredTime">
            Preferred Time <span className="text-destructive">*</span>
          </Label>
          <Input
            id="preferredTime"
            type="time"
            value={formData.preferredTime}
            onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
            required
          />
        </div>
      </div>

      <Alert>
        <AlertDescription className="text-sm">
          <strong>Note:</strong> Bookings must be made at least 24 hours in advance. Please select a date and time that
          is at least 24 hours from now.
        </AlertDescription>
      </Alert>

      <div className="space-y-2">
        <Label htmlFor="additionalRequests">Additional Requests (Optional)</Label>
        <Textarea
          id="additionalRequests"
          placeholder="Any special instructions or requirements?"
          value={formData.additionalRequests}
          onChange={(e) => setFormData({ ...formData, additionalRequests: e.target.value })}
          rows={3}
        />
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          'Submit Booking Request'
        )}
      </Button>
    </form>
  );
}

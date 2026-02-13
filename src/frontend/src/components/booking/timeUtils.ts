export interface TimeValidation {
  isValid: boolean;
  error?: string;
  timestamp?: bigint;
}

export function validateBookingTime(dateTimeString: string): TimeValidation {
  try {
    const selectedDate = new Date(dateTimeString);
    const now = new Date();
    const minBookingTime = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours from now

    if (isNaN(selectedDate.getTime())) {
      return {
        isValid: false,
        error: 'Invalid date/time format',
      };
    }

    if (selectedDate < minBookingTime) {
      return {
        isValid: false,
        error: 'Booking must be at least 24 hours in advance. Please select a later date and time.',
      };
    }

    // Convert to nanoseconds (Time type in backend)
    const timestamp = BigInt(selectedDate.getTime()) * BigInt(1_000_000);

    return {
      isValid: true,
      timestamp,
    };
  } catch (error) {
    return {
      isValid: false,
      error: 'Failed to validate date/time',
    };
  }
}

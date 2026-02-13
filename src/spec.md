# Specification

## Summary
**Goal:** Build a clean, modern, mobile-first marketing website for “Roshan Furniture Installation” (Owner: Roshan Sharma) focused on driving online bookings for furniture installation services in Mumbai, India.

**Planned changes:**
- Create a responsive landing page with a consistent modern theme (non-blue+purple palette) and clear Mumbai service-area messaging.
- Add above-the-fold CTAs including the exact text “Book Your Installation Today – Fast & Professional Service”, plus prominent “Book Now”, “WhatsApp”, and “Call Now” actions (repeated near the booking section).
- Add a Services section listing: Bed Installation, Wardrobe Installation, Modular Kitchen Installation, TV Unit Installation, Office Furniture Setup, Dismantling & Reinstallation; include short English descriptions and a path to select each in booking.
- Implement a Pricing section with “Starting from ₹…” prices per service and a disclaimer that final pricing varies by complexity/site conditions.
- Add a Customer Reviews section with at least 3 static English testimonial cards (name + review).
- Implement an online booking form collecting exactly: Name, Phone, Address, Service Type, Preferred Date & Time; include mobile-friendly validation.
- Enforce a strict 24-hour advance booking rule in both frontend and backend with an explicit error message when violated.
- Build a single Motoko-actor backend to persist bookings and expose APIs to create a booking and list recent bookings for verification/testing.
- Connect the booking form to the backend via React Query with loading, success confirmation, and readable error states (no third-party integrations).
- Add configurable WhatsApp deep link (prefilled English message referencing Mumbai) and a tel: “Call Now” link, with contact values editable in one place.
- Implement SEO fundamentals for “Furniture Installation in Mumbai” (title, meta description, headings/copy, Mumbai references) and add LocalBusiness JSON-LD structured data.
- Add professional static images (stored in frontend assets) and use them in key sections (hero/services/testimonials) without serving images from the backend.

**User-visible outcome:** Visitors can learn about Roshan Furniture Installation in Mumbai, view services/pricing/reviews, contact via WhatsApp or phone, and submit a booking request online (only for times at least 24 hours in advance) with clear confirmation or error feedback.

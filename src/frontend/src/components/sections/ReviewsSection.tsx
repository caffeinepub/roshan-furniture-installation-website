import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Priya Mehta',
    location: 'Andheri, Mumbai',
    rating: 5,
    review:
      'Excellent service! Roshan and his team installed my entire bedroom set including wardrobe and bed. Very professional and completed the work in just 3 hours. Highly recommended!',
    initials: 'PM',
  },
  {
    name: 'Rajesh Kumar',
    location: 'Bandra, Mumbai',
    rating: 5,
    review:
      'I needed my modular kitchen installed urgently. They came the next day and did a fantastic job. The alignment was perfect and they cleaned up everything after. Great value for money!',
    initials: 'RK',
  },
  {
    name: 'Sneha Patel',
    location: 'Powai, Mumbai',
    rating: 5,
    review:
      'Very satisfied with the office furniture setup service. They assembled 6 workstations and filing cabinets efficiently. The team was punctual and respectful. Will definitely use again!',
    initials: 'SP',
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real reviews from satisfied customers across Mumbai
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {review.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.location}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{review.review}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Gallery Image */}
        <div className="max-w-4xl mx-auto rounded-lg overflow-hidden shadow-lg">
          <img
            src="/assets/generated/gallery-finished-room.dim_1600x900.png"
            alt="Completed furniture installation in Mumbai home"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}

import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    text: "بعد از اینکه مادرم دچار آلزایمر شد، زندگی ما کاملاً تغییر کرد. یارا مراقبی معرفی کرد که نه تنها حرفه‌ای بود، بلکه مثل یک عضو خانواده با مادرم رفتار می‌کرد.",
    family: "خانواده احمدی",
    location: "تهران",
    rating: 5,
  },
  {
    text: "همیشه نگران پدرم بودم که تنها زندگی می‌کند. از وقتی مراقب یارا به خانه‌اش رفت، خیالم کاملاً راحت است. پدرم هم از همراهی‌اش خیلی راضی است.",
    family: "خانواده رضایی",
    location: "اصفهان",
    rating: 5,
  },
  {
    text: "خدمات پس از جراحی یارا فوق‌العاده بود. مراقب به‌موقع داروها را می‌داد و تمرین‌های توانبخشی را با پدرم انجام می‌داد. واقعاً ممنونیم.",
    family: "خانواده محمدی",
    location: "شیراز",
    rating: 5,
  },
] as const;

function RatingStars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4 text-yellow-500 fill-yellow-500"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section-spacing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm text-primary font-medium mb-3">
            نظرات خانواده‌ها
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.5]">
            خانواده‌ها درباره یارا چه می‌گویند
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.family}
              className="bg-card rounded-2xl p-8 border hover-lift"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />

              <p className="text-sm text-muted-foreground leading-[1.9] mb-6">
                {testimonial.text}
              </p>

              <RatingStars count={testimonial.rating} />

              <div className="w-12 h-0.5 bg-primary/20 mb-4" />

              <div className="font-semibold">{testimonial.family}</div>
              <div className="text-xs text-muted-foreground">
                {testimonial.location}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

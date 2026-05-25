import Image from "next/image";
import { BadgeCheck, Star, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const caregivers = [
  {
    name: "مریم احمدی",
    image:
      "https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/caregiver-1/4641cd53d222-caregiver-1.jpg",
    rating: 4.9,
    tags: ["مراقبت آلزایمر", "همراه سالمند"],
    location: "تهران",
    experience: "۸ سال تجربه",
  },
  {
    name: "رضا محمدی",
    image:
      "https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/caregiver-2/235af78dec0d-caregiver-2.jpg",
    rating: 4.8,
    tags: ["پس از جراحی", "مراقب مقیم"],
    location: "اصفهان",
    experience: "۶ سال تجربه",
  },
  {
    name: "زهرا کریمی",
    image:
      "https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/caregiver-3/1e297152b3bc-caregiver-3.jpg",
    rating: 5.0,
    tags: ["همراهی عاطفی", "حمایت ساعتی"],
    location: "شیراز",
    experience: "۱۰ سال تجربه",
  },
  {
    name: "علی حسینی",
    image:
      "https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/caregiver-4/b739dc7c99af-caregiver-4.jpg",
    rating: 4.7,
    tags: ["مراقبت آلزایمر", "پس از جراحی"],
    location: "مشهد",
    experience: "۵ سال تجربه",
  },
];

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const totalStars = 5;

  return (
    <div className="flex items-center gap-1 mb-2">
      {Array.from({ length: totalStars }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < fullStars
              ? "text-yellow-500 fill-yellow-500"
              : i === fullStars && hasHalf
                ? "text-yellow-500 fill-yellow-500/50"
                : "text-muted-foreground/30"
          }`}
        />
      ))}
      <span className="text-sm text-muted-foreground">({rating.toFixed(1)})</span>
    </div>
  );
}

export function CaregiverShowcase() {
  return (
    <section className="section-spacing" id="caregivers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm text-primary font-medium mb-3">مراقبان ما</p>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.5]">
            مراقبان تأییدشده و معتبر
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-[1.9]">
            با سوابق، تخصص و امتیازات واقعی کاربران
          </p>
        </div>

        {/* Caregivers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {caregivers.map((caregiver) => (
            <div
              key={caregiver.name}
              className="bg-card rounded-2xl border overflow-hidden hover-lift group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={caregiver.image}
                  alt={caregiver.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Verification badge */}
                <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  تأییدشده
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-lg mb-1">{caregiver.name}</h3>

                <StarRating rating={caregiver.rating} />

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {caregiver.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Info row */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {caregiver.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {caregiver.experience}
                  </span>
                </div>

                {/* CTA */}
                <Button variant="outline" className="w-full mt-4">
                  مشاهده پروفایل
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

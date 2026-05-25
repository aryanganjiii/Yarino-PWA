import Image from "next/image";
import { Heart } from "lucide-react";

const stats = [
  { number: "۵۰۰۰+", label: "خانواده راضی" },
  { number: "۱۲۰۰+", label: "مراقب تأییدشده" },
  { number: "۲۴/۷", label: "پشتیبانی فعال" },
] as const;

export default function EmotionalSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Background image */}
      <Image
        src="https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/emotional/fe52a3e51cf7-emotional-care.jpg"
        alt="مراقبت سالمندان"
        fill
        className="object-cover opacity-20"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 gradient-primary opacity-90" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
        <Heart className="w-12 h-12 mx-auto mb-6 text-white/80" />

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.5] text-white mb-6">
          آن‌ها هرگز تنها نیستند
        </h2>

        <p className="text-lg sm:text-xl text-white/90 leading-[1.9] max-w-2xl mx-auto">
          با یارا، عزیزان سالمند شما همیشه در کنار یک مراقب حرفه‌ای، مهربان و
          معتبر هستند. ما فقط مراقبت نمی‌کنیم، بلکه ایجاد ارتباط و آرامش
          می‌کنیم.
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white">
                {stat.number}
              </div>
              <div className="text-sm text-white/70 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

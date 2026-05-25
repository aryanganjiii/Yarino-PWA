import {
  Fingerprint,
  ShieldCheck,
  Shield,
  Star,
  Headphones,
  RefreshCw,
} from "lucide-react";

const trustFeatures = [
  {
    icon: Fingerprint,
    title: "تأیید هویت چندلایه‌ای",
    description:
      "بررسی دقیق مدارک شناسایی، تأیید تخصص و سوابق حرفه‌ای هر مراقب قبل از ورود به پلتفرم",
  },
  {
    icon: ShieldCheck,
    title: "بررسی سوابق کیفری",
    description:
      "همه مراقبان از نظر سوابق کیفری و امنیتی توسط نهادهای معتبر بررسی شده‌اند",
  },
  {
    icon: Shield,
    title: "پوشش بیمه‌ای کامل",
    description:
      "تمام خدمات مراقبتی تحت پوشش بیمه حرفه‌ای قرار دارند تا خیالتان آسوده باشد",
  },
  {
    icon: Star,
    title: "امتیازدهی واقعی کاربران",
    description:
      "نظرات و امتیازات واقعی خانواده‌ها به شما کمک می‌کند بهترین مراقب را انتخاب کنید",
  },
  {
    icon: Headphones,
    title: "پشتیبانی ۲۴ ساعته",
    description:
      "تیم پشتیبانی ما شبانه‌روزی آماده پاسخگویی به سؤالات و رفع مشکلات شماست",
  },
  {
    icon: RefreshCw,
    title: "تضمین جایگزینی رایگان",
    description:
      "اگر از مراقب رضایت نداشتید، بدون هزینه اضافی مراقب جدیدی برای شما معرفی می‌کنیم",
  },
] as const;

export default function TrustSection() {
  return (
    <section id="trust" className="section-spacing">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="mb-3 block text-sm font-medium text-primary">
            چرا یارا؟
          </span>
          <h2 className="text-3xl font-bold leading-[1.5] sm:text-4xl">
            اعتماد، امنیت و آرامش خاطر
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-[1.9] text-muted-foreground">
            ما هر آنچه برای اطمینان از امنیت عزیزانتان نیاز دارید فراهم کرده‌ایم
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustFeatures.map((feature) => (
            <div
              key={feature.title}
              className="cursor-default rounded-2xl glass p-6 hover-lift"
            >
              <div className="icon-box mb-4 h-12 w-12">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-[1.9] text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

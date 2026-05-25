import { ClipboardList, UserCheck, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "۱",
    icon: ClipboardList,
    title: "ثبت درخواست مراقبت",
    description:
      "نیازها و ترجیحات خود را ثبت کنید. ما بهترین مراقبان را بر اساس شرایط شما انتخاب می‌کنیم.",
  },
  {
    number: "۲",
    icon: UserCheck,
    title: "انتخاب مراقب تأییدشده",
    description:
      "از بین مراقبان بررسی‌شده، مناسب‌ترین نفر را بر اساس امتیازات و نظرات انتخاب کنید.",
  },
  {
    number: "۳",
    icon: ShieldCheck,
    title: "دریافت حمایت ایمن و مستمر",
    description:
      "از اولین روز، پشتیبانی ۲۴ ساعته و تضمین جایگزینی رایگان در کنار شماست.",
  },
];

export function HowItWorks() {
  return (
    <section className="section-spacing" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm text-primary font-medium mb-3">روند کار</p>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.5]">
            در سه قدم ساده
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-[1.9]">
            فرآیند ساده و شفاف برای یافتن مراقب مناسب عزیزانتان
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid lg:grid-cols-3 gap-8 relative">
          {/* Connector line between cards (desktop only) */}
          <div
            className="hidden lg:block absolute top-1/2 -translate-y-1/2 w-full h-px pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute left-[16.666%] right-[50%] border-t-2 border-dashed border-primary/30" />
            <div className="absolute left-[50%] right-[16.666%] border-t-2 border-dashed border-primary/30" />
          </div>

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="text-center p-8 relative z-10">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary text-white text-2xl font-bold mb-6 mx-auto">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-8 h-8 text-primary mb-4 mx-auto">
                  <Icon className="w-8 h-8" />
                </div>

                {/* Title */}
                <h3 className="font-bold text-xl mb-3">{step.title}</h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-[1.9] max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

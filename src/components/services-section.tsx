import { Heart, Home, Brain, Activity, Clock, Smile } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "همراه سالمند",
    description:
      "مراقب حرفه‌ای برای همراهی روزانه، گفتگو و انجام امور روزمره در منزل",
  },
  {
    icon: Home,
    title: "مراقب مقیم",
    description:
      "مراقب مقیم تمام‌وقت با امکان زندگی در منزل و ارائه خدمات مراقبتی شبانه‌روزی",
  },
  {
    icon: Brain,
    title: "مراقبت آلزایمر",
    description:
      "متخصصان آموزش‌دیده برای مراقبت از بیماران آلزایمر و زوال عقل با صبر و حوصله",
  },
  {
    icon: Activity,
    title: "مراقبت پس از جراحی",
    description:
      "مراقب آموزش‌دیده برای دوره نقاهت پس از جراحی با نظارت بر داروها و توانبخشی",
  },
  {
    icon: Clock,
    title: "حمایت ساعتی سالمندان",
    description:
      "خدمات مراقبتی ساعتی برای مواقعی که نیاز به کمک چند ساعته در روز دارید",
  },
  {
    icon: Smile,
    title: "همراهی عاطفی",
    description:
      "گفتگوی روزانه، همراهی در تفریحات و ایجاد حس ارتباط و شادی برای سالمندان",
  },
] as const;

export default function ServicesSection() {
  return (
    <section id="services" className="section-spacing gradient-primary-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="mb-3 block text-sm font-medium text-primary">
            خدمات ما
          </span>
          <h2 className="text-3xl font-bold leading-[1.5] sm:text-4xl">
            مراقبتی متناسب با نیاز شما
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-[1.9] text-muted-foreground">
            مجموعه‌ای کامل از خدمات مراقبتی حرفه‌ای برای سالمندان عزیز شما
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border bg-card p-8 hover-lift"
            >
              <div className="icon-box mb-5 h-14 w-14">
                <service.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 text-lg font-bold">{service.title}</h3>
              <p className="text-sm leading-[1.9] text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

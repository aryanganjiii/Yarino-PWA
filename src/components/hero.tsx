"use client";

import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Eye,
  Shield,
  Headphones,
  RefreshCw,
  MapPin,
  Search,
} from "lucide-react";

const trustBadges = [
  { icon: ShieldCheck, label: "تأیید هویت" },
  { icon: Eye, label: "بررسی سوابق" },
  { icon: Shield, label: "پوشش بیمه" },
  { icon: Headphones, label: "پشتیبانی ۲۴/۷" },
  { icon: RefreshCw, label: "تضمین جایگزینی" },
] as const;

const careTypeOptions = [
  "همراه سالمند",
  "مراقبت آلزایمر",
  "مراقبت پس از جراحی",
  "حمایت عمومی سالمندان",
] as const;

const scheduleOptions = ["ساعتی", "روزانه", "مقیم"] as const;

const genderOptions = ["زن", "مرد", "تفاوتی ندارد"] as const;

export function Hero() {
  return (
    <section className="section-spacing relative overflow-hidden gradient-hero">
      {/* Decorative blob */}
      <div className="blob-primary w-96 h-96 top-20 -left-48" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column — Text Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <Badge variant="secondary">
                پلتفرم مراقبت معتبر از سالمندان
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.5]">
                وقتی شما آنجا نیستید،
                <br />
                یارا هست
              </h1>

              <p className="text-lg text-muted-foreground leading-[1.9] max-w-xl">
                مراقبان تأییدشده برای مراقبت از سالمندان در منزل با پشتیبانی ۲۴
                ساعته و تضمین جایگزینی
              </p>
            </div>

            {/* Search Module */}
            <div className="glass-strong rounded-2xl p-6 space-y-4">
              <p className="font-medium mb-2">جستجوی مراقب مورد اعتماد</p>

              {/* City Input */}
              <div className="relative">
                <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="text"
                  placeholder="شهر خود را وارد کنید"
                  className="pr-10"
                />
              </div>

              {/* Care Type + Schedule */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">نوع مراقبت</label>
                  <select
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      انتخاب کنید
                    </option>
                    {careTypeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium">زمان‌بندی</label>
                  <select
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      انتخاب کنید
                    </option>
                    {scheduleOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Gender + CTA */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">جنسیت مراقب</label>
                  <select
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      انتخاب کنید
                    </option>
                    {genderOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <Button className="w-full gradient-primary text-white h-[42px] text-sm font-medium">
                    <Search className="size-4" />
                    یافتن مراقب مورد اعتماد
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Hero Image */}
          <div className="relative hidden lg:block">
            <Image
              src="https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/hero/aac0cf792b35-hero-elderly.jpg"
              alt="مراقبت حرفه‌ای از سالمندان"
              width={600}
              height={700}
              className="rounded-2xl shadow-2xl object-cover w-full h-auto"
              priority
            />
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-14 flex flex-wrap gap-4 justify-center lg:justify-start items-center">
          {trustBadges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              <Icon className="size-4 shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

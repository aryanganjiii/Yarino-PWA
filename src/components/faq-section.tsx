"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "فرآیند تأیید هویت مراقبان چگونه است؟",
    answer:
      "هر مراقب باید از چندین مرحله تأیید عبور کند: بررسی مدارک شناسایی، تأیید سوابق حرفه‌ای، بررسی سوابق کیفری، مصاحبه حضوری و تست مهارت‌های مراقبتی. تنها مراقبانی که تمام مراحل را با موفقیت طی کنند در پلتفرم فعالیت می‌کنند.",
  },
  {
    question: "آیا خدمات یارا تحت پوشش بیمه است؟",
    answer:
      "بله، تمام خدمات مراقبتی ارائه‌شده از طریق یارا تحت پوشش بیمه حرفه‌ای قرار دارند. این بیمه شامل مسئولیت مدنی و حوادث کاری می‌شود تا خیال شما و مراقب هر دو آسوده باشد.",
  },
  {
    question: "هزینه خدمات مراقبتی چقدر است؟",
    answer:
      "هزینه خدمات بسته به نوع مراقبت، زمان‌بندی و تجربه مراقب متفاوت است. شما می‌توانید پس از ثبت درخواست، از پیشنهادات قیمت‌گذاری مختلف مراقبان مطلع شوید و مناسب‌ترین گزینه را انتخاب کنید.",
  },
  {
    question: "اگر از مراقب رضایت نداشتم چه کار کنم؟",
    answer:
      "تضمین جایگزینی رایگان یکی از مهم‌ترین تعهدات ماست. اگر به هر دلیلی از مراقب رضایت نداشتید، کافی است با پشتیبانی تماس بگیرید تا در کمترین زمان ممکن مراقب جدیدی برای شما معرفی کنیم.",
  },
  {
    question: "آیا امکان لغو خدمات وجود دارد؟",
    answer:
      "بله، شما می‌توانید در هر زمان خدمات خود را لغو کنید. شرایط لغو بسته به نوع قرارداد و زمان اطلاع‌رسانی متفاوت است. تیم پشتیبانی ما در این مسیر همراه شماست تا بهترین راهکار را ارائه دهد.",
  },
] as const;

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <section id="faq" className="section-spacing">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm text-primary font-medium mb-3">
            سوالات متداول
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.5]">
            پاسخ به سوالات شما
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-card rounded-xl border overflow-hidden"
              >
                {/* Question button */}
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between p-5 text-right hover:bg-muted/50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Answer */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "max-h-96"
                      : "max-h-0 overflow-hidden"
                  }`}
                >
                  <p className="px-5 pb-5 text-sm text-muted-foreground leading-[1.9]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

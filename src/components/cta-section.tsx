import { ArrowLeft } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section-spacing" id="become-caregiver">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl gradient-primary p-12 sm:p-16 lg:p-20 text-center">
          {/* Decorative blobs */}
          <div className="blob-primary absolute -top-32 -right-32 w-64 h-64 blur-3xl opacity-30" />
          <div className="blob-primary absolute -bottom-32 -left-32 w-64 h-64 blur-3xl opacity-30" />

          {/* Content */}
          <div className="relative z-10">
            <span className="text-sm text-white/80 font-medium mb-3 block">
              شروع کنید
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.5] mb-4">
              همین امروز مراقب مورد اعتماد خود را بیابید
            </h2>
            <p className="text-lg text-white/80 leading-[1.9] mb-8 max-w-xl mx-auto">
              ثبت‌نام رایگان است و تنها چند دقیقه زمان می‌برد
            </p>
            <div>
              <button className="bg-white text-primary hover:bg-white/90 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center">
                <ArrowLeft className="w-5 h-5 ml-2" />
                شروع کنید
              </button>
            </div>
            <a
              href="#"
              className="text-sm text-white/70 mt-4 inline-block hover:text-white transition"
            >
              یا به عنوان مراقب ثبت‌نام کنید
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

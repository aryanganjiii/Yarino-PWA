import { Phone, Mail, MapPin, Instagram, MessageCircle } from "lucide-react";

const serviceLinks = [
  "همراه سالمند",
  "مراقب مقیم",
  "مراقبت آلزایمر",
  "مراقبت پس از جراحی",
  "حمایت ساعتی",
];

const trustLinks = [
  "فرآیند تأیید مراقبان",
  "سیاست حفظ حریم خصوصی",
  "شرایط استفاده",
  "پوشش بیمه‌ای",
  "تضمین جایگزینی",
];

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 - YARA brand */}
          <div>
            <span className="text-2xl font-bold text-primary mb-4 block">
              YARA
            </span>
            <p className="text-sm text-muted-foreground leading-[1.9] mb-4">
              پلتفرم مراقبت معتبر از سالمندان. ما خانواده‌ها را به مراقبان
              حرفه‌ای و تأییدشده متصل می‌کنیم.
            </p>
          </div>

          {/* Column 2 - Services */}
          <div>
            <h3 className="font-semibold mb-4">خدمات</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Trust & Security */}
          <div>
            <h3 className="font-semibold mb-4">اعتماد و امنیت</h3>
            <ul className="space-y-2">
              {trustLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="font-semibold mb-4">تماس با ما</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <span>۰۲۱-۱۲۳۴۵۶۷۸</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                <span>info@yara.ir</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>تهران، خیابان ولیعصر</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="py-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            تمامی حقوق مادی و معنوی این وبسایت متعلق به یارا است.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              aria-label="Telegram"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              aria-label="Phone"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import Image from "next/image";
import {
  Activity,
  BadgeCheck,
  Brain,
  ChevronDown,
  ClipboardCheck,
  Fingerprint,
  Handshake,
  Headphones,
  Heart,
  Home,
  MapPin,
  Menu,
  X,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  Users,
} from "lucide-react";

const heroImage = "/images/hero.png";

const serviceImages = [
  "https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/caregiver-1/4641cd53d222-caregiver-1.jpg",
  "https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/caregiver-2/235af78dec0d-caregiver-2.jpg",
  "https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/caregiver-3/1e297152b3bc-caregiver-3.jpg",
  "https://noqte-public.s3.ir-thr-at1.arvanstorage.ir/proj-019e545b-5263-7381-8192-69234f0a4d67/images/caregiver-4/b739dc7c99af-caregiver-4.jpg",
];

const careBadges = [
  { icon: ShieldCheck, text: "احراز هویت تأیید شده" },
  { icon: Fingerprint, text: "بررسی سوابق کیفری" },
  { icon: ClipboardCheck, text: "بیمه مسئولیت" },
  { icon: Headphones, text: "پشتیبانی ۲۴/۷" },
  { icon: BadgeCheck, text: "امتیاز کاربران واقعی" },
  { icon: Sparkles, text: "ضمانت جایگزینی رایگان" },
];

const services = [
  { title: "همراه سالمند", icon: Users, img: 0, text: "همراهی و همصحبتی برای آرامش روزانه سالمند" },
  { title: "مراقب شبانه‌روزی", icon: Home, img: 1, text: "مراقبت کامل و قابل اعتماد در منزل ۲۴ ساعته" },
  { title: "مراقبت از آلزایمر", icon: Brain, img: 2, text: "مراقبت تخصصی از سالمندان مبتلا به آلزایمر" },
  { title: "مراقبت بعد از عمل", icon: Activity, img: 3, text: "کمک‌های لازم پس از عمل جراحی و دوران نقاهت" },
  { title: "پشتیبانی ساعتی", icon: Headphones, img: 0, text: "کمک‌های مورد نیاز در ساعات مشخص روز" },
  { title: "همراهی عاطفی", icon: Heart, img: 1, text: "ایجاد ارتباط صمیمانه و کاهش تنهایی" },
];

const caregivers = [
  { name: "سارا امینی", city: "تهران", rating: "۴.۹", exp: "۵ سال تجربه", img: 0, tags: ["همراه سالمند", "آلزایمر"] },
  { name: "فاطمه رضایی", city: "کرج", rating: "۴.۸", exp: "۳ سال تجربه", img: 1, tags: ["مراقبت روزانه", "بعد از عمل"] },
  { name: "مریم حسینی", city: "اصفهان", rating: "۴.۹", exp: "۷ سال تجربه", img: 2, tags: ["پشتیبانی", "همراهی"] },
  { name: "نرگس محمدی", city: "مشهد", rating: "۴.۷", exp: "۴ سال تجربه", img: 3, tags: ["مراقب مقیم", "پرستاری"] },
];

const testimonials = [
  { family: "خانواده احمدی", city: "تهران", text: "پدرمان بعد از مدت‌ها دوباره آرامش گرفت. مراقب یارا دقیق، مهربان و قابل اعتماد بود." },
  { family: "خانواده موسوی", city: "اصفهان", text: "پشتیبانی ۲۴ ساعته برای ما که خارج از ایران هستیم خیلی خیالمان را راحت کرد." },
  { family: "خانواده رحمانی", city: "شیراز", text: "تجربه‌ای انسانی و حرفه‌ای؛ از معرفی مراقب تا پیگیری کیفیت همه چیز منظم بود." },
];

const faqs = [
  "آیا همه مراقبان یارا تأیید می‌شوند؟",
  "چگونه از امنیت و صحت اطلاعات مطمئن هستیم؟",
  "پشتیبانی در چه ساعاتی پاسخگوست؟",
  "هزینه خدمات چگونه محاسبه می‌شود؟",
  "چگونه درخواست خود را ثبت کنم؟",
  "آیا امکان تعویض مراقب وجود دارد؟",
];

function Stars() {
  return (
      <div className="stars" aria-label="امتیاز پنج ستاره">
        {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
      </div>
  );
}


const dropdownOptions = {
  city: ["تهران", "کرج", "اصفهان", "مشهد", "شیراز", "تبریز", "رشت", "قم"],
  care: ["همراه سالمند", "مراقبت آلزایمر", "مراقبت بعد از عمل", "مراقب شبانه‌روزی"],
  schedule: ["ساعتی", "روزانه", "شبانه‌روزی"],
  gender: ["همه", "خانم", "آقا"],
};

type DropdownFieldProps = {
  label: string;
  placeholder: string;
  options: string[];
  icon?: ReactNode;
};

function DropdownField({ label, placeholder, options, icon }: DropdownFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const dropdownRef = useRef<HTMLLabelElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectOption = (option: string) => {
    setSelected(option);
    setIsOpen(false);
  };

  const clearSelection = (event: MouseEvent | KeyboardEvent) => {
    event.stopPropagation();
    setSelected("");
  };

  return (
      <label className="dropdown-field" ref={dropdownRef}>
        <span>{label}</span>
        <div className={isOpen ? "custom-dropdown custom-dropdown-open" : "custom-dropdown"}>
          <button
              className="dropdown-trigger"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="dropdown-selected-list">
              {icon && <span className="dropdown-leading-icon">{icon}</span>}
              {selected ? (
                  <span className="dropdown-chip" onClick={(event) => event.stopPropagation()}>
                    {selected}
                    <span
                        role="button"
                        tabIndex={0}
                        aria-label={`حذف ${selected}`}
                        className="dropdown-chip-remove"
                        onClick={clearSelection}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            clearSelection(event);
                          }
                        }}
                    >
                      ×
                    </span>
                  </span>
              ) : (
                  <span className="dropdown-placeholder">{placeholder}</span>
              )}
            </span>
            <ChevronDown className="dropdown-chevron" />
          </button>

          {isOpen && (
              <div className="dropdown-list" role="listbox" aria-label={label}>
                {options.length > 0 ? options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        className={selected === option ? "dropdown-option dropdown-option-active" : "dropdown-option"}
                        onClick={() => selectOption(option)}
                    >
                      {option}
                    </button>
                )) : (
                    <div className="dropdown-empty">گزینه‌ای برای نمایش وجود ندارد</div>
                )}
              </div>
          )}
        </div>
      </label>
  );
}

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
      <main className="yara-page">
        <div className="side-steps" aria-hidden="true">
          {[
            "ناوبری",
            "هیرو",
            "اعتماد",
            "خدمات",
            "چگونه کار می‌کند",
            "مراقبان تأیید شده",
            "بخش احساسی",
            "نظرات مشتریان",
            "سوالات متداول",
            "دعوت به اقدام",
            "پاورقی",
          ].map((item, index) => (
              <div className="side-step" key={item}>
                <span>{index + 1}</span>
                <small>{item}</small>
              </div>
          ))}
        </div>

        <div className="site-shell">
          <header className="topbar">
            <a className="brand" href="#" onClick={closeMobileMenu}>
              یارا
            </a>

            <nav
                id="mobile-navigation"
                className={isMobileMenuOpen ? "nav-menu nav-menu-open" : "nav-menu"}
            >
              <div className="mobile-menu-panel-head">
                <div className="mobile-menu-brand-block">
                  <strong>یارا</strong>
                  <span>مراقب مطمئن برای عزیزان شما</span>
                </div>
                <button
                    className="mobile-menu-close"
                    type="button"
                    aria-label="بستن منو"
                    onClick={closeMobileMenu}
                >
                  <X />
                </button>
              </div>

              <div className="mobile-menu-divider" />

              <div className="nav-links">
                <a href="#services" onClick={closeMobileMenu}>خدمات ما</a>
                <a href="#how" onClick={closeMobileMenu}>چگونه کار می‌کند</a>
                <a href="#caregivers" onClick={closeMobileMenu}>به مراقب بپیوندید</a>
                <a href="#login" onClick={closeMobileMenu}>ورود / ثبت نام</a>
              </div>

              <a className="mobile-menu-cta" href="#search" onClick={closeMobileMenu}>
                یافتن مراقب مطمئن
              </a>
            </nav>

            <a className="top-cta" href="#search" onClick={closeMobileMenu}>یافتن مراقب</a>

            <button
                className="mobile-menu"
                type="button"
                aria-label={isMobileMenuOpen ? "بستن منو" : "باز کردن منو"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              <Menu />
            </button>
          </header>

          <section className="hero-section" id="search">
            <div className="hero-photo">
              <Image src={heroImage} alt="مراقبت حرفه‌ای از سالمند در منزل" fill priority className="object-cover" />
            </div>
            <div className="hero-copy">
              <h1>وقتی نمی‌توانید کنارش باشید،<br />یارا کنار آنهاست.</h1>
              <p>مراقبان تأیید شده برای مراقبت از سالمندان در منزل با پشتیبانی ۲۴ ساعته و ضمانت جایگزینی.</p>
            </div>
          </section>

          <section className="search-card" aria-label="جستجوی مراقب">
            <DropdownField label="شهر" placeholder="انتخاب شهر" options={dropdownOptions.city} icon={<MapPin />} />
            <DropdownField label="نوع مراقبت" placeholder="انتخاب نوع" options={dropdownOptions.care} />
            <DropdownField label="برنامه زمانی" placeholder="ساعتی / روزانه / شبانه‌روزی" options={dropdownOptions.schedule} />
            <DropdownField label="جنسیت مراقب" placeholder="همه" options={dropdownOptions.gender} />
            <button><Search />یافتن مراقب مطمئن</button>
          </section>

          <section className="pill-row">
            {careBadges.map(({ icon: Icon, text }) => <div className="trust-pill" key={text}><Icon />{text}</div>)}
          </section>

          <section className="trust-icons" id="trust">
            {careBadges.map(({ icon: Icon, text }) => <div key={text}><span><Icon /></span><b>{text}</b></div>)}
          </section>

          <section className="section-block" id="services">
            <h2>خدمات مراقبتی ما</h2>
            <div className="service-grid">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                    <article className="service-card" key={service.title}>
                      <div className="service-img"><Image src={serviceImages[service.img]} alt={service.title} fill className="object-cover" /></div>
                      <span><Icon /></span>
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                    </article>
                );
              })}
            </div>
          </section>

          <section className="section-block compact" id="how">
            <h2>چگونه کار می‌کند؟</h2>
            <div className="steps-grid">
              <article><strong>۱</strong><ClipboardCheck /><h3>درخواست مراقبت ثبت کنید</h3><p>نیازها و شرایط سالمند را در چند دقیقه وارد کنید.</p></article>
              <article><strong>۲</strong><UserCheck /><h3>مراقب تأیید شده انتخاب کنید</h3><p>پروفایل، امتیاز و تخصص مراقبان را مقایسه کنید.</p></article>
              <article><strong>۳</strong><Handshake /><h3>با آرامش شروع کنید</h3><p>یارا کیفیت کار را پیگیری می‌کند و کنار شما می‌ماند.</p></article>
            </div>
          </section>

          <section className="section-block" id="caregivers">
            <h2>مراقبان تأیید شده</h2>
            <div className="caregiver-grid">
              {caregivers.map((person) => (
                  <article className="caregiver-card" key={person.name}>
                    <div className="avatar-wrap"><Image src={serviceImages[person.img]} alt={person.name} fill className="object-cover" /></div>
                    <div className="caregiver-info">
                      <h3>{person.name}</h3>
                      <p>{person.city} · {person.exp}</p>
                      <div className="rating"><Stars /><span>{person.rating}</span></div>
                      <div className="mini-tags">{person.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                      <b><ShieldCheck />تأیید شده</b>
                    </div>
                  </article>
              ))}
            </div>
            <a href="#" className="outline-link">مشاهده همه مراقبان</a>
          </section>

          <section className="emotion-band">
            <div className="emotion-img"><Image src={heroImage} alt="تماس تصویری خانواده با سالمند" fill className="object-cover" /></div>
            <div>
              <h2>آنها هرگز تنها نیستند.</h2>
              <p>با مراقبان قابل اعتماد یارا و پشتیبانی ۲۴ ساعته، همیشه در کنار عزیزانتان هستیم.</p>
              <a href="#search">همین حالا درخواست دهید</a>
            </div>
          </section>

          <section className="section-block testimonial-section">
            <h2>آنچه خانواده‌ها می‌گویند</h2>
            <div className="testimonial-grid">
              {testimonials.map((item) => (
                  <article key={item.family}>
                    <div className="quote-avatar"><Users /></div>
                    <h3>{item.family}</h3>
                    <small>{item.city}</small>
                    <Stars />
                    <p>{item.text}</p>
                  </article>
              ))}
            </div>
          </section>

          <section className="faq-section">
            <h2>سوالات متداول</h2>
            <div className="faq-grid">
              {faqs.map((question) => <details key={question}><summary>{question}<ChevronDown /></summary><p>تیم پشتیبانی یارا بعد از ثبت درخواست، تمام جزئیات را با شما بررسی می‌کند و گزینه مناسب را پیشنهاد می‌دهد.</p></details>)}
            </div>
          </section>

          <section className="final-cta">
            <div>
              <h2>امروز مراقبتی را پیدا کنید که به او اعتماد دارید</h2>
              <p>درخواست شما رایگان است و یارا قدم‌به‌قدم همراهتان می‌ماند.</p>
            </div>
            <a href="#search">الان شروع کنید</a>
          </section>

          <footer className="footer">
            <div><b>یارا</b><p>پلتفرم معتبر مراقبت از سالمندان در منزل، با تمرکز بر اعتماد، امنیت و آرامش خانواده‌ها.</p></div>
            <ul><li>درباره یارا</li><li>فرآیند تأیید مراقبان</li><li>راهنمای خانواده‌ها</li></ul>
            <ul><li>خدمات مراقبتی</li><li>پشتیبانی خانواده</li><li>ثبت‌نام مراقبان</li></ul>
            <address><Phone />۰۲۱-۹۱۰۰-YARA<br /><MessageCircle />info@yara.care</address>
          </footer>
        </div>
      </main>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const navLinks = [
  { label: "خدمات", href: "#services" },
  { label: "روند کار", href: "#how-it-works" },
  { label: "مراقب شوید", href: "#become-caregiver" },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="text-primary text-xl font-bold select-none">
          یارا
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" asChild>
            <a href="#login">ورود</a>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <a href="#signup">ثبت‌نام</a>
          </Button>
          <Button variant="default" size="sm" asChild>
            <a href="#find-caregiver">یافتن مراقب</a>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="باز کردن منو">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-72">
              <SheetTitle className="sr-only">منوی ناوبری</SheetTitle>

              <div className="flex flex-col gap-6 pt-4">
                {/* Logo */}
                <a
                  href="#"
                  onClick={() => setOpen(false)}
                  className="text-primary text-xl font-bold select-none"
                >
                  YARA
                </a>

                {/* Mobile Nav Links */}
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                {/* Mobile Actions */}
                <div className="flex flex-col gap-2 border-t pt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="justify-start"
                    asChild
                  >
                    <a href="#login" onClick={() => setOpen(false)}>
                      ورود
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start"
                    asChild
                  >
                    <a href="#signup" onClick={() => setOpen(false)}>
                      ثبت‌نام
                    </a>
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    className="w-full"
                    asChild
                  >
                    <a href="#find-caregiver" onClick={() => setOpen(false)}>
                      یافتن مراقب
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

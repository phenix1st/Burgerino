import { useState } from 'react';
import logo from '../assets/logo.jpg';

const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "من نحن", href: "#about" },
  { label: "قائمة الطعام", href: "#menu" },
  { label: "العروض", href: "#offers" },
  { label: "آراء الزبائن", href: "#reviews" },
  { label: "اتصل بنا", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-heading bg-background shadow-md">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-3 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 font-display-lg text-3xl md:text-4xl text-primary uppercase italic leading-none tracking-tight">
          <img src={logo} alt="Burgerino Logo" className="w-10 h-10 object-contain rounded-full border-2 border-heading" />
          <span>Burgerino</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-1 items-center">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-heading font-bold hover:text-primary hover:bg-surface-cream transition-all px-4 py-2 rounded text-sm"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/213561880211"
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold px-5 py-2.5 border-2 border-heading retro-shadow-hard hard-press text-sm"
          >
            <span className="material-symbols-outlined text-base">chat</span>
            اطلب الآن
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 border-2 border-heading bg-white"
            aria-label="القائمة"
          >
            <span className="material-symbols-outlined">{open ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-background border-t-4 border-heading">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 text-heading font-bold border-b border-card-border hover:bg-surface-cream hover:text-primary transition-colors text-base"
            >
              {l.label}
            </a>
          ))}
          <div className="p-4">
            <a
              href="https://wa.me/213561880211"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-primary text-white font-bold px-5 py-3 border-2 border-heading w-full"
            >
              <span className="material-symbols-outlined text-base">chat</span>
              اطلب عبر واتساب
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

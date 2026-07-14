import logo from '../assets/logo.jpg';

const footerLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "من نحن", href: "#about" },
  { label: "قائمة الطعام", href: "#menu" },
  { label: "العروض", href: "#offers" },
  { label: "آراء الزبائن", href: "#reviews" },
  { label: "اتصل بنا", href: "#contact" },
  { label: "سياسة الخصوصية", href: "#" },
  { label: "الشروط والأحكام", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-heading border-t-8 border-primary">
      {/* Top striped bar */}
      <div className="section-divider" />

      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 font-display-lg text-4xl text-primary uppercase italic mb-3 leading-none">
            <img src={logo} alt="Burgerino Logo" className="w-12 h-12 object-contain rounded-full border-2 border-primary" />
            <span>Burgerino</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-6">
            أفضل برغر في المدينة. لحم طازج، مكونات عالية الجودة، أسعار في متناول الجميع.
          </p>
          <div className="flex gap-3">
            {[
              { icon: "📸", label: "إنستغرام", href: "https://www.instagram.com/_burgerino_/" },
              { icon: "🎵", label: "تيك توك", href: "https://www.tiktok.com/@burgerino05?_t=8rJFg8ZTUAC&_r=1&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGny9t-Zks9rJDfrfSgyz1OM1m-7KcuFpiTEVHv3SVmVC9BSP0V-sDYSLjwxek_aem_FYgSPNqCQjGsnDcEEJYB2w" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                title={s.label}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-white/10 border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all text-lg"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation links */}
        <div>
          <div className="font-bold text-white uppercase tracking-wider text-sm mb-4 border-b-2 border-primary pb-2">
            روابط سريعة
          </div>
          <div className="grid grid-cols-2 gap-2">
            {footerLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-white/60 hover:text-primary transition-colors text-sm font-semibold py-1"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact info */}
        <div>
          <div className="font-bold text-white uppercase tracking-wider text-sm mb-4 border-b-2 border-primary pb-2">
            تواصل معنا
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <a href="tel:0561880211" className="flex items-center gap-3 text-white/60 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-primary text-base">call</span>
                <span className="text-sm">0561880211</span>
              </a>
              <a href="tel:0664854993" className="flex items-center gap-3 text-white/60 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-primary text-base">call</span>
                <span className="text-sm">0664854993</span>
              </a>
              <a href="tel:0674089862" className="flex items-center gap-3 text-white/60 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-primary text-base">call</span>
                <span className="text-sm">0674089862</span>
              </a>
            </div>
            <a
              href="https://wa.me/213561880211"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/60 hover:text-[#25D366] transition-colors"
            >
              <span className="text-[#25D366] text-base">💬</span>
              <span className="text-sm">واتساب (0561880211)</span>
            </a>
            <a
              href="https://mail.google.com/mail/u/0/?su=Burgerino&body=Burgerino+on+Google+Maps%0Ahttps://maps.app.goo.gl/5A1m3vdaqDFSzsT98&hl=en&gl=dz&url=https://maps.app.goo.gl/5A1m3vdaqDFSzsT98&fs=1&tf=cm"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/60 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-primary text-base">mail</span>
              <span className="text-sm">راسلنا عبر البريد الإلكتروني</span>
            </a>
            <div className="flex items-center gap-3 text-white/60">
              <span className="material-symbols-outlined text-primary text-base">schedule</span>
              <div className="text-sm flex flex-col gap-0.5">
                <span>طيلة الأسبوع: 11:00 ص – 11:00 م</span>
                <span>الجمعة: 5:00 م – 11:30 م</span>
                <span className="text-red-400">الإثنين: مغلق</span>
              </div>
            </div>
            <a
              href="https://maps.app.goo.gl/5A1m3vdaqDFSzsT98"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/60 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-primary text-base">location_on</span>
              <span className="text-sm">شارع مسجد أبو بكر الصديق الزمالة، باتنة</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t-4 border-white/10 py-6 px-5 md:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-sm text-center">
          © 2024 Burgerino. جميع الحقوق محفوظة.
        </p>
        <div className="bg-primary text-white px-4 py-1 font-bold border-2 border-white/20 uppercase text-xs">
          MADE WITH 🧡 & EXTRA KETCHUP
        </div>
      </div>
    </footer>
  );
}

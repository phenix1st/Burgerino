export default function OrderNow() {
  const WHATSAPP = "https://wa.me/213561880211?text=مرحبا، أريد أن أطلب من Burgerino";
  const PHONE = "tel:0561880211";

  return (
    <section className="py-24 bg-heading border-y-4 border-primary overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="checkered-top-orange w-full h-full" style={{ backgroundSize: "30px 30px" }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-5 text-center">
        {/* Badge */}
        <div className="inline-block bg-primary px-6 py-2 border-4 border-white retro-shadow-hard mb-8 rotate-1 font-bold text-white uppercase">
          📲 اطلب الآن
        </div>

        <h2 className="font-display-lg text-4xl md:text-6xl text-white uppercase italic mb-4">
          جاهز<br /><span className="text-primary">للطلب؟</span>
        </h2>
        <p className="text-white/70 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
          تواصل معنا مباشرة عبر واتساب أو الهاتف وسنكون سعداء بتحضير طلبك في أقل من 10 دقائق!
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xl py-5 px-10 border-4 border-white retro-shadow-hard hard-press"
          >
            <span className="text-2xl">💬</span>
            واتساب
          </a>
          <a
            href={PHONE}
            className="flex items-center justify-center gap-3 bg-white hover:bg-surface-cream text-heading font-bold text-xl py-5 px-10 border-4 border-white retro-shadow-hard hard-press"
          >
            <span className="material-symbols-outlined">call</span>
            اتصل بنا
          </a>
        </div>

        {/* Hours reminder */}
        <div className="mt-12 inline-flex flex-col items-center gap-1 bg-white/10 border-2 border-white/20 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">schedule</span>
            <span className="text-white font-semibold">ساعات العمل: طيلة الأسبوع 11:00 ص – 11:00 م</span>
          </div>
          <span className="text-white/80 text-sm">الجمعة: 5:00 م – 11:30 م | الإثنين: مغلق ❌</span>
        </div>
      </div>
    </section>
  );
}

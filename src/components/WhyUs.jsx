const reasons = [
  { icon: "🍔", title: "لحم طازج", desc: "نستخدم أجود أنواع اللحوم الطازجة يومياً. لا تجميد، لا مواد حافظة." },
  { icon: "🍟", title: "بطاطا مقرمشة", desc: "بطاطا ذهبية مقرمشة تُحضَّر لحظة طلبك للحفاظ على القرمشة." },
  { icon: "🧀", title: "مكونات عالية الجودة", desc: "نختار كل مكوّن بعناية فائقة لضمان أعلى مستوى من الجودة." },
  { icon: "🚀", title: "تحضير سريع", desc: "نحترم وقتك! طلبك يُحضَّر في أقل من 10 دقائق." },
  { icon: "💰", title: "أسعار مناسبة", desc: "جودة عالية بأسعار في متناول الجميع. قيمة حقيقية لكل دينار." },
  { icon: "✅", title: "لحوم حلال", desc: "جميع منتجاتنا حلال 100% ومعتمدة رسمياً." },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-heading px-6 py-2 border-4 border-heading retro-shadow-hard font-bold text-white uppercase mb-4 rotate-1">
            مميزاتنا
          </div>
          <h2 className="font-display-lg text-4xl md:text-5xl text-heading uppercase italic">
            لماذا <span className="text-primary">Burgerino</span>؟
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="group bg-white border-4 border-card-border p-8 retro-shadow-orange hover:-translate-y-2 hover:border-primary transition-all cursor-default"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform inline-block">
                {r.icon}
              </div>
              <h3 className="font-bold text-xl text-heading mb-2">{r.title}</h3>
              <p className="text-body-text text-sm leading-relaxed">{r.desc}</p>
              <div className="mt-4 w-12 h-1 bg-primary group-hover:w-full transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

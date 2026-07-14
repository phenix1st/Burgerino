export default function About() {
  return (
    <section id="about" className="py-24 bg-surface-cream">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary px-6 py-2 border-4 border-heading retro-shadow-hard font-bold text-white uppercase mb-4 -rotate-1">
            من نحن
          </div>
          <h2 className="font-display-lg text-4xl md:text-5xl text-heading uppercase italic">
            قصة <span className="text-primary">Burgerino</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Story Text */}
          <div className="flex flex-col gap-8">
            <div className="bg-white border-4 border-heading p-8 retro-shadow-hard">
              <h3 className="font-bold text-2xl text-heading mb-3 flex items-center gap-2">
                <span className="text-primary">📖</span> قصتنا
              </h3>
              <p className="text-body-text leading-relaxed text-base">
                بدأت رحلة Burgerino من شغف حقيقي بالطعام اللذيذ. أردنا أن نجمع بين جودة المطاعم الفاخرة وسرعة الوجبات السريعة، لنقدم لك تجربة فريدة لا تُنسى. كل برغر نصنعه هو فن بحد ذاته.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border-4 border-heading p-6 retro-shadow-orange text-center">
                <h3 className="font-bold text-xl text-heading mb-2 flex items-center justify-center gap-2">
                  <span className="text-primary">🎯</span> رؤيتنا
                </h3>
                <p className="text-body-text text-sm leading-relaxed">
                  أن نكون الوجهة الأولى لمحبي البرغر الفاخر بأسعار في المتناول.
                </p>
              </div>
              <div className="bg-white border-4 border-heading p-6 retro-shadow-orange text-center">
                <h3 className="font-bold text-xl text-heading mb-2 flex items-center justify-center gap-2">
                  <span className="text-primary">💡</span> رسالتنا
                </h3>
                <p className="text-body-text text-sm leading-relaxed">
                  تقديم وجبات طازجة وشهية مع تجربة زبون استثنائية في كل مرة.
                </p>
              </div>
            </div>
          </div>

          {/* Visual Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "🍔", title: "+500", sub: "وجبة يومياً" },
              { icon: "⭐", title: "4.9/5", sub: "متوسط التقييم" },
              { icon: "📅", title: "2024", sub: "سنة التأسيس" },
              { icon: "🤝", title: "100%", sub: "رضا الزبون" },
            ].map((item) => (
              <div
                key={item.sub}
                className="bg-white border-4 border-heading p-6 retro-shadow-hard hover:-translate-y-1 transition-transform text-center"
              >
                <div className="text-4xl mb-2">{item.icon}</div>
                <div className="font-display-lg text-3xl text-primary font-black">{item.title}</div>
                <div className="text-body-text text-sm font-semibold mt-1">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

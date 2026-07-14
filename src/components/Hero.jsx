export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="checkered-top-orange w-full h-full" style={{ backgroundSize: "40px 40px" }} />
      </div>

      {/* Decorative blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="relative max-w-[1440px] mx-auto px-5 md:px-16 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Text */}
        <div className="flex flex-col gap-6 order-2 lg:order-1 text-center lg:text-right animate-fadeUp">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border-2 border-primary px-4 py-2 w-fit mx-auto lg:mx-0">
            <span className="text-primary font-bold text-sm">🔥 الطعم الذي لا يُنسى</span>
          </div>

          <h1 className="text-heading font-display-lg text-5xl md:text-7xl uppercase italic leading-tight">
            BURGER<br />
            <span className="text-primary">INO</span>
          </h1>

          <p className="text-body-text text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
            لحم طازج، مكونات عالية الجودة، طعم لا يُنسى.<br />
            <span className="text-primary font-bold">Fast Food. Fast Fashion.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#menu"
              className="flex items-center justify-center gap-3 bg-primary hover:bg-primary-hover text-white font-bold text-lg py-4 px-8 border-4 border-heading retro-shadow-hard hard-press"
            >
              <span>استكشف القائمة</span>
              <span className="material-symbols-outlined">restaurant_menu</span>
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-3 bg-white text-heading font-bold text-lg py-4 px-8 border-4 border-heading retro-shadow-hard hard-press"
            >
              <span>اتصل بنا</span>
              <span className="material-symbols-outlined">call</span>
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 justify-center lg:justify-start pt-4 border-t-4 border-card-border">
            {[
              { value: "15+", label: "نوع برغر" },
              { value: "5⭐", label: "تقييم الزبائن" },
              { value: "100%", label: "لحوم حلال" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display-lg text-2xl text-primary font-black">{s.value}</div>
                <div className="text-body-text text-xs font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative">
            {/* Floating badge */}
            <div className="absolute -top-6 -right-6 z-10 bg-primary border-4 border-heading w-24 h-24 starburst flex items-center justify-center animate-pulse-scale">
              <span className="font-display-lg text-white text-lg font-black leading-none text-center">NEW<br/>2024</span>
            </div>

            <div className="relative p-5 bg-surface-cream border-[6px] border-heading retro-shadow-hard clipboard-tilt">
              {/* Clipboard clip */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-12 bg-[#E0D8D0] border-4 border-heading flex items-center justify-center">
                <div className="w-4 h-4 bg-heading rounded-full border-2 border-heading" />
              </div>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4Vo4-Dd6PGuI9yjHqtxT_XQRa3Cxj2mgFh5eHd8NBk_mY8-69EeMs0HCz8c7ymcbE_vbePHAUc4h_XXQLsZqG0AwkJQfXCt6MBIq7TRfewV2TAN5-ZRo61yv2EXEv-LRDfzT1uP1df_MCx4YFcdJw1F__uJ8FtG7anW0JHsdpGmpZMZJuFwiklc113WUMl-X2r5Ntrg9Hq6Cill-iA1TvNS_ns0YBBDl_MHs7allbSRse23qXF55WQ6zLSYY1b2_ke3cUsOnMr0A"
                alt="Burgerino Menu"
                className="w-full max-w-sm border-4 border-heading object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-body-text text-xs font-semibold">اكتشف أكثر</span>
        <span className="material-symbols-outlined text-primary">keyboard_arrow_down</span>
      </div>
    </section>
  );
}

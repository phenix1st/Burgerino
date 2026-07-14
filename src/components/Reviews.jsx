import { reviews } from '../data/reviews';

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          className={`text-lg ${s <= rating ? 'text-primary' : 'text-card-border'}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function Reviews() {
  const avg = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <section id="reviews" className="py-24 bg-surface-cream">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-heading px-6 py-2 border-4 border-heading retro-shadow-hard font-bold text-white uppercase mb-4 rotate-1">
            💬 آراء الزبائن
          </div>
          <h2 className="font-display-lg text-4xl md:text-5xl text-heading uppercase italic">
            ماذا يقول <span className="text-primary">زبائننا؟</span>
          </h2>
        </div>

        {/* Average rating banner */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12 bg-white border-4 border-heading p-8 retro-shadow-hard max-w-xl mx-auto">
          <div className="text-center">
            <div className="font-display-lg text-7xl text-primary font-black leading-none">{avg}</div>
            <Stars rating={5} />
            <div className="text-body-text text-sm mt-1">من {reviews.length} تقييم</div>
          </div>
          <div className="w-px h-16 bg-card-border hidden sm:block" />
          <div className="text-center sm:text-right">
            <div className="font-bold text-xl text-heading mb-1">تقييم ممتاز!</div>
            <p className="text-body-text text-sm max-w-xs">
              زبائننا يحبون Burgerino. انضم إلى آلاف الزبائن الراضين!
            </p>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-white border-4 border-card-border p-6 retro-shadow-orange hover:-translate-y-1 hover:border-primary transition-all"
            >
              {/* Quote mark */}
              <div className="text-5xl text-primary/20 font-serif leading-none mb-2">"</div>
              <p className="text-body-text text-sm leading-relaxed mb-4">"{r.comment}"</p>
              <div className="flex items-center gap-3 border-t-2 border-card-border pt-4">
                <div className="w-10 h-10 bg-primary border-2 border-heading flex items-center justify-center text-white font-bold flex-shrink-0">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-heading text-sm">{r.name}</div>
                  <Stars rating={r.rating} />
                </div>
                <div className="text-body-text text-xs mr-auto">{r.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

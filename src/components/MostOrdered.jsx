import { mostOrdered } from '../data/menu';

export default function MostOrdered() {
  return (
    <section className="py-24 bg-surface-cream">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        {/* Header */}
        <div className="mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-b-8 border-heading pb-6">
          <div>
            <div className="font-display-lg text-4xl md:text-5xl text-heading uppercase italic">
              الأكثر <span className="text-primary">طلبًا</span>
            </div>
            <p className="text-body-text mt-1">ما يحبه زبائننا أكثر</p>
          </div>
          <div className="bg-primary px-6 py-2 border-4 border-heading retro-shadow-hard font-bold text-white uppercase -rotate-2 whitespace-nowrap">
            🔥 الأعلى مبيعاً
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mostOrdered.map((product, i) => (
            <div
              key={product.name}
              className="group relative bg-white border-4 border-card-border p-4 retro-shadow-orange hover:-translate-y-2 transition-transform cursor-pointer"
            >
              {/* Checkered strip */}
              <div className="checkered-top-orange h-8 w-full mb-4 border-2 border-heading" />

              {/* Image */}
              <div className="relative bg-background h-52 border-2 border-heading flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Badge */}
                <div className={`absolute top-2 left-2 ${product.badgeColor} border-2 border-heading px-3 py-1`}>
                  <span className="font-bold text-white text-xs">{product.badge}</span>
                </div>
                {/* Price starburst */}
                <div className="absolute bottom-2 right-2 bg-primary border-2 border-heading w-14 h-14 starburst flex items-center justify-center">
                  <span className="font-display-lg text-white text-sm font-black">{product.price}د</span>
                </div>
              </div>

              {/* Info */}
              <div className="mt-4">
                <h3 className="font-bold text-lg text-heading mb-1">{product.name}</h3>
                <p className="text-body-text text-xs mb-4 leading-relaxed">{product.desc}</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="diner-dotted flex-grow h-4" />
                </div>
                <button className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 border-2 border-heading retro-shadow-sm-orange hard-press">
                  أضف للطلب 🛒
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* See Full Menu Button */}
        <div className="text-center mt-12">
          <a
            href="#menu"
            className="inline-flex items-center gap-3 bg-heading text-white font-bold text-lg py-4 px-10 border-4 border-heading retro-shadow-hard hard-press hover:bg-primary transition-colors"
          >
            <span>عرض القائمة الكاملة</span>
            <span className="material-symbols-outlined">restaurant_menu</span>
          </a>
        </div>
      </div>
    </section>
  );
}

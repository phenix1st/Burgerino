export default function ProductCard({ image, price, name, badge, badgeBg, badgeStyle, buttonBg, starShape }) {
  return (
    <div className="group relative bg-white border-4 border-card-border p-4 retro-shadow-orange hover:-translate-y-2 transition-transform cursor-pointer">
      {/* Checkered header strip */}
      <div className="checkered-top-orange h-10 w-full mb-4 border-2 border-heading"></div>

      {/* Product Image */}
      <div className="relative bg-background h-64 border-2 border-heading flex items-center justify-center overflow-hidden">
        <img className="w-full h-full object-cover" alt={name} src={image} />
        {/* Price Badge */}
        <div className={`absolute top-2 right-2 ${badgeBg} border-2 border-heading w-16 h-16 ${starShape} flex items-center justify-center ${badgeStyle}`}>
          <span className="font-price-tag text-white text-xl">{price}</span>
        </div>
      </div>

      {/* Card Info */}
      <div className="mt-4">
        <h3 className="font-headline-md text-headline-md text-heading uppercase mb-1">{name}</h3>
        <div className="flex items-center gap-2 mb-4">
          <span className="diner-dotted flex-grow h-4"></span>
          <span className="font-label-bold text-body-text">{badge}</span>
        </div>
        <button className={`w-full ${buttonBg} text-white font-label-bold py-3 border-2 border-heading retro-shadow-sm-orange hard-press uppercase`}>
          ADD TO TRAY
        </button>
      </div>
    </div>
  );
}

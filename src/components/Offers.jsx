import { offers } from '../data/offers';

export default function Offers() {
  return (
    <section id="offers" className="py-24 primary-gradient border-y-8 border-heading">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-white px-8 py-4 border-4 border-heading retro-shadow-hard mb-4 -rotate-1">
            <h2 className="font-display-lg text-3xl md:text-4xl text-heading uppercase italic">
              🎁 العروض الحالية
            </h2>
          </div>
          <p className="text-white font-bold text-lg mt-4 drop-shadow-sm">
            عروض حصرية لفترة محدودة – لا تفوّتها!
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className={`bg-white border-4 border-heading p-6 retro-shadow-hard ${offer.rotate} hover:rotate-0 transition-transform cursor-pointer`}
            >
              {/* Tag */}
              <div className={`${offer.color} text-white font-bold text-xs px-3 py-1 border-2 border-heading inline-block mb-4`}>
                {offer.tag}
              </div>

              <h3 className="font-bold text-lg text-heading mb-2 leading-tight">{offer.title}</h3>
              <p className="text-body-text text-sm mb-4 leading-relaxed">{offer.desc}</p>

              {/* Price */}
              <div className="flex items-center gap-3 border-t-2 border-card-border pt-4">
                <span className="line-through text-body-text text-sm">{offer.oldPrice} د</span>
                <span className="font-display-lg text-2xl text-primary font-black">{offer.newPrice} د</span>
                <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 border border-heading mr-auto">
                  وفّر {offer.oldPrice - offer.newPrice}د
                </span>
              </div>

              <button className="mt-4 w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 border-2 border-heading hard-press">
                اطلب الآن
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

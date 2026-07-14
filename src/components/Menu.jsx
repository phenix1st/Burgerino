import { useState } from 'react';
import { menuCategories } from '../data/menu';

export default function Menu() {
  const [activeTab, setActiveTab] = useState(menuCategories[0].id);
  const activeCategory = menuCategories.find((c) => c.id === activeTab);

  return (
    <section id="menu" className="py-24 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-primary px-6 py-2 border-4 border-heading retro-shadow-hard font-bold text-white uppercase mb-4 -rotate-1">
            🍽️ قائمة الطعام
          </div>
          <h2 className="font-display-lg text-4xl md:text-5xl text-heading uppercase italic">
            اختر <span className="text-primary">طلبك</span>
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10 border-b-4 border-heading pb-4">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2.5 border-2 border-heading font-bold text-sm transition-all hard-press ${
                activeTab === cat.id
                  ? 'bg-primary text-white retro-shadow-hard'
                  : 'bg-white text-heading hover:bg-surface-cream retro-shadow-sm-orange'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeCategory.items.map((item) => (
            <div
              key={item.name}
              className="group bg-white border-4 border-card-border p-5 retro-shadow-sm-orange hover:-translate-y-1 hover:border-primary transition-all flex items-center gap-4"
            >
              {/* Icon placeholder */}
              <div className="w-12 h-12 bg-primary/10 border-2 border-primary flex items-center justify-center flex-shrink-0 text-2xl">
                🍔
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-heading text-base truncate">{item.name}</h3>
                  <span className="font-display-lg text-primary font-black text-lg flex-shrink-0">{item.price}د</span>
                </div>
                <div className="flex items-center gap-2 my-1">
                  <span className="diner-dotted flex-grow h-3" />
                </div>
                <p className="text-body-text text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Order CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/213561880211"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-lg py-4 px-10 border-4 border-heading retro-shadow-hard hard-press"
          >
            <span className="text-xl">💬</span>
            اطلب عبر واتساب
          </a>
        </div>
      </div>
    </section>
  );
}

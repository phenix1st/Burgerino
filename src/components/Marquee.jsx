export default function Marquee() {
  const text = "🍔 برغر طازج • 🌮 تاكوس فرنسي • 🍟 بطاطا مقرمشة • 🧀 جبنة ذائبة • Burgerino • ";

  return (
    <div className="bg-heading text-background overflow-hidden py-5 border-y-4 border-primary">
      <div className="animate-marquee whitespace-nowrap">
        <span className="font-bold text-2xl mx-8 uppercase">{text}</span>
        <span className="font-bold text-2xl mx-8 uppercase">{text}</span>
        <span className="font-bold text-2xl mx-8 uppercase">{text}</span>
      </div>
    </div>
  );
}

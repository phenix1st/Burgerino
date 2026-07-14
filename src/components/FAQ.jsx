import { useState } from 'react';
import { faqs } from '../data/faq';

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`border-4 border-heading transition-all ${open ? 'bg-primary/5 border-primary' : 'bg-white'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-right flex items-center justify-between gap-4 p-6 font-bold text-heading hover:text-primary transition-colors"
      >
        <span className="text-base leading-relaxed">{q}</span>
        <span className={`material-symbols-outlined flex-shrink-0 transition-transform ${open ? 'rotate-180 text-primary' : ''}`}>
          expand_more
        </span>
      </button>
      {open && (
        <div className="px-6 pb-6 border-t-2 border-card-border">
          <p className="text-body-text leading-relaxed text-sm pt-4">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-3xl mx-auto px-5 md:px-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-secondary px-6 py-2 border-4 border-heading retro-shadow-hard font-bold text-white uppercase mb-4 -rotate-1">
            ❓ الأسئلة الشائعة
          </div>
          <h2 className="font-display-lg text-4xl md:text-5xl text-heading uppercase italic">
            لديك <span className="text-primary">سؤال؟</span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>

        {/* Still questions? */}
        <div className="mt-12 text-center bg-surface-cream border-4 border-heading p-8 retro-shadow-hard">
          <p className="text-heading font-bold text-lg mb-4">لم تجد إجابة لسؤالك؟</p>
          <a
            href="https://wa.me/213561880211"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-8 py-3 border-2 border-heading hard-press"
          >
            <span>💬</span> تواصل معنا عبر واتساب
          </a>
        </div>
      </div>
    </section>
  );
}

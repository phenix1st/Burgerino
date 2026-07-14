import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `مرحبا، أنا ${form.name}. رقمي: ${form.phone}. رسالتي: ${form.message}`;
    window.open(`https://wa.me/213561880211?text=${encodeURIComponent(text)}`, '_blank');
    setSent(true);
    setForm({ name: '', phone: '', message: '' });
  };

  const contactDetails = [
    {
      icon: "call",
      title: "الهاتف",
      phones: [
        { num: "0561880211", link: "tel:0561880211" },
        { num: "0664854993", link: "tel:0664854993" },
        { num: "0674089862", link: "tel:0674089862" }
      ],
      color: "bg-primary",
    },
    {
      icon: "chat",
      title: "واتساب",
      value: "تحدث معنا مباشرة (0561880211)",
      link: "https://wa.me/213561880211",
      color: "bg-[#25D366]",
    },
    {
      icon: "mail",
      title: "البريد الإلكتروني",
      value: "راسلنا عبر البريد الإلكتروني",
      link: "https://mail.google.com/mail/u/0/?su=Burgerino&body=Burgerino+on+Google+Maps%0Ahttps://maps.app.goo.gl/5A1m3vdaqDFSzsT98&hl=en&gl=dz&url=https://maps.app.goo.gl/5A1m3vdaqDFSzsT98&fs=1&tf=cm",
      color: "bg-[#EA4335]",
    },
    {
      icon: "location_on",
      title: "الموقع",
      value: "شارع مسجد أبو بكر الصديق الزمالة، باتنة 📍",
      link: "https://maps.app.goo.gl/5A1m3vdaqDFSzsT98",
      color: "bg-heading",
    },
    {
      icon: "schedule",
      title: "ساعات العمل",
      value: "طيلة الأسبوع: 11:00 ص – 11:00 م | الجمعة: 5:00 م – 11:30 م | الإثنين: مغلق ❌",
      color: "bg-secondary",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-surface-cream">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary px-6 py-2 border-4 border-heading retro-shadow-hard font-bold text-white uppercase mb-4 rotate-1">
            📞 اتصل بنا
          </div>
          <h2 className="font-display-lg text-4xl md:text-5xl text-heading uppercase italic">
            تواصل <span className="text-primary">معنا</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Cards */}
          <div className="flex flex-col gap-6">
            {contactDetails.map((item) => (
              <div
                key={item.title}
                className="bg-white border-4 border-heading p-5 retro-shadow-orange flex items-center gap-5 hover:-translate-y-0.5 transition-transform"
              >
                <div className={`${item.color} w-14 h-14 border-2 border-heading flex items-center justify-center flex-shrink-0`}>
                  <span className="material-symbols-outlined text-white text-2xl">{item.icon}</span>
                </div>
                <div>
                  <div className="font-bold text-heading text-sm uppercase tracking-wide">{item.title}</div>
                  {item.phones ? (
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                      {item.phones.map((p, idx) => (
                        <a
                          key={p.num}
                          href={p.link}
                          className="text-primary font-bold text-base hover:underline"
                        >
                          {p.num}{idx < item.phones.length - 1 ? " |" : ""}
                        </a>
                      ))}
                    </div>
                  ) : item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary font-bold text-base hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <div className="text-body-text text-base">{item.value}</div>
                  )}
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="bg-white border-4 border-heading p-5 retro-shadow-orange">
              <div className="font-bold text-heading uppercase mb-4 text-sm tracking-wide">تابعنا على</div>
              <div className="flex gap-3">
                {[
                  { label: "إنستغرام", icon: "📸", href: "https://www.instagram.com/_burgerino_/" },
                  { label: "تيك توك", icon: "🎵", href: "https://www.tiktok.com/@burgerino05?_t=8rJFg8ZTUAC&_r=1&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGny9t-Zks9rJDfrfSgyz1OM1m-7KcuFpiTEVHv3SVmVC9BSP0V-sDYSLjwxek_aem_FYgSPNqCQjGsnDcEEJYB2w" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-surface-cream border-2 border-heading px-4 py-2 font-bold text-sm text-heading hover:bg-primary hover:text-white hover:border-primary transition-all"
                  >
                    <span>{s.icon}</span>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white border-4 border-heading p-8 retro-shadow-hard">
            <h3 className="font-bold text-xl text-heading mb-6 flex items-center gap-2">
              <span className="text-primary">✉️</span> نموذج التواصل
            </h3>
            {sent ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <div className="font-bold text-heading text-xl mb-2">تم الإرسال!</div>
                <p className="text-body-text">ستنتقل إلى واتساب لإتمام الرسالة. شكراً لتواصلك معنا!</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 bg-primary text-white font-bold px-6 py-2 border-2 border-heading hard-press"
                >
                  إرسال رسالة أخرى
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block font-bold text-sm text-heading mb-1">الاسم</label>
                  <input
                    type="text"
                    placeholder="اسمك الكامل"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-background border-4 border-heading p-4 font-bold text-heading focus:outline-none focus:border-primary transition-colors placeholder:text-body-text/50"
                  />
                </div>
                <div>
                  <label className="block font-bold text-sm text-heading mb-1">رقم الهاتف</label>
                  <input
                    type="tel"
                    placeholder="+213 00 000 000"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-background border-4 border-heading p-4 font-bold text-heading focus:outline-none focus:border-primary transition-colors placeholder:text-body-text/50"
                  />
                </div>
                <div>
                  <label className="block font-bold text-sm text-heading mb-1">رسالتك</label>
                  <textarea
                    placeholder="اكتب رسالتك هنا..."
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-background border-4 border-heading p-4 font-bold text-heading focus:outline-none focus:border-primary transition-colors placeholder:text-body-text/50 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 border-4 border-heading retro-shadow-hard hard-press flex items-center justify-center gap-3 text-lg"
                >
                  <span>💬</span>
                  إرسال عبر واتساب
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 border-4 border-heading retro-shadow-hard overflow-hidden">
          <iframe
            title="موقع Burgerino"
            src="https://maps.google.com/maps?q=Burgerino,%20Batna&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

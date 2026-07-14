# 🍔 Burgerino – موقع مطعم برغر احترافي

<p align="center">
  <img src="./src/assets/logo.jpg" alt="Burgerino Logo" width="120" style="border-radius: 50%;" />
</p>

<p align="center">
  موقع إلكتروني متكامل ومتجاوب لمطعم <strong>Burgerino</strong> في باتنة، الجزائر.
  <br/>
  مبني بـ <strong>React + Vite + Tailwind CSS</strong> مع دعم كامل للغة العربية وتخطيط RTL.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&style=flat-square"/>
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white&style=flat-square"/>
  <img alt="TailwindCSS" src="https://img.shields.io/badge/TailwindCSS-3-38B2AC?logo=tailwind-css&logoColor=white&style=flat-square"/>
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green?style=flat-square"/>
</p>

---

## 📸 لقطة من الموقع

> موقع عربي RTL بتصميم Retro Diner احترافي بألوان البرتقالي والكريمي.

---

## ✨ المميزات

- 🌐 **عربي RTL كامل** – خط Cairo، اتجاه RTL على مستوى الصفحة بالكامل
- 📱 **متجاوب** – يعمل على الجوال والتابلت والحاسوب
- 🎨 **تصميم Retro Diner** – ظلال صلبة، ألوان حيوية، حركات رشيقة
- 🍔 **قائمة طعام تفاعلية** – 6 أقسام وأكثر من 40 منتجاً مع فلترة بالتابات
- 📞 **تكامل واتساب** – أزرار طلب مباشرة عبر واتساب
- 📍 **موقع جغرافي** – Google Maps مدمج للموقع الرسمي
- ⭐ **تقييمات الزبائن** – قسم آراء مع متوسط التقييم
- ❓ **FAQ أكورديون** – أسئلة شائعة تفاعلية
- 📧 **نموذج تواصل** – يفتح واتساب مع الرسالة جاهزة
- 🚀 **بناء إنتاجي سريع** – Vite v8، أقل من 3 ثوان للبناء

---

## 🏗️ هيكل الأقسام

| القسم | الوصف |
|---|---|
| **Navbar** | شريط تنقل لاصق مع قائمة جوال وزر واتساب |
| **Hero** | صفحة رئيسية بحجم الشاشة الكاملة مع إحصائيات وزر استكشاف |
| **Marquee** | شريط نصي متحرك بمنتجات المطعم |
| **من نحن** | قصة المطعم، رؤيته ورسالته |
| **لماذا Burgerino** | 6 بطاقات مميزات |
| **الأكثر طلبًا** | 4 منتجات بصور حقيقية وشارات أسعار |
| **العروض** | بطاقات عروض مائلة مع توفير الأسعار |
| **اطلب الآن** | دعوة للطلب عبر واتساب أو الهاتف |
| **قائمة الطعام** | قائمة تفاعلية بالتابات – برغر، تاكوس، بوتين، بطاطا، مشروبات |
| **آراء الزبائن** | تقييمات مع متوسط النجوم |
| **الأسئلة الشائعة** | أكورديون تفاعلي |
| **اتصل بنا** | بطاقات تواصل، نموذج، وخريطة Google Maps |
| **Footer** | روابط سريعة، سوشيال ميديا، معلومات التواصل |

---

## 📁 هيكل المشروع

```
burgerino/
├── public/
├── src/
│   ├── assets/
│   │   ├── logo.jpg         # شعار المطعم
│   │   ├── hero.png         # صورة الهيرو
│   │   ├── burger1.jpg      # صور المنتجات
│   │   ├── burger2.jpg
│   │   ├── burger3.jpg
│   │   └── tacos.jpg
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Marquee.jsx
│   │   ├── About.jsx
│   │   ├── WhyUs.jsx
│   │   ├── MostOrdered.jsx
│   │   ├── Offers.jsx
│   │   ├── OrderNow.jsx
│   │   ├── Menu.jsx
│   │   ├── Reviews.jsx
│   │   ├── FAQ.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── menu.js          # بيانات القائمة والمنتجات
│   │   ├── offers.js        # بيانات العروض
│   │   ├── reviews.js       # بيانات التقييمات
│   │   └── faq.js           # بيانات الأسئلة الشائعة
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 🚀 تشغيل المشروع

### المتطلبات

- Node.js >= 18
- npm >= 9

### التثبيت والتشغيل

```bash
# استنساخ المشروع
git clone https://github.com/phenix1st/Burgerino.git
cd Burgerino

# تثبيت الحزم
npm install

# تشغيل بيئة التطوير
npm run dev

# بناء النسخة الإنتاجية
npm run build
```

---

## 📞 معلومات المطعم

| | |
|---|---|
| 📍 **الموقع** | شارع مسجد أبو بكر الصديق الزمالة، باتنة |
| ☎️ **الهواتف** | 0561880211 / 0664854993 / 0674089862 |
| 💬 **واتساب** | [0561880211](https://wa.me/213561880211) |
| 🗺️ **خريطة** | [Google Maps](https://maps.app.goo.gl/5A1m3vdaqDFSzsT98) |
| 📸 **إنستغرام** | [@_burgerino_](https://www.instagram.com/_burgerino_/) |
| 🎵 **تيك توك** | [@burgerino05](https://www.tiktok.com/@burgerino05) |
| 🕐 **ساعات العمل** | طيلة الأسبوع: 11:00 ص – 11:00 م |
| | الجمعة: 5:00 م – 11:30 م |
| | **الإثنين: مغلق** |

---

## 🛠️ التقنيات المستخدمة

| التقنية | الاستخدام |
|---|---|
| **React 18** | واجهة المستخدم التفاعلية |
| **Vite 8** | أداة البناء السريعة |
| **Tailwind CSS 3** | التنسيق والتخطيط |
| **Google Fonts (Cairo)** | الخط العربي |
| **Material Symbols** | الأيقونات |

---

## 📄 الرخصة

هذا المشروع مرخص تحت رخصة [MIT](LICENSE).

---

<p align="center">
  صُنع بـ 🧡 و Extra Ketchup — Burgerino © 2024
</p>

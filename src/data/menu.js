import burger1 from '../assets/burger1.jpg';
import burger2 from '../assets/burger2.jpg';
import burger3 from '../assets/burger3.jpg';
import tacosImg from '../assets/tacos.jpg';

export const menuCategories = [
  {
    id: "smash",
    label: "🍔 برغر السماش",
    items: [
      { name: "Classic Burger", price: 7, desc: "برغر كلاسيكي بالخس والطماطم والصلصة الخاصة" },
      { name: "Beef Cheese", price: 8, desc: "لحم بقري مع جبنة ذائبة وصلصة خاصة" },
      { name: "Sweety Burger", price: 9, desc: "برغر حلو ومالح بصلصة الكراميل" },
      { name: "BBQ Burger", price: 10, desc: "برغر بصلصة الباربيكيو المدخن" },
      { name: "American Style", price: 11, desc: "برغر أمريكي بالجبنة الصفراء والبيكون" },
      { name: "Hot Burger", price: 10, desc: "برغر حار بالجالابينيو وصلصة نارية" },
      { name: "Chicken Burger", price: 8, desc: "دجاج طازج مقلي بخبز طري" },
      { name: "Crispy Burger", price: 9, desc: "دجاج مقرمش ذهبي مع خس وصلصة" },
      { name: "Egg Burger", price: 8, desc: "برغر مع بيضة مقلية وجبنة" },
      { name: "Vintage Burger", price: 12, desc: "وصفة قديمة مع مكونات كلاسيكية" },
      { name: "Le Camembert", price: 13, desc: "برغر مع جبنة الكاممبير الفرنسية" },
      { name: "Le Gruyère", price: 13, desc: "برغر مع جبنة الغرويير السويسرية" },
      { name: "Big Burger", price: 14, desc: "برغر كبير الحجم بطبقتين من اللحم" },
      { name: "Giant Burger", price: 16, desc: "برغر عملاق لأصحاب الشهية الكبيرة" },
      { name: "Blend Burger", price: 12, desc: "مزيج من الدجاج واللحم في برغر واحد" },
    ],
  },
  {
    id: "tacos",
    label: "🌮 التاكوس الفرنسي",
    items: [
      { name: "Tacos Chicken", price: 8, desc: "تاكوس دجاج مع صلصة خاصة" },
      { name: "Crispy Chicken Tacos", price: 9, desc: "تاكوس دجاج مقرمش ذهبي" },
      { name: "Beef Tacos", price: 10, desc: "تاكوس لحم بقري مع الخضار" },
      { name: "Blend Tacos", price: 11, desc: "مزيج دجاج ولحم في تاكوس" },
      { name: "3 Cheese Tacos", price: 12, desc: "تاكوس بثلاثة أنواع من الجبن" },
    ],
  },
  {
    id: "poutine",
    label: "🍟 البوتين",
    items: [
      { name: "Chicken Poutine", price: 9, desc: "بطاطا مع دجاج وصلصة البوتين" },
      { name: "Crispy Poutine", price: 9, desc: "بطاطا مقرمشة مع دجاج مقلي وجبنة" },
      { name: "Blend Poutine", price: 10, desc: "بوتين مختلط بالدجاج واللحم" },
      { name: "3 Cheese Poutine", price: 11, desc: "بوتين بثلاثة أنواع من الجبن" },
    ],
  },
  {
    id: "fries",
    label: "🍟 البطاطا والتندرز",
    items: [
      { name: "Regular Fries", price: 4, desc: "بطاطا مقلية ذهبية مقرمشة" },
      { name: "Fries Box", price: 5, desc: "صندوق بطاطا كبير الحجم" },
      { name: "Sweety Fries", price: 5, desc: "بطاطا مع صلصة الكراميل الحلوة" },
      { name: "Cheese Fries", price: 6, desc: "بطاطا مع جبنة ذائبة" },
      { name: "200g Tenders + Fries", price: 10, desc: "قطع دجاج 200 غرام مع بطاطا" },
    ],
  },
  {
    id: "drinks",
    label: "🥤 المشروبات",
    items: [
      { name: "ماء 1.5 لتر", price: 2, desc: "مياه معدنية" },
      { name: "ماء 33cl", price: 1, desc: "مياه معدنية صغيرة" },
      { name: "مشروب غازي 1 لتر", price: 3, desc: "مشروب غازي بجميع النكهات" },
      { name: "علبة مشروب", price: 2, desc: "علبة مشروب غازي 330ml" },
      { name: "مشروب غازي 33cl", price: 2, desc: "مشروب غازي صغير" },
    ],
  },
  {
    id: "extras",
    label: "➕ الإضافات",
    items: [
      { name: "Gruyère", price: 2, desc: "جبنة الغرويير السويسرية" },
      { name: "Camembert", price: 2, desc: "جبنة الكاممبير الفرنسية" },
      { name: "Caramelized Onions", price: 1.5, desc: "بصل مكرمل بالزبدة" },
      { name: "Pickles", price: 1, desc: "خيار مخلل طازج" },
      { name: "Jalapeños", price: 1.5, desc: "فلفل حار للعشاق الجرئين" },
    ],
  },
];

export const mostOrdered = [
  {
    name: "Classic Burger",
    price: 7,
    badge: "الأكثر طلبًا",
    badgeColor: "bg-primary",
    desc: "برغر كلاسيكي بالخس والطماطم والصلصة الخاصة",
    image: burger1,
  },
  {
    name: "BBQ Burger",
    price: 10,
    badge: "🔥 هوت",
    badgeColor: "bg-heading",
    desc: "برغر بصلصة الباربيكيو المدخن مع الجبنة",
    image: burger2,
  },
  {
    name: "Giant Burger",
    price: 16,
    badge: "💪 ضخم",
    badgeColor: "bg-primary",
    desc: "برغر عملاق بطبقتين من اللحم المسحوق",
    image: burger3,
  },
  {
    name: "3 Cheese Tacos",
    price: 12,
    badge: "⭐ اختيار الشيف",
    badgeColor: "bg-secondary",
    desc: "تاكوس فرنسي بثلاثة أنواع من الجبن الذائب",
    image: tacosImg,
  },
];

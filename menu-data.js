// ============================================================================
// SULTAN BURGER — Rasmiy To'liq Menyu Ma'lumotlari
// Jami: 58 ta alohida mahsulot kartochkasi, o'lcham variantlari (M/L/XL, Mini/Katta) va aksiyalar
// ============================================================================

window.BRAND_DATA = {
  name: "SULTAN BURGER",
  shortName: "SULTAN",
  tagline: "Ta'mda sultonlik davri",
  instagramHandle: "@sultan_burger23",
  instagramUrl: "https://www.instagram.com/sultan_burger23/",
  logo: "assets/logo.png",
  workHours: "Har kuni 10:00 – 02:00",
  isOpenNow: true,
  promo: {
    badge: "HAR JUMA AKSIYA",
    title: "2 + 1 AKSIYA",
    subtitle: "2 ta burger yoki set buyurtma qiling — 3-chisini sovg'a sifatida oling!",
    cta: "Lunch Boxlarni ko'rish",
    filterCategory: "lunchbox"
  },
  branches: [
    {
      id: "gastranom",
      name: "Gastranom filiali",
      label: "Asosiy filial",
      phoneDisplay: "+998 94 816 13 13",
      phoneHref: "tel:+998948161313",
      address: "Gastranom, asosiy ko'cha",
      hours: "10:00 – 02:00",
      mapUrl: "https://maps.google.com/?q=Gastranom",
      deliveryNote: "Yetkazib berish: 25–35 daq"
    },
    {
      id: "kambinat",
      name: "Kambinat filiali",
      label: "2-filial",
      phoneDisplay: "+998 87 789 13 13",
      phoneHref: "tel:+998877891313",
      address: "Kambinat hududi",
      hours: "10:00 – 02:00",
      mapUrl: "https://maps.google.com/?q=Kambinat",
      deliveryNote: "Yetkazib berish: 25–35 daq"
    }
  ]
};

// Tezkor story-kategoriyalar (Hero ostidagi dumaloq tugmalar — 3-shablon)
window.STORY_CATEGORIES = [
  { id: "burgerlar", label: "Burger", image: "assets/burger.jpg", ring: "gold" },
  { id: "pitsa", label: "Pitsa", image: "assets/pizza.jpg", ring: "gold" },
  { id: "lavash", label: "Lavash", image: "assets/items/tandir-lavash.jpg", ring: "gold" },
  { id: "hotdog", label: "Hot-Dog", image: "assets/hotdog.jpg", ring: "gold" },
  { id: "kfc", label: "KFC & Fri", image: "assets/chicken.jpg", ring: "gold" },
  { id: "lunchbox", label: "Box Set", image: "assets/combo.jpg", ring: "fire" },
  { id: "dessert", label: "Dessert", image: "assets/waffle.jpg", ring: "gold" }
];

// Katalog kategoriyalari (Sticky gorizontal filtr pill'lari)
window.MENU_CATEGORIES = [
  { id: "all", label: "Barchasi" },
  { id: "burgerlar", label: "Burgerlar" },
  { id: "pitsa", label: "Pitsa" },
  { id: "lavash", label: "Lavash & Donar" },
  { id: "hotdog", label: "Hot-Dog" },
  { id: "kfc", label: "KFC & Fri" },
  { id: "lunchbox", label: "Lunch Box" },
  { id: "dessert", label: "Dessert" }
];

// Hero karuseli (Brendning eng asosiy real taomlari va aniq narxlari)
window.HERO_SLIDES = [
  {
    id: "sultan-burger",
    tag: "TOJLI XIT",
    title: "Sultan burger",
    subtitle: "Firma brend burger — shirali kotlet, eritilgan pishloq va maxsus sous",
    price: 45000,
    priceSuffix: "",
    image: "assets/burger.jpg",
    category: "burgerlar"
  },
  {
    id: "sultan-pitsa",
    tag: "M · L · XL",
    title: "Sultan pitsa",
    subtitle: "Boy nachinka, qo'shaloq mozzarella va issiq qarsildoq xamir",
    price: 70000,
    priceSuffix: " dan",
    image: "assets/pizza.jpg",
    category: "pitsa"
  },
  {
    id: "lunch-box-2",
    tag: "−15 000 SO'M",
    title: "Lunch Box #2",
    subtitle: "Vafli + kartoshka fri + donar burger + muzdek Fanta bir qutida",
    price: 50000,
    priceSuffix: "",
    image: "assets/combo.jpg",
    category: "lunchbox"
  },
  {
    id: "mevali-vafli",
    tag: "DESSERT",
    title: "Mevali Vafli",
    subtitle: "Qarsildoq Gongkong vaflisi, yangi mevalar va mayin krem bilan",
    price: 45000,
    priceSuffix: "",
    image: "assets/waffle.jpg",
    category: "dessert"
  }
];

// ============================================================================
// TO'LIQ MENYU (58 ta taom — barcha 4 ta asl menyu varag'i to'liq kiritildi)
// ============================================================================
window.MENU_ITEMS = [
  // -------------------- 1. BURGERLAR (8 ta) --------------------
  {
    id: "sultan-burger",
    category: "burgerlar",
    name: "Sultan burger",
    description: "SULTAN BURGER ning tojli firma burgeri — katta shirali kotlet, qo'shaloq pishloq, yangi sabzavotlar va brend sous.",
    price: 45000,
    meta: "Firma burger",
    badge: "Qirol",
    badgeType: "gold",
    image: "assets/burger.jpg"
  },
  {
    id: "gam-burger",
    category: "burgerlar",
    name: "Gam Burger",
    description: "Klassik yumshoq bulochka, mol go'shti kotleti, yangi pomidor, salat bargi, tuzlangan bodring va sous.",
    price: 28000,
    meta: "Klassik",
    badge: null,
    badgeType: null,
    image: "assets/burger.jpg"
  },
  {
    id: "big-mag",
    category: "burgerlar",
    name: "Big Mag",
    description: "Ikki qavatli katta burger — shirali kotletlar, chedder pishlog'i va maxsus sous bilan.",
    price: 38000,
    meta: "2 qavat",
    badge: "Xit",
    badgeType: "gold",
    image: "assets/burger.jpg"
  },
  {
    id: "chiz-burger",
    category: "burgerlar",
    name: "Chiz Burger",
    description: "Eritilgan chedder pishlog'i, mol go'shti kotleti, tuzlangan bodring va sous.",
    price: 32000,
    meta: "Pishloqli",
    badge: null,
    badgeType: null,
    image: "assets/burger.jpg"
  },
  {
    id: "chiz-mag",
    category: "burgerlar",
    name: "Chiz Mag",
    description: "Katta qo'shaloq chizburger — ko'p pishloq va ikki hissa to'yimli ta'm.",
    price: 42000,
    meta: "2x pishloq",
    badge: null,
    badgeType: null,
    image: "assets/burger.jpg"
  },
  {
    id: "shef-burger",
    category: "burgerlar",
    name: "Shef Burger",
    description: "Oshpazning maxsus retsepti bilan tayyorlangan boy tarkibli burger.",
    price: 30000,
    meta: "Maxsus",
    badge: null,
    badgeType: null,
    image: "assets/burger.jpg"
  },
  {
    id: "chicken-burger",
    category: "burgerlar",
    name: "Chicken Burger",
    description: "Qarsildoq tovuq kotleti, aysberg salati, yangi pomidor va mayin sous.",
    price: 22000,
    meta: "Tovuq go'shti",
    badge: "Hamyonbop",
    badgeType: "gold",
    image: "assets/chicken.jpg"
  },
  {
    id: "horse-burger",
    category: "burgerlar",
    name: "Horse Burger",
    description: "100% ot go'shtidan tayyorlangan maxsus burger — noodatiy va juda to'yimli ta'm.",
    price: 38000,
    meta: "Ot go'shti",
    badge: "Maxsus",
    badgeType: "fire",
    image: "assets/burger.jpg"
  },

  // -------------------- 2. PITSA (11 ta) --------------------
  {
    id: "sultan-pitsa",
    category: "pitsa",
    name: "Sultan pitsa",
    description: "Brendimizning eng boy va mashhur pitsasi — mozzarella, go'shtli assorti va maxsus tomat sousi.",
    price: 70000,
    meta: "M · L · XL",
    badge: "Xit",
    badgeType: "gold",
    image: "assets/pizza.jpg",
    variants: [
      { label: "M", price: 70000 },
      { label: "L", price: 100000 },
      { label: "XL", price: 120000 }
    ]
  },
  {
    id: "pitsa-assorti",
    category: "pitsa",
    name: "Pitsa assorti",
    description: "Bir pitsada bir nechta sevimli ta'mlar — oila va do'stlar davrasi uchun ideal.",
    price: 70000,
    meta: "M · L · XL",
    badge: "Xit",
    badgeType: "gold",
    image: "assets/pizza.jpg",
    variants: [
      { label: "M", price: 70000 },
      { label: "L", price: 100000 },
      { label: "XL", price: 120000 }
    ]
  },
  {
    id: "qazili-pitsa",
    category: "pitsa",
    name: "Qazili pitsa",
    description: "Haqiqiy qazi bo'laklari, cho'ziluvchan mozzarella va xushbo'y sous.",
    price: 70000,
    meta: "M · L · XL · Qazi",
    badge: "Milliy",
    badgeType: "fire",
    image: "assets/pizza.jpg",
    variants: [
      { label: "M", price: 70000 },
      { label: "L", price: 95000 },
      { label: "XL", price: 110000 }
    ]
  },
  {
    id: "goshtli-pitsa",
    category: "pitsa",
    name: "Go'shtli pitsa",
    description: "Mo'l mol go'shti, pishloq va issiq qarsildoq xamir.",
    price: 70000,
    meta: "M · L · XL",
    badge: null,
    badgeType: null,
    image: "assets/pizza.jpg",
    variants: [
      { label: "M", price: 70000 },
      { label: "L", price: 90000 },
      { label: "XL", price: 120000 }
    ]
  },
  {
    id: "pepperoni-pitsa",
    category: "pitsa",
    name: "Pepperoni pitsa",
    description: "Klassik pepperoni kolbasasi, ikki hissa mozzarella va tomat sousi.",
    price: 60000,
    meta: "M · L · XL",
    badge: null,
    badgeType: null,
    image: "assets/pizza.jpg",
    variants: [
      { label: "M", price: 60000 },
      { label: "L", price: 80000 },
      { label: "XL", price: 95000 }
    ]
  },
  {
    id: "tovuqli-pitsa",
    category: "pitsa",
    name: "Tovuqli pitsa",
    description: "Mayin tovuq go'shti, pishloq va maxsus oq-tomat sousi.",
    price: 60000,
    meta: "M · L · XL",
    badge: null,
    badgeType: null,
    image: "assets/pizza.jpg",
    variants: [
      { label: "M", price: 60000 },
      { label: "L", price: 75000 },
      { label: "XL", price: 85000 }
    ]
  },
  {
    id: "sirli-pitsa",
    category: "pitsa",
    name: "Sirli pitsa",
    description: "Pishloqni sevuvchilar uchun — bir necha xil eritilgan pishloq uyg'unligi.",
    price: 55000,
    meta: "M · L · XL",
    badge: null,
    badgeType: null,
    image: "assets/pizza.jpg",
    variants: [
      { label: "M", price: 55000 },
      { label: "L", price: 75000 },
      { label: "XL", price: 90000 }
    ]
  },
  {
    id: "margarita-pitsa",
    category: "pitsa",
    name: "Margarita",
    description: "Klassik italyan Margarita — tomat sousi, mozzarella va yengil ziravorlar.",
    price: 40000,
    meta: "M · L · XL",
    badge: null,
    badgeType: null,
    image: "assets/pizza.jpg",
    variants: [
      { label: "M", price: 40000 },
      { label: "L", price: 55000 },
      { label: "XL", price: 65000 }
    ]
  },
  {
    id: "mini-pitsa-3x",
    category: "pitsa",
    name: "Mini Pitsa 3x",
    description: "3 xil ta'mli mini pitsa to'plami — kompaniya uchun zo'r tanlov.",
    price: 100000,
    meta: "3 dona set",
    badge: "Set",
    badgeType: "gold",
    image: "assets/pizza.jpg"
  },
  {
    id: "pitsa-kids",
    category: "pitsa",
    name: "Pitsa Kids",
    description: "Bolajonlar uchun quvnoq bezakli, mayin pishloqli mini pitsa.",
    price: 40000,
    meta: "Bolalar uchun",
    badge: "Kids",
    badgeType: "gold",
    image: "assets/pizza.jpg"
  },
  {
    id: "pitsa-pita",
    category: "pitsa",
    name: "Pitsa Pita",
    description: "Pita noni ustida pishirilgan tezkor, qarsildoq pepperoni pitsa.",
    price: 28000,
    meta: "Yakka porsiya",
    badge: null,
    badgeType: null,
    image: "assets/pizza.jpg"
  },

  // -------------------- 3. LAVASH & DONAR (18 ta) --------------------
  {
    id: "sirli-lavash",
    category: "lavash",
    name: "Sirli lavash",
    description: "Mol go'shti, ko'p eritilgan pishloq, chipslar, pomidor, bodring va sous.",
    price: 32000,
    meta: "Mini · Katta",
    badge: "Xit",
    badgeType: "gold",
    image: "assets/items/sirli-lavash.jpg",
    variants: [
      { label: "Mini", price: 32000 },
      { label: "Katta", price: 36000 }
    ]
  },
  {
    id: "lavash",
    category: "lavash",
    name: "Lavash",
    description: "Klassik qovurilgan lavash — shirali mol go'shti, sabzavotlar va maxsus sous.",
    price: 30000,
    meta: "Mini · Katta",
    badge: null,
    badgeType: null,
    image: "assets/items/lavash.jpg",
    variants: [
      { label: "Mini", price: 30000 },
      { label: "Katta", price: 35000 }
    ]
  },
  {
    id: "tandir-lavash",
    category: "lavash",
    name: "Tandir lavash",
    description: "Tandir xamirida qizdirilgan, xushbo'y va to'yimli katta lavash.",
    price: 40000,
    meta: "Tandir",
    badge: "Yangi",
    badgeType: "fire",
    image: "assets/items/tandir-lavash.jpg"
  },
  {
    id: "mega-rol",
    category: "lavash",
    name: "Mega rol",
    description: "Qarsildoq tovuq, sabzavotlar va kremli sous solingan katta rol.",
    price: 27000,
    meta: "Mini · Katta",
    badge: null,
    badgeType: null,
    image: "assets/items/mega-rol.jpg",
    variants: [
      { label: "Mini", price: 27000 },
      { label: "Katta", price: 35000 }
    ]
  },
  {
    id: "roll",
    category: "lavash",
    name: "ROLL",
    description: "Kesilgan lavash rollar to'plami — sous bilan birga dasturxonga tayyor.",
    price: 38000,
    meta: "Set ko'rinishda",
    badge: null,
    badgeType: null,
    image: "assets/items/roll.jpg"
  },
  {
    id: "shaurma",
    category: "lavash",
    name: "Shaurma",
    description: "Yumshoq non ichida ziravorli mol go'shti, yangi sabzavotlar va sarimsoq sous.",
    price: 30000,
    meta: "Mini · Katta",
    badge: null,
    badgeType: null,
    image: "assets/items/shaurma.jpg",
    variants: [
      { label: "Mini", price: 30000 },
      { label: "Katta", price: 35000 }
    ]
  },
  {
    id: "goshtli-pita",
    category: "lavash",
    name: "Go'shtli pita",
    description: "Yumshoq turkcha pita nonida shirali mol go'shti, pomidor va oq sous.",
    price: 38000,
    meta: "Mol go'shti",
    badge: null,
    badgeType: null,
    image: "assets/items/goshtli-pita.jpg"
  },
  {
    id: "chicken-pita",
    category: "lavash",
    name: "Chicken pita",
    description: "Pita nonida qovurilgan tovuq go'shti, salat va maxsus sous.",
    price: 28000,
    meta: "Tovuq go'shti",
    badge: null,
    badgeType: null,
    image: "assets/items/chicken-pita.jpg"
  },
  {
    id: "klab-sendvich",
    category: "lavash",
    name: "Klab sendvich",
    description: "Qarsildoq toster noni, tovuq go'shti, pishloq, salat bargi va sous.",
    price: 30000,
    meta: "Gril sendvich",
    badge: null,
    badgeType: null,
    image: "assets/items/klab-sendvich.jpg"
  },
  {
    id: "non-kabob",
    category: "lavash",
    name: "Non kabob",
    description: "Xushbo'y non ichida grilda pishirilgan go'sht, piyoz va sabzavotlar.",
    price: 38000,
    meta: "Gril",
    badge: null,
    badgeType: null,
    image: "assets/items/non-kabob.jpg"
  },
  {
    id: "haggi",
    category: "lavash",
    name: "Haggi",
    description: "Baget nonida to'yimli go'sht, eritilgan pishloq, bodring, pomidor va sous.",
    price: 30000,
    meta: "Mini · Katta",
    badge: null,
    badgeType: null,
    image: "assets/items/haggi.jpg",
    variants: [
      { label: "Mini", price: 30000 },
      { label: "Katta", price: 38000 }
    ]
  },
  {
    id: "donar-bolichka",
    category: "lavash",
    name: "Donar bolichka",
    description: "Yumshoq bulochkada donar go'shti, yangi sabzavotlar va sous.",
    price: 28000,
    meta: "Donar",
    badge: null,
    badgeType: null,
    image: "assets/items/donar-bolichka.jpg"
  },
  {
    id: "donar-tarelka",
    category: "lavash",
    name: "Donar tarelka",
    description: "Qutida to'la donar go'shti, oltin kartoshka fri, guruch va yangi sabzavotlar.",
    price: 50000,
    meta: "To'liq porsiya",
    badge: "To'yimli",
    badgeType: "gold",
    image: "assets/combo.jpg"
  },
  {
    id: "izmir",
    category: "lavash",
    name: "Izmir",
    description: "Turkcha uslubdagi shirali go'shtli baget — maxsus ziravor va sous bilan.",
    price: 35000,
    meta: "Standart · Katta",
    badge: null,
    badgeType: null,
    image: "assets/items/izmir.jpg",
    variants: [
      { label: "Standart", price: 35000 },
      { label: "Katta", price: 45000 }
    ]
  },
  {
    id: "sultan-kebab",
    category: "lavash",
    name: "Sultan kebab",
    description: "SULTAN BURGER ning eng to'yimli katta kebab-sendvichi.",
    price: 50000,
    meta: "Firma kebab",
    badge: "Qirol",
    badgeType: "gold",
    image: "assets/items/sultan-kebab.jpg"
  },
  {
    id: "hot-let",
    category: "lavash",
    name: "Hot-Let",
    description: "Katta yumshoq non ichida qovurilgan go'sht, pishloq va issiq sous.",
    price: 40000,
    meta: "Katta",
    badge: null,
    badgeType: null,
    image: "assets/items/hot-let.jpg"
  },
  {
    id: "ay-tvister",
    category: "lavash",
    name: "Ay-tvister",
    description: "Yengil va mazali mini tvister — tez tamaddi uchun qulay.",
    price: 15000,
    meta: "Mini roll",
    badge: null,
    badgeType: null,
    image: "assets/items/ay-tvister.jpg"
  },
  {
    id: "longer",
    category: "lavash",
    name: "LONGER",
    description: "Uzunchoq yumshoq bulochka, qarsildoq tovuq bo'lagi va mayin sous.",
    price: 15000,
    meta: "Hamyonbop",
    badge: null,
    badgeType: null,
    image: "assets/items/longer.jpg"
  },

  // -------------------- 4. HOT-DOG (6 ta) --------------------
  {
    id: "qazili-hotdog",
    category: "hotdog",
    name: "(Qazili) Hot-Dog",
    description: "Haqiqiy qazi, salat, bodring, pomidor va maxsus sous solingan milliy hot-dog.",
    price: 25000,
    meta: "Standart · Katta",
    badge: "Qazi",
    badgeType: "fire",
    image: "assets/hotdog.jpg",
    variants: [
      { label: "Standart", price: 25000 },
      { label: "Katta", price: 35000 }
    ]
  },
  {
    id: "chicken-hot",
    category: "hotdog",
    name: "Chicken hot",
    description: "Qovurilgan tovuq go'shti va pishloqli sous bilan to'ldirilgan issiq hot-dog.",
    price: 28000,
    meta: "Tovuq go'shti",
    badge: null,
    badgeType: null,
    image: "assets/hotdog.jpg"
  },
  {
    id: "karalevskiy-hotdog",
    category: "hotdog",
    name: "Karalevskiy Hot-Dog",
    description: "Katta qirollik hot-dog — 4x, 5x ... 10x sosiska bilan ham buyurtma berish mumkin.",
    price: 20000,
    meta: "4x · 5x · 10x mavjud",
    badge: "Xit",
    badgeType: "gold",
    image: "assets/hotdog.jpg"
  },
  {
    id: "non-hot",
    category: "hotdog",
    name: "NON-HOT",
    description: "Issiq non ichida 2x sosiska, sabzavotlar va klassik souslar.",
    price: 20000,
    meta: "2x sosiska ✓",
    badge: null,
    badgeType: null,
    image: "assets/hotdog.jpg"
  },
  {
    id: "kalbasali-hotdog",
    category: "hotdog",
    name: "Kalbasali Hot-Dog",
    description: "Kolbasa bo'laklari, yangi pomidor, salat va sous bilan.",
    price: 16000,
    meta: "Klassik",
    badge: null,
    badgeType: null,
    image: "assets/hotdog.jpg"
  },
  {
    id: "sasiskali-hotdog",
    category: "hotdog",
    name: "Sasiskali Hot-Dog",
    description: "Klassik 2x sosiskali hot-dog — ketchup, xantal va mayin sous bilan.",
    price: 15000,
    meta: "2x sosiska ✓",
    badge: null,
    badgeType: null,
    image: "assets/hotdog.jpg"
  },

  // -------------------- 5. KFC, FRI & ASSORTI (9 ta) --------------------
  {
    id: "kfc-6x",
    category: "kfc",
    name: "KFC 6x",
    description: "Qarsildoq ziravorli panirovkadagi tovuq bo'laklari. 8x, 12x, 18x, 24x porsiyalarda ham mavjud.",
    price: 30000,
    meta: "8x · 12x · 18x · 24x",
    badge: "Xit",
    badgeType: "gold",
    image: "assets/chicken.jpg"
  },
  {
    id: "chicken-stripsa",
    category: "kfc",
    name: "Chicken stripsa",
    description: "Oltin rangda qovurilgan mayin tovuq stripslari, sous bilan.",
    price: 35000,
    meta: "Sous bilan",
    badge: null,
    badgeType: null,
    image: "assets/chicken.jpg"
  },
  {
    id: "chicken-fri",
    category: "kfc",
    name: "CHICKEN FRI",
    description: "Tovuq bo'laklari, kartoshka fri va eritilgan sous bitta idishda.",
    price: 35000,
    meta: "Miks idish",
    badge: null,
    badgeType: null,
    image: "assets/chicken.jpg"
  },
  {
    id: "assorti",
    category: "kfc",
    name: "Assorti",
    description: "Do'stlar davrasi uchun katta assorti likop — turli xil issiq gazaklar va sous.",
    price: 65000,
    meta: "Katta likop",
    badge: "Kompaniya",
    badgeType: "gold",
    image: "assets/combo.jpg"
  },
  {
    id: "shashli-mix",
    category: "kfc",
    name: "Shashli mix",
    description: "Xushbo'y gril go'shti va sabzavotlar miksi.",
    price: 40000,
    meta: "Miks",
    badge: null,
    badgeType: null,
    image: "assets/kebab.jpg"
  },
  {
    id: "kartoshka-fri",
    category: "kfc",
    name: "Kartoshka fri",
    description: "Tashqi tomoni qarsildoq, ichi yumshoq klassik oltin kartoshka fri.",
    price: 15000,
    meta: "Klassik",
    badge: null,
    badgeType: null,
    image: "assets/items/kartoshka-fri.jpg"
  },
  {
    id: "derevenskiy",
    category: "kfc",
    name: "Derevenskiy",
    description: "Ziravorlar bilan qovurilgan qishloqcha po'stlog'li kartoshka bo'laklari.",
    price: 15000,
    meta: "Ziravorli",
    badge: null,
    badgeType: null,
    image: "assets/items/derevenskiy.jpg"
  },
  {
    id: "goshtli-fri",
    category: "kfc",
    name: "Go'shtli fri",
    description: "Oltin kartoshka fri ustida shirali go'sht bo'laklari va pishloqli sous.",
    price: 38000,
    meta: "Go'sht + sous",
    badge: "Xit",
    badgeType: "fire",
    image: "assets/items/goshtli-fri.jpg"
  },
  {
    id: "katletli-fri",
    category: "kfc",
    name: "Katletli fri",
    description: "Shirali kotlet, kartoshka fri va yangi sabzavotli garnir.",
    price: 35000,
    meta: "To'liq garnir",
    badge: null,
    badgeType: null,
    image: "assets/items/katletli-fri.jpg"
  },

  // -------------------- 6. LUNCH BOX (3 ta — Chegirmali!) --------------------
  {
    id: "lunch-box-1",
    category: "lunchbox",
    name: "Lunch Box #1",
    description: "Shokoladli vafli + Lavash + muzdek Coca-Cola (0.5L). Tejamkor aksiya narxi!",
    price: 40000,
    oldPrice: 55000,
    meta: "Vafli + Lavash + Cola",
    badge: "−15 000",
    badgeType: "fire",
    image: "assets/combo.jpg"
  },
  {
    id: "lunch-box-2",
    category: "lunchbox",
    name: "Lunch Box #2",
    description: "Shokoladli vafli + kartoshka fri + katta donar/burger + Fanta (0.5L).",
    price: 50000,
    oldPrice: 65000,
    meta: "Vafli + Fri + Donar + Fanta",
    badge: "−15 000",
    badgeType: "fire",
    image: "assets/combo.jpg"
  },
  {
    id: "lunch-box-3",
    category: "lunchbox",
    name: "Lunch Box #3",
    description: "Shokoladli vafli + klassik burger + issiq kofe (kapuchino).",
    price: 40000,
    oldPrice: 55000,
    meta: "Vafli + Burger + Kofe",
    badge: "−15 000",
    badgeType: "fire",
    image: "assets/combo.jpg"
  },

  // -------------------- 7. DESSERT SETLAR (3 ta) --------------------
  {
    id: "mevali-vafli",
    category: "dessert",
    name: "Mevali Vafli",
    description: "Issiq pufakli Gongkong vaflisi, yangi mevalar (qulupnay, kivi, malina) va mayin krem bilan.",
    price: 45000,
    meta: "Yangi mevalar",
    badge: "Xit",
    badgeType: "gold",
    image: "assets/waffle.jpg"
  },
  {
    id: "shokoladli-vafli",
    category: "dessert",
    name: "Shokoladli Vafli",
    description: "Klassik yumshoq vafli, suyuq shokoladli sous bilan.",
    price: 20000,
    meta: "Shokoladli",
    badge: null,
    badgeType: null,
    image: "assets/waffle.jpg"
  },
  {
    id: "dessert-boks",
    category: "dessert",
    name: "Dessert Boks",
    description: "Katta shirinlik boks: vafli shariklari, banan, kivi, mandarin, shokolad sousi va muzqaymoq.",
    price: 50000,
    meta: "Bento set",
    badge: "Yangi",
    badgeType: "gold",
    image: "assets/dessert.jpg"
  }
];

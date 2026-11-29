/*
 * ODUNE — shop settings and products. The only file to edit for products, prices and stock.
 *
 * price:     number in AED, or null while the price is not set ("Price coming soon").
 * status:    "available" (in stock) | "preorder" | "soldout"
 * sizes:     each size has its own stock. Put stock: 0 when a size is sold out.
 * images:    files in docs/assets/img/ (portrait 4:5). Empty [] = ODUNE logo card in `tone` colour.
 * tone:      colour of the logo card: "sand" | "clay" | "indigo" | "terracotta"
 * Texts in { en, fr, ar } are shown in the visitor's language.
 */

window.ODUNE_SETTINGS = {
  currency: { en: "AED", fr: "AED", ar: "د.إ" },
  instagram: "odune_me",
  email: "odune.contact@gmail.com",
  whatsapp: "" // e.g. "971501234567" (no +, no spaces). Empty = hidden
};

window.ODUNE_PRODUCTS = [
  {
    id: "the-first-step",
    name: "The First Step",
    type: { en: "Socks", fr: "Chaussettes", ar: "جوارب" },
    price: 40,
    status: "available",
    tone: "sand",
    images: [],
    sizes: [
      { label: { en: "Women", fr: "Femme", ar: "نسائي" }, stock: 50 },
      { label: { en: "Men", fr: "Homme", ar: "رجالي" }, stock: 50 }
    ],
    delivery: {
      en: "In stock. The first 100 orders are delivered before Christmas; the next ones before 31 December.",
      fr: "En stock. Les 100 premières commandes sont livrées avant Noël, les suivantes avant le 31 décembre.",
      ar: "متوفر. تُسلَّم أول ١٠٠ طلبية قبل عيد الميلاد، والطلبات التالية قبل ٣١ ديسمبر."
    },
    description: {
      en: "Every journey into the desert starts with a first step. Our socks are made for the walk, the ride and every day in between.",
      fr: "Chaque voyage dans le désert commence par un premier pas. Nos chaussettes sont faites pour la marche, la course et tous les jours entre les deux.",
      ar: "كل رحلة إلى الصحراء تبدأ بخطوة أولى. جواربنا مصنوعة للمشي والركوب ولكل يوم بينهما."
    }
  },
  {
    id: "the-first-ride",
    name: "The First Ride",
    type: { en: "T-shirt", fr: "T-shirt", ar: "تي شيرت" },
    price: null,
    status: "available",
    tone: "clay",
    images: [],
    sizes: [
      { label: "M", stock: 10 },
      { label: "L", stock: 10 },
      { label: "XL", stock: 5 },
      { label: "XXL", stock: 5 }
    ],
    delivery: {
      en: "In stock. Delivery between 21 and 25 December for Dubai residents.",
      fr: "En stock. Livraison entre le 21 et le 25 décembre pour les résidents de Dubaï.",
      ar: "متوفر. التوصيل بين ٢١ و٢٥ ديسمبر للمقيمين في دبي."
    },
    description: {
      en: "For the first ride at dawn, when the track is still cool and the desert wakes up. Only 30 pieces.",
      fr: "Pour la première course à l'aube, quand la piste est encore fraîche et que le désert se réveille. Seulement 30 pièces.",
      ar: "للركوب الأول عند الفجر، حين يكون المضمار بارداً وتستيقظ الصحراء. ٣٠ قطعة فقط."
    }
  },
  {
    id: "desert-silence",
    name: "Desert Silence",
    type: { en: "Hoodie", fr: "Hoodie", ar: "هودي" },
    price: null,
    status: "preorder",
    tone: "indigo",
    images: [],
    sizes: [
      { label: "S", stock: 1 },
      { label: "M", stock: 12 },
      { label: "L", stock: 12 },
      { label: "XL", stock: 4 },
      { label: "XXL", stock: 1 }
    ],
    delivery: {
      en: "Pre-order. We are choosing the perfect colour; your piece is made as soon as it is chosen. We will confirm the delivery date with you.",
      fr: "Précommande. Nous choisissons la couleur parfaite ; votre pièce est fabriquée dès qu'elle est choisie. Nous vous confirmerons la date de livraison.",
      ar: "طلب مسبق. نحن نختار اللون المثالي، وتُصنع قطعتك فور اختياره. سنؤكد لك موعد التوصيل."
    },
    description: {
      en: "The silence of the dunes at night, the warmth you need when the desert cools down. Only 30 pieces.",
      fr: "Le silence des dunes la nuit, la chaleur dont on a besoin quand le désert se rafraîchit. Seulement 30 pièces.",
      ar: "صمت الكثبان في الليل، والدفء الذي تحتاجه حين تبرد الصحراء. ٣٠ قطعة فقط."
    }
  },
  {
    id: "the-rider",
    name: "The Rider",
    type: { en: "Pants", fr: "Pantalon", ar: "بنطال" },
    price: null,
    status: "preorder",
    tone: "terracotta",
    images: [],
    sizes: [
      { label: "S", stock: 1 },
      { label: "M", stock: 12 },
      { label: "L", stock: 12 },
      { label: "XL", stock: 4 },
      { label: "XXL", stock: 1 }
    ],
    delivery: {
      en: "Pre-order. We are choosing the perfect colour; your piece is made as soon as it is chosen. We will confirm the delivery date with you.",
      fr: "Précommande. Nous choisissons la couleur parfaite ; votre pièce est fabriquée dès qu'elle est choisie. Nous vous confirmerons la date de livraison.",
      ar: "طلب مسبق. نحن نختار اللون المثالي، وتُصنع قطعتك فور اختياره. سنؤكد لك موعد التوصيل."
    },
    description: {
      en: "Cut for the saddle and for the city. Made for those who ride, walk and keep moving. Only 30 pieces.",
      fr: "Coupé pour la selle et pour la ville. Fait pour celles et ceux qui montent, marchent et avancent. Seulement 30 pièces.",
      ar: "مصمم للسرج وللمدينة. لمن يركب ويمشي ويواصل التقدم. ٣٠ قطعة فقط."
    }
  }
];

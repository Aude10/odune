/*
 * ODUNE — shop settings and products. The only file to edit for products, prices and stock.
 *
 * price:     number in AED, or null while the price is not set ("Price coming soon").
 * status:    "available" (in stock) | "preorder" | "soldout"
 * sizes:     each size has its own stock. Put stock: 0 when a size is sold out.
 * images:    files in docs/assets/img/ (portrait 4:5). Empty [] = ODUNE logo card in `tone` colour.
 *            Put the photo of the piece being worn in the list as well (e.g. "hoodie-worn.jpg").
 * draft:     true = hidden from the shop (not live yet). Preview it with ?preview=1 in the address.
 * pairs:     true = the order asks for a number of pairs (socks).
 * compareAt: old price shown crossed out (e.g. 650).
 * offer:     launch offer for every `buy` items ordered: `free` x `freeItem` offered.
 * badge:     optional text shown on the photo instead of the status (e.g. "Revealed 24 Dec").
 * tone:      colour of the logo card: "sand" | "clay" | "indigo" | "terracotta"
 * Texts in { en, fr, ar } are shown in the visitor's language.
 */

window.ODUNE_SETTINGS = {
  currency: { en: "AED", fr: "AED", ar: "د.إ" },
  instagram: "odune_me",
  email: "odune.contact@gmail.com",
  whatsapp: "971522192859" // no +, no spaces. Empty = hidden
};

window.ODUNE_PRODUCTS = [
  {
    id: "the-first-step",
    name: "The First Step",
    type: { en: "Socks", fr: "Chaussettes", ar: "جوارب" },
    pairs: true, // order quantity is asked as a number of pairs
    price: 40,
    status: "available",
    tone: "sand",
    images: ["shop-chaussettes-01-portees.jpg", "shop-socks.jpg", "shop-chaussettes-02-sur-chameau.jpg", "shop-chaussettes-03-detail.jpg", "shop-bundle-tee-socks.jpg"],
    offer: {
      buy: 3, free: 1,
      freeItem: { en: "pair of socks", fr: "paire de chaussettes", ar: "زوج جوارب" },
      text: { en: "Buy 3 pairs, get 1 more pair free.", fr: "3 paires achetées, 1 paire offerte.", ar: "اشترِ ٣ أزواج واحصل على زوج إضافي مجاناً." }
    },
    sizes: [
      { label: { en: "Women", fr: "Femme", ar: "نسائي" }, stock: 100 },
      { label: { en: "Men", fr: "Homme", ar: "رجالي" }, stock: 100 }
    ],
    delivery: {
      en: "In stock. Delivered between 21 and 25 December.",
      fr: "En stock. Livraison entre le 21 et le 25 décembre.",
      ar: "متوفر. التوصيل بين ٢١ و٢٥ ديسمبر."
    },
    description: {
      en: "Every journey into the desert starts with a first step. Ribbed cream socks with chocolate heel and toe and an embroidered camel, made for the walk, the ride and every day in between.",
      fr: "Chaque voyage dans le désert commence par un premier pas. Chaussettes côtelées crème, talon et pointe chocolat, chameau brodé : faites pour la marche, la course et tous les jours entre les deux.",
      ar: "كل رحلة إلى الصحراء تبدأ بخطوة أولى. جوارب مضلّعة بلون كريمي مع كعب ومقدمة بلون الشوكولاتة وجمل مطرّز، للمشي والركوب ولكل يوم بينهما."
    }
  },
  {
    id: "the-first-ride",
    name: "The First Ride",
    type: { en: "T-shirt", fr: "T-shirt", ar: "تي شيرت" },
    price: 160,
    status: "available",
    tone: "clay",
    images: ["shop-tee-front.jpg", "shop-tee-back.jpg", "shop-tshirt-01-face.jpg", "shop-tshirt-02-trois-quarts.jpg", "shop-tshirt-04-dos-desert.jpg", "shop-tshirt-03-detail-broderie.jpg", "shop-lifestyle-camel-collection.jpg"],
    offer: {
      buy: 2, free: 1,
      freeItem: { en: "pair of socks", fr: "paire de chaussettes", ar: "زوج جوارب" },
      text: { en: "Buy 2 T-shirts, get 1 pair of socks free.", fr: "2 T-shirts achetés, 1 paire de chaussettes offerte.", ar: "اشترِ ٢ تي شيرت واحصل على زوج جوارب مجاناً." }
    },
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
      en: "For the first ride at dawn, when the track is still cool and the desert wakes up. Sand-coloured T-shirt with a camel embroidered on the chest and “Where the Desert Feels Like Home” embroidered on the back. Only 30 pieces.",
      fr: "Pour la première course à l'aube, quand la piste est encore fraîche et que le désert se réveille. T-shirt couleur sable, chameau brodé sur la poitrine et « Where the Desert Feels Like Home » brodé dans le dos. Seulement 30 pièces.",
      ar: "للركوب الأول عند الفجر، حين يكون المضمار بارداً وتستيقظ الصحراء. تي شيرت بلون الرمال، مع جمل مطرّز على الصدر وعبارة «Where the Desert Feels Like Home» مطرّزة على الظهر. ٣٠ قطعة فقط."
    }
  },
  {
    id: "desert-silence-the-rider-set",
    name: "Desert Silence × The Rider",
    type: { en: "Hoodie + pants set", fr: "Set hoodie + pantalon", ar: "طقم هودي + بنطال" },
    price: 500,
    compareAt: 650,
    status: "preorder",
    tone: "indigo",
    // worn first, then not worn (set-07 is a montage of the hoodie and pants photos, not one photo)
    images: ["shop-set-01-porte-face.jpg", "shop-set-07-non-porte-montage.jpg", "shop-set-02-porte-dos.jpg", "shop-set-03-porte-profil.jpg", "shop-set-05-porte-desert.jpg", "shop-set-06-porte-desert-chameau.jpg", "shop-set-04-porte-face-lierre.jpg"],
    badge: { en: "Revealed 24 December", fr: "Dévoilé le 24 décembre", ar: "يُكشف عنه في ٢٤ ديسمبر" },
    sizes: [
      { label: "S", stock: 1 },
      { label: "M", stock: 12 },
      { label: "L", stock: 12 },
      { label: "XL", stock: 4 },
      { label: "XXL", stock: 1 }
    ],
    delivery: {
      en: "Blind pre-order. The set will be revealed on 24 December, when I am back from my trek. Pre-order it now without seeing it at the launch price of AED 500 instead of AED 650. Delivery before 31 December, on the day that suits you: we confirm the date with you.",
      fr: "Précommande à l'aveugle. Le set sera dévoilé le 24 décembre, à mon retour de trek. Précommandez-le dès maintenant sans l'avoir vu, au prix de lancement de 500 AED au lieu de 650 AED. Livraison avant le 31 décembre, au jour qui vous convient : nous vous confirmerons la date.",
      ar: "طلب مسبق دون رؤية القطعة. سيُكشف عن الطقم في ٢٤ ديسمبر بعد عودتي من الرحلة. اطلبه الآن بسعر الإطلاق ٥٠٠ درهم بدلاً من ٦٥٠ درهماً. التوصيل قبل ٣١ ديسمبر في اليوم الذي يناسبك، وسنؤكد معك الموعد."
    },
    description: {
      en: "One “Desert Silence” hoodie and one “The Rider” pants: the warmth of the dunes at night, cut for the saddle and for the city. The size you choose applies to both pieces; if you need two different sizes, just say so in your message. Only 30 sets.",
      fr: "Un hoodie « Desert Silence » et un pantalon « The Rider » : la chaleur des dunes la nuit, coupé pour la selle et pour la ville. La taille choisie vaut pour les deux pièces ; s'il vous faut deux tailles différentes, précisez-le dans votre message. Seulement 30 sets.",
      ar: "هودي «Desert Silence» وبنطال «The Rider»: دفء الكثبان ليلاً، بتصميم يناسب السرج والمدينة. المقاس الذي تختاره ينطبق على القطعتين؛ وإن احتجت مقاسين مختلفين فاذكر ذلك في رسالتك. ٣٠ طقماً فقط."
    }
  },
  {
    id: "desert-silence",
    draft: true, // photos added; hidden until Aude confirms the stock (shared with the set or separate?)
    name: "Desert Silence",
    type: { en: "Hoodie", fr: "Hoodie", ar: "هودي" },
    price: 350,
    status: "preorder",
    tone: "indigo",
    images: ["shop-hoodie-01-porte-face.jpg", "shop-hoodie-04-non-porte-face.jpg", "shop-hoodie-02-porte-dos.jpg", "shop-hoodie-05-non-porte-dos.jpg", "shop-hoodie-03-porte-face-lierre.jpg", "shop-hoodie-06-detail-broderie.jpg"],
    badge: { en: "Revealed 24 December", fr: "Dévoilé le 24 décembre", ar: "يُكشف عنه في ٢٤ ديسمبر" },
    sizes: [
      { label: "S", stock: 1 }, { label: "M", stock: 12 }, { label: "L", stock: 12 }, { label: "XL", stock: 4 }, { label: "XXL", stock: 1 }
    ],
    delivery: {
      en: "Pre-order. Delivery before 31 December, on the day that suits you: we confirm the date with you.",
      fr: "Précommande. Livraison avant le 31 décembre, au jour qui vous convient : nous vous confirmerons la date.",
      ar: "طلب مسبق. التوصيل قبل ٣١ ديسمبر في اليوم الذي يناسبك، وسنؤكد معك الموعد."
    },
    description: {
      en: "The silence of the dunes at night, the warmth you need when the desert cools down. Also available as a set with The Rider pants.",
      fr: "Le silence des dunes la nuit, la chaleur dont on a besoin quand le désert se rafraîchit. Existe aussi en set avec le pantalon The Rider.",
      ar: "صمت الكثبان في الليل، والدفء الذي تحتاجه حين تبرد الصحراء. متوفر أيضاً كطقم مع بنطال The Rider."
    }
  },
  {
    id: "the-rider",
    draft: true, // photos added; hidden until Aude confirms the stock (shared with the set or separate?)
    name: "The Rider",
    type: { en: "Pants", fr: "Pantalon", ar: "بنطال" },
    price: 300,
    status: "preorder",
    tone: "terracotta",
    images: ["shop-pantalon-01-porte-face.jpg", "shop-pantalon-04-non-porte-plie.jpg", "shop-pantalon-02-porte-cote.jpg", "shop-pantalon-03-porte-marche.jpg", "shop-pantalon-05-detail-broderie.jpg"],
    badge: { en: "Revealed 24 December", fr: "Dévoilé le 24 décembre", ar: "يُكشف عنه في ٢٤ ديسمبر" },
    sizes: [
      { label: "S", stock: 1 }, { label: "M", stock: 12 }, { label: "L", stock: 12 }, { label: "XL", stock: 4 }, { label: "XXL", stock: 1 }
    ],
    delivery: {
      en: "Pre-order. Delivery before 31 December, on the day that suits you: we confirm the date with you.",
      fr: "Précommande. Livraison avant le 31 décembre, au jour qui vous convient : nous vous confirmerons la date.",
      ar: "طلب مسبق. التوصيل قبل ٣١ ديسمبر في اليوم الذي يناسبك، وسنؤكد معك الموعد."
    },
    description: {
      en: "Cut for the saddle and for the city. Made for those who ride, walk and keep moving. Also available as a set with the Desert Silence hoodie.",
      fr: "Coupé pour la selle et pour la ville. Fait pour celles et ceux qui montent, marchent et avancent. Existe aussi en set avec le hoodie Desert Silence.",
      ar: "مصمم للسرج وللمدينة. لمن يركب ويمشي ويواصل التقدم. متوفر أيضاً كطقم مع هودي Desert Silence."
    }
  }
];

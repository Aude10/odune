/*
 * ODUNE — shop settings and products. The only file to edit for products, prices and stock.
 *
 * price:     number in AED, or null while the price is not set ("Price coming soon").
 * status:    "available" (in stock) | "preorder" | "soldout"
 * sizes:     each size has its own stock. Put stock: 0 when a size is sold out.
 * stockFrom: ids of the pieces a set is made of: its stock per size = the smallest of theirs.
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
      en: "In stock. Delivered anywhere in the UAE within 7 days of payment.",
      fr: "En stock. Livraison partout aux Émirats sous 7 jours après le paiement.",
      ar: "متوفر. التوصيل إلى أي مكان في الإمارات خلال ٧ أيام من الدفع."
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
      en: "In stock. Delivered anywhere in the UAE within 7 days of payment.",
      fr: "En stock. Livraison partout aux Émirats sous 7 jours après le paiement.",
      ar: "متوفر. التوصيل إلى أي مكان في الإمارات خلال ٧ أيام من الدفع."
    },
    description: {
      en: "For the first ride at dawn, when the track is still cool and the desert wakes up. Sand-coloured T-shirt with a camel embroidered on the chest and “Where the Desert Feels Like Home” embroidered on the back. Only 30 pieces.",
      fr: "Pour la première course à l'aube, quand la piste est encore fraîche et que le désert se réveille. T-shirt couleur sable, chameau brodé sur la poitrine et « Where the Desert Feels Like Home » brodé dans le dos. Seulement 30 pièces.",
      ar: "للركوب الأول عند الفجر، حين يكون المضمار بارداً وتستيقظ الصحراء. تي شيرت بلون الرمال، مع جمل مطرّز على الصدر وعبارة «Where the Desert Feels Like Home» مطرّزة على الظهر. ٣٠ قطعة فقط."
    }
  },
  {
    id: "desert-silence-the-rider-set",
    sizeGuide: ["hoodie", "pants"],
    name: "Desert Silence × The Rider",
    type: { en: "Hoodie + pants set", fr: "Set hoodie + pantalon", ar: "طقم هودي + بنطال" },
    price: 500,
    compareAt: 650,
    status: "preorder",
    tone: "indigo",
    // worn first, then not worn
    images: ["shop-set-01-porte-face.jpg", "shop-set-08-non-porte.jpg", "shop-set-02-porte-dos.jpg", "shop-set-03-porte-profil.jpg", "shop-set-05-porte-desert.jpg", "shop-set-06-porte-desert-chameau.jpg", "shop-set-04-porte-face-lierre.jpg"],
    // the set's stock is worked out from the hoodie and pants below (smallest of the two, per size)
    stockFrom: ["desert-silence", "the-rider"],
    sizes: [{ label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }, { label: "XXL" }],
    delivery: {
      en: "Pre-order at the launch price of AED 500 instead of AED 650. Delivered anywhere in the UAE within 7 days of payment.",
      fr: "Précommande au prix de lancement de 500 AED au lieu de 650 AED. Livraison partout aux Émirats sous 7 jours après le paiement.",
      ar: "طلب مسبق بسعر الإطلاق ٥٠٠ درهم بدلاً من ٦٥٠ درهماً. التوصيل إلى أي مكان في الإمارات خلال ٧ أيام من الدفع."
    },
    description: {
      en: "One “Desert Silence” hoodie and one “The Rider” pants: the warmth of the dunes at night, cut for the saddle and for the city. The size you choose applies to both pieces; if you need two different sizes, just say so in your message. Only 30 sets.",
      fr: "Un hoodie « Desert Silence » et un pantalon « The Rider » : la chaleur des dunes la nuit, coupé pour la selle et pour la ville. La taille choisie vaut pour les deux pièces ; s'il vous faut deux tailles différentes, précisez-le dans votre message. Seulement 30 sets.",
      ar: "هودي «Desert Silence» وبنطال «The Rider»: دفء الكثبان ليلاً، بتصميم يناسب السرج والمدينة. المقاس الذي تختاره ينطبق على القطعتين؛ وإن احتجت مقاسين مختلفين فاذكر ذلك في رسالتك. ٣٠ طقماً فقط."
    }
  },
  {
    id: "desert-silence",
    sizeGuide: ["hoodie"],
    name: "Desert Silence",
    type: { en: "Hoodie", fr: "Hoodie", ar: "هودي" },
    price: 350,
    status: "preorder",
    tone: "indigo",
    images: ["shop-hoodie-01-porte-face.jpg", "shop-hoodie-04-non-porte-face.jpg", "shop-hoodie-02-porte-dos.jpg", "shop-hoodie-05-non-porte-dos.jpg", "shop-hoodie-03-porte-face-lierre.jpg", "shop-hoodie-06-detail-broderie.jpg"],
    // stock left after the sales of 23 Dec; the set takes its stock from these numbers
    sizes: [
      { label: "S", stock: 1 }, { label: "M", stock: 12 }, { label: "L", stock: 10 }, { label: "XL", stock: 3 }, { label: "XXL", stock: 1 }
    ],
    delivery: {
      en: "Pre-order. Delivered anywhere in the UAE within 7 days of payment.",
      fr: "Précommande. Livraison partout aux Émirats sous 7 jours après le paiement.",
      ar: "طلب مسبق. التوصيل إلى أي مكان في الإمارات خلال ٧ أيام من الدفع."
    },
    description: {
      en: "The silence of the dunes at night, the warmth you need when the desert cools down. Also available as a set with The Rider pants.",
      fr: "Le silence des dunes la nuit, la chaleur dont on a besoin quand le désert se rafraîchit. Existe aussi en set avec le pantalon The Rider.",
      ar: "صمت الكثبان في الليل، والدفء الذي تحتاجه حين تبرد الصحراء. متوفر أيضاً كطقم مع بنطال The Rider."
    }
  },
  {
    id: "the-rider",
    sizeGuide: ["pants"],
    name: "The Rider",
    type: { en: "Pants", fr: "Pantalon", ar: "بنطال" },
    price: 300,
    status: "preorder",
    tone: "terracotta",
    images: ["shop-pantalon-01-porte-face.jpg", "shop-pantalon-04-non-porte-plie.jpg", "shop-pantalon-02-porte-cote.jpg", "shop-pantalon-03-porte-marche.jpg", "shop-pantalon-05-detail-broderie.jpg"],
    // stock left after the sales of 23 Dec; the set takes its stock from these numbers
    sizes: [
      { label: "S", stock: 1 }, { label: "M", stock: 11 }, { label: "L", stock: 11 }, { label: "XL", stock: 4 }, { label: "XXL", stock: 1 }
    ],
    delivery: {
      en: "Pre-order. Delivered anywhere in the UAE within 7 days of payment.",
      fr: "Précommande. Livraison partout aux Émirats sous 7 jours après le paiement.",
      ar: "طلب مسبق. التوصيل إلى أي مكان في الإمارات خلال ٧ أيام من الدفع."
    },
    description: {
      en: "Cut for the saddle and for the city. Made for those who ride, walk and keep moving. Also available as a set with the Desert Silence hoodie.",
      fr: "Coupé pour la selle et pour la ville. Fait pour celles et ceux qui montent, marchent et avancent. Existe aussi en set avec le hoodie Desert Silence.",
      ar: "مصمم للسرج وللمدينة. لمن يركب ويمشي ويواصل التقدم. متوفر أيضاً كطقم مع هودي Desert Silence."
    }
  }
];

/*
 * Size guides (Aude's chart, 23 Dec 2026), in inches, garment laid flat. Columns follow the site sizes (chart's 2XL = XXL).
 * A product shows them with sizeGuide: ["hoodie"], ["pants"] or both.
 */
window.ODUNE_SIZE_GUIDES = {
  sizes: ["S", "M", "L", "XL", "XXL"],
  hoodie: {
    title: { en: "Hoodie", fr: "Hoodie", ar: "هودي" },
    rows: [
      [{ en: "Chest", fr: "Poitrine", ar: "الصدر" }, [21, 22, 23, 24, 25]],
      [{ en: "Bottom hem (hip), relaxed", fr: "Bas (hanches), au repos", ar: "الحافة السفلية (الورك) دون شد" }, [16.5, 17.5, 18.5, 19.5, 20.5]],
      [{ en: "Length", fr: "Longueur", ar: "الطول" }, [26, 27, 28, 29, 30]],
      [{ en: "Shoulder", fr: "Épaules", ar: "الكتف" }, [20, 21, 22, 23, 24]],
      [{ en: "Sleeve", fr: "Manche", ar: "الكم" }, [23, 24, 25, 26, 27]],
      [{ en: "Bicep", fr: "Biceps", ar: "العضد" }, [7.5, 8, 8.5, 9, 9.5]],
      [{ en: "Cuff", fr: "Poignet", ar: "فتحة الكم" }, [3.5, 3.75, 4, 4.5, 5]]
    ]
  },
  pants: {
    title: { en: "Pants", fr: "Pantalon", ar: "بنطال" },
    rows: [
      [{ en: "Waist, relaxed", fr: "Taille, au repos", ar: "الخصر دون شد" }, [13, 14, 14.5, 15, 15.5]],
      [{ en: "Length", fr: "Longueur", ar: "الطول" }, [40, 41, 42, 43, 44]],
      [{ en: "Thigh", fr: "Cuisse", ar: "الفخذ" }, [12, 12.5, 13.5, 14.5, 15]],
      [{ en: "Hip", fr: "Hanches", ar: "الورك" }, [20, 21, 22, 23, 24]],
      [{ en: "Knee", fr: "Genou", ar: "الركبة" }, [8.5, 9, 9.5, 10, 10.5]],
      [{ en: "Leg opening", fr: "Bas de jambe", ar: "فتحة الساق" }, [3.5, 4, 4.5, 5, 5.5]],
      [{ en: "Rise (U)", fr: "Fourche (U)", ar: "طول الحِجر (U)" }, [26, 27, 28, 29, 30]]
    ]
  }
};

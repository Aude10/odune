/*
 * ODUNE — shop settings and products.
 * This is the only file to edit to change products, prices, stock or payment links.
 *
 * status:      "available"  -> in stock, ships within the shipping times below
 *              "preorder"   -> paid now, made / shipped from `shipDate`
 *              "soldout"    -> shown, but cannot be bought
 * paymentLink: the Stripe Payment Link for this piece (https://buy.stripe.com/...).
 *              Leave "" while Stripe is not ready: the button becomes
 *              "Reserve via Instagram / WhatsApp" so you can still take orders.
 * edition:     total pieces made; remaining: pieces still available (update by hand).
 * images:      files in docs/assets/img/ (portrait 4:5 looks best).
 */

window.ODUNE_SETTINGS = {
  currency: "AED",
  instagram: "odune_me",          // brand Instagram handle (used for "Reserve via Instagram")
  whatsapp: "",                   // e.g. "971501234567" (no +, no spaces). Empty = hidden
  email: "",                      // e.g. "hello@odune.me". Empty = hidden
  announcement: "Edition 01 — pre-orders open · Limited editions of 30 to 50 pieces · Shipping across the GCC"
};

window.ODUNE_PRODUCTS = [
  {
    id: "dune-overshirt",
    name: "The Dune Overshirt",
    tagline: "Light as the morning wind on the sand.",
    price: 650,
    status: "preorder",
    shipDate: "January 2027",
    edition: 40,
    remaining: 40,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: "Sand",
    images: ["fabrics.jpg", "process-threads.jpg"],
    description: "PLACEHOLDER — Aude to replace with the real piece: a loose, breathable overshirt cut for long days outside, from the city to the dunes.",
    material: "PLACEHOLDER — fabric, composition, origin.",
    care: "Gentle cold wash, dry in the shade, iron on low.",
    madeIn: "Made in the UAE by a small local workshop.",
    paymentLink: ""
  },
  {
    id: "ghaf-dress",
    name: "The Ghaf Dress",
    tagline: "Rooted, generous, made to last.",
    price: 890,
    status: "preorder",
    shipDate: "January 2027",
    edition: 30,
    remaining: 30,
    sizes: ["XS", "S", "M", "L"],
    colors: "Chocolate",
    images: ["ghaf.jpg", "fabrics.jpg"],
    description: "PLACEHOLDER — Aude to replace with the real piece.",
    material: "PLACEHOLDER — fabric, composition, origin.",
    care: "Gentle cold wash, dry in the shade.",
    madeIn: "Made in the UAE by a small local workshop.",
    paymentLink: ""
  },
  {
    id: "ripple-trousers",
    name: "The Ripple Trousers",
    tagline: "Wide, fluid, shaped by the wind.",
    price: 550,
    status: "preorder",
    shipDate: "January 2027",
    edition: 50,
    remaining: 50,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: "Beige",
    images: ["ripples-shadow.jpg", "process-threads.jpg"],
    description: "PLACEHOLDER — Aude to replace with the real piece.",
    material: "PLACEHOLDER — fabric, composition, origin.",
    care: "Gentle cold wash, dry in the shade.",
    madeIn: "Made in the UAE by a small local workshop.",
    paymentLink: ""
  }
];

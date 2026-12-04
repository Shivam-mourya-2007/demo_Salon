/**
 * Site Configuration & Content
 * All business details, service catalogs, reviews, gallery items, and contact info.
 * Dynamically reads environment overrides from import.meta.env with full static fallbacks.
 */

const env = import.meta.env || {}

const callNum = env.VITE_CALL_NUMBER || "07947130587"
const callDisplay = env.VITE_CALL_NUMBER_DISPLAY || "079 4713 0587"
const waNum = env.VITE_WHATSAPP_NUMBER || "918288883276"
const waDisplay = env.VITE_WHATSAPP_NUMBER_DISPLAY || "+91 82888 83276"
const waMsg = env.VITE_WHATSAPP_DEFAULT_MESSAGE || "Hi, I'd like to book an appointment."
const hoursOpens = env.VITE_HOURS_OPENS || "10:00 AM"
const hoursCloses = env.VITE_HOURS_CLOSES || "[TODO: Closing Time, e.g. 9:00 PM]"

export const siteConfig = {
  // Brand Identity
  brand: {
    name: env.VITE_SITE_NAME || "Head Office",
    legalName: env.VITE_SITE_LEGAL_NAME || "Head Office – A Family Salon",
    tagline: env.VITE_SITE_TAGLINE || "A Family Salon",
    descriptor: "Unisex Grooming & Wellness",
    heroHeadline: "Crafted grooming for every generation of your family.",
    heroSubline: "Precision haircuts, colour, facials, bridal, nails, and quiet salon care at Agarwal Lifestyle, Rustomjee Global City, Virar West.",
    establishedNote: "Virar West • By Appointment & Walk-ins",
    logoMarkPath: "/logo/logo-mark.png",
    logoFullPath: "/logo/logo-full.png",
    metaTitle: "Head Office – A Family Salon | Virar West",
    metaDescription:
      "A unisex family salon at Rustomjee Global City, Virar West. Dedicated to quiet craft, soothing ambience, and customer delight.",
  },

  // Contact & Channels
  contact: {
    callNumber: callNum,
    callNumberDisplay: callDisplay,
    callHref: `tel:${callNum}`,
    
    whatsappNumber: waNum,
    whatsappDisplay: waDisplay,
    whatsappMessage: waMsg,
    whatsappHref: `https://wa.me/${waNum}?text=${encodeURIComponent(waMsg)}`,
    
    address: {
      line1: env.VITE_ADDRESS_LINE1 || "Shop No 39, Bldg No 13, Agarwal Lifestyle",
      locality: env.VITE_ADDRESS_LOCALITY || "Rustomjee Global City, Virar West",
      cityStateZip: env.VITE_ADDRESS_CITY_STATE_ZIP || "Vasai-Virar, Maharashtra 401303",
      full: env.VITE_ADDRESS_FULL || "Shop No 39, Bldg No 13, Agarwal Lifestyle, Rustomjee Global City, Virar West, Vasai-Virar, Maharashtra 401303",
    },

    hours: {
      schedule: env.VITE_HOURS_SCHEDULE || "Monday – Sunday",
      opens: hoursOpens,
      closes: hoursCloses,
      display: `Daily: ${hoursOpens} – ${hoursCloses}`,
      note: "Prior booking recommended for bridal, hair transformations & evening visits",
    },

    map: {
      embedUrl:
        env.VITE_GOOGLE_MAPS_EMBED_URL ||
        "https://www.google.com/maps?q=Shop+No+39,+Bldg+No+13,+Agarwal+Lifestyle,+Rustomjee+Global+City,+Virar+West,+Vasai-Virar,+Maharashtra+401303&output=embed",
      directionsUrl:
        env.VITE_GOOGLE_MAPS_DIRECTIONS_URL ||
        "https://maps.google.com/?q=Shop+No+39,+Bldg+No+13,+Agarwal+Lifestyle,+Rustomjee+Global+City,+Virar+West,+Vasai-Virar,+Maharashtra+401303",
    },
  },

  // Ratings & Social Proof
  ratings: {
    score: parseFloat(env.VITE_RATING_SCORE) || 4.8,
    outOf: 5,
    reviewCount: parseInt(env.VITE_RATING_COUNT, 10) || 102,
    platform: "Google Reviews",
    summary: `${env.VITE_RATING_SCORE || "4.8"} / 5 from ${env.VITE_RATING_COUNT || "102"} Google reviews`,
  },

  // Editorial Quotes (unboxed large typography)
  reviews: [
    {
      id: "rev-1",
      quote: "Soothing ambience, customer delight focused, professional staff.",
      author: "Verified Client",
      serviceNote: "Salon Experience & Ambience",
      rating: 5,
    },
    {
      id: "rev-2",
      quote: "Best service, best staff.",
      author: "Local Patron",
      serviceNote: "Regular Grooming",
      rating: 5,
    },
    {
      id: "rev-3",
      quote: "Very awesome experience, visited for haircut and pedicure.",
      author: "Family Member",
      serviceNote: "Haircut & Pedicure",
      rating: 5,
    },
  ],

  // Service Menu Grouped
  serviceGroups: [
    {
      id: "hair",
      title: "Hair",
      hasPhoto: true,
      image: "/gallery/hair-balayage-layers.webp",
      alt: "Layered haircut and balayage styling at Head Office salon",
      tagline: "Haircuts, washes, blow dry styling, and reconditioning.",
      items: [
        { name: "Haircut", price: "Price on request" },
        { name: "Hairstyling", price: "Price on request" },
        { name: "Blow dry", price: "Price on request" },
        { name: "Hair extensions", price: "Price on request" },
        { name: "Perms", price: "Price on request" },
        { name: "Shampoo & conditioning", price: "Price on request" },
        { name: "Hair threading", price: "Price on request" },
      ],
    },
    {
      id: "colour-waves",
      title: "Colour & Waves",
      hasPhoto: true,
      image: "/gallery/hair-burgundy-waves.webp",
      alt: "Burgundy hair colour and soft dimensional waves at Head Office salon",
      tagline: "Balayage, global colour, highlights, and wave styling.",
      items: [
        { name: "Balayage", price: "Price on request" },
        { name: "Hair colour & root touch-up", price: "Price on request" },
        { name: "Highlights & streaks", price: "Price on request" },
        { name: "Waves & texture styling", price: "Price on request" },
      ],
    },
    {
      id: "mens-grooming",
      title: "Men's Grooming",
      hasPhoto: true,
      image: "/gallery/men-skin-fade.webp",
      alt: "Men's skin fade haircut and beard detailing at Head Office salon",
      tagline: "Precision fades, classic scissor cuts, beard styling, and clean shaves.",
      items: [
        { name: "Men's haircut & skin fade", price: "Price on request" },
        { name: "Beard trim & shaping", price: "Price on request" },
        { name: "Traditional shaving", price: "Price on request" },
        { name: "Men's hair styling & wash", price: "Price on request" },
      ],
    },
    {
      id: "nails",
      title: "Nails",
      hasPhoto: true,
      image: "/gallery/nails-pearl.webp",
      alt: "Pearl chrome neutral manicure at Head Office salon",
      tagline: "Manicures, pedicures, acrylic extensions, and nail care.",
      items: [
        { name: "Manicure", price: "Price on request" },
        { name: "Pedicure", price: "Price on request" },
        { name: "Acrylic nails", price: "Price on request" },
        { name: "Nail art & gel polish", price: "Price on request" },
      ],
    },
    {
      id: "skin-facials",
      title: "Skin & Facials",
      hasPhoto: false,
      tagline: "Deep cleansing, facials, and skin care.",
      items: [
        { name: "Facials", price: "Price on request" },
        { name: "Acne treatments", price: "Price on request" },
        { name: "Clean up & exfoliation", price: "Price on request" },
        { name: "De-tan treatment", price: "Price on request" },
      ],
    },
    {
      id: "bridal-makeup",
      title: "Bridal & Makeup",
      hasPhoto: false,
      tagline: "Bridal packages, party makeup, and saree draping.",
      items: [
        { name: "Bridal services & dressing", price: "Price on request" },
        { name: "Party make-up", price: "Price on request" },
        { name: "Saree & dupatta draping", price: "Price on request" },
      ],
    },
    {
      id: "waxing-threading",
      title: "Waxing & Threading",
      hasPhoto: false,
      tagline: "Gentle waxing and eyebrow thread contouring.",
      items: [
        { name: "Body waxing", price: "Price on request" },
        { name: "Brazilian waxing", price: "Price on request" },
        { name: "Eyebrow shaping & threading", price: "Price on request" },
        { name: "Upper lip & face threading", price: "Price on request" },
        { name: "Shaving", price: "Price on request" },
      ],
    },
    {
      id: "lashes",
      title: "Lashes",
      hasPhoto: false,
      tagline: "Lash lifts, tints, and extensions.",
      items: [
        { name: "Eyelashes & lash lift", price: "Price on request" },
        { name: "Eyelash extensions", price: "Price on request" },
      ],
    },
    {
      id: "braids-locks",
      title: "Braids & Locks",
      hasPhoto: false,
      tagline: "Sectioned braids, cornrows, and dreadlock maintenance.",
      items: [
        { name: "Braids", price: "Price on request" },
        { name: "Box braids", price: "Price on request" },
        { name: "Dreadlocks maintenance", price: "Price on request" },
      ],
    },
    {
      id: "massage",
      title: "Massage",
      hasPhoto: false,
      tagline: "Head, shoulder, back, and relaxation massage.",
      items: [
        { name: "Therapeutic body massage", price: "Price on request" },
        { name: "Head & shoulder massage", price: "Price on request" },
      ],
    },
  ],

  // Gallery Items (Curated confirmed client captures)
  gallery: [
    {
      id: "gal-1",
      title: "Balayage & Dimensional Layers",
      category: "Colour & Cut",
      aspect: "portrait",
      src: "/gallery/hair-balayage-layers.webp",
      alt: "Dimensional blonde balayage with layered cut at Head Office salon",
      caption: "Hand-painted balayage with long textured layers",
      width: 720,
      height: 960,
    },
    {
      id: "gal-2",
      title: "Burgundy Waves",
      category: "Colour & Styling",
      aspect: "portrait",
      src: "/gallery/hair-burgundy-waves.webp",
      alt: "Rich burgundy hair colour with soft glamorous waves at Head Office salon",
      caption: "Glossy burgundy hair colour and blow dry waves",
      width: 720,
      height: 960,
    },
    {
      id: "gal-3",
      title: "Precision Skin Fade",
      category: "Men's Grooming",
      aspect: "portrait",
      src: "/gallery/men-skin-fade.webp",
      alt: "Clean high skin fade haircut and sharp beard edge at Head Office salon",
      caption: "Skin fade with beard shaping and scissor work",
      width: 720,
      height: 960,
    },
    {
      id: "gal-4",
      title: "Textured Crop Fade",
      category: "Men's Grooming",
      aspect: "portrait",
      src: "/gallery/men-textured-crop.webp",
      alt: "Modern textured crop haircut with low skin fade at Head Office salon",
      caption: "Textured crop with natural matte styling",
      width: 720,
      height: 960,
    },
    {
      id: "gal-5",
      title: "Side Profile Classic Quiff",
      category: "Men's Grooming",
      aspect: "portrait",
      src: "/gallery/men-quiff-side.webp",
      alt: "Classic men's quiff with taper fade profile at Head Office salon",
      caption: "Taper fade and voluminous quiff styling",
      width: 720,
      height: 960,
    },
    {
      id: "gal-6",
      title: "Pearl Chrome Manicure",
      category: "Nails",
      aspect: "square",
      src: "/gallery/nails-pearl.webp",
      alt: "Oval shaped neutral pearl glazed manicure at Head Office salon",
      caption: "Neat cuticles and glossy pearl finish",
      width: 720,
      height: 720,
    },
  ],

  // Navigation Links
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ],

  // Footer & Credits
  footer: {
    copyrightYear: new Date().getFullYear(),
    credit: env.VITE_FOOTER_CREDIT || "Website by Shivam",
  },
}

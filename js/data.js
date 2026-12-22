/* ==========================================================================
   Somali Cloud Store — Product Catalog & Store Data
   ========================================================================== */

window.SCS_STORE = {
  brand: "Somali Cloud Store",
  domain: "https://indhopainting.com",
  email: "dayebhussein@gmail.com",
  freeShippingThresholdEUR: 75,
  currencies: {
    EUR: { symbol: "€", rate: 1.0, label: "EUR €" },
    USD: { symbol: "$", rate: 1.08, label: "USD $" },
    GBP: { symbol: "£", rate: 0.85, label: "GBP £" }
  },
  products: [
    {
      id: "frankincense",
      name: "Royal Sanaag Frankincense (Luubaan)",
      category: "Frankincense & Home",
      categorySlug: "home-fragrance",
      badge: "Bestseller",
      priceEUR: 28.00,
      unit: "150g Amber Jar",
      image: "assets/images/frankincense.webp",
      fallback: "assets/images/frankincense.jpg",
      shortDesc: "Wild-harvested Grade-A Boswellia carterii resin tears from the Cal Madow mountains.",
      description: "Hand-sorted golden-amber frankincense tears sustainably tapped from wild Boswellia carterii trees in the highlands of Sanaag. Delivers a bright citrus-pine top note that settles into warm, grounding balsamic smoke when warmed on charcoal or an electric burner.",
      variants: [
        { label: "150g Apothecary Jar", priceEUR: 28.00 },
        { label: "300g Reserve Refill", priceEUR: 49.00 },
        { label: "500g Household Tin", priceEUR: 76.00 }
      ],
      specs: {
        "Origin": "Cal Madow Highlands, Sanaag, Somalia",
        "Botanical Species": "Boswellia carterii (Beeyo)",
        "Harvest": "2026 Wild-Crafted First-Grade Tears",
        "Use": "Aromatic resin burning, dabqaad censer, home ritual"
      }
    },
    {
      id: "xawaash",
      name: "Signature Somali Xawaash Blend",
      category: "Spices & Pantry",
      categorySlug: "spices-pantry",
      badge: "Small Batch",
      priceEUR: 14.50,
      unit: "120g Glass Jar",
      image: "assets/images/xawaash.webp",
      fallback: "assets/images/xawaash.jpg",
      shortDesc: "Slow-toasted cumin, coriander, green cardamom, cinnamon, cloves, and golden turmeric.",
      description: "The aromatic backbone of Somali kitchens. Our house Xawaash is toasted whole in small batches and stone-milled immediately before sealing, giving Bariis Iskukaris, Suqaar, and slow-simmered stews a layered warmth that supermarket blends cannot replicate.",
      variants: [
        { label: "120g Glass Jar", priceEUR: 14.50 },
        { label: "250g Chef Pouch", priceEUR: 25.00 },
        { label: "500g Family Pack", priceEUR: 44.00 }
      ],
      specs: {
        "Ingredients": "Cumin, coriander, black pepper, cardamom, cinnamon, cloves, turmeric",
        "Roast Profile": "Light dry-toasted, freshly stone-ground",
        "Dietary": "100% Pure Spice · Vegan · Gluten-Free · No Fillers",
        "Shelf Life": "18 months sealed in cool, dry storage"
      }
    },
    {
      id: "coffee",
      name: "Spiced Somali Qaxwo Coffee",
      category: "Spices & Pantry",
      categorySlug: "spices-pantry",
      badge: "New Harvest",
      priceEUR: 19.00,
      unit: "250g Pouch",
      image: "assets/images/coffee.webp",
      fallback: "assets/images/coffee.jpg",
      shortDesc: "Dark-roasted East African Arabica delicately infused with green cardamom and ginger.",
      description: "Inspired by evening hospitality across Mogadishu and Hargeisa. Single-origin Horn of Africa Arabica beans are roasted to a velvety dark cocoa finish and blended with freshly cracked green cardamom and warming dried ginger root.",
      variants: [
        { label: "250g Ground (Traditional)", priceEUR: 19.00 },
        { label: "250g Whole Bean", priceEUR: 19.00 },
        { label: "500g Value Pouch", priceEUR: 34.00 }
      ],
      specs: {
        "Origin": "Horn of Africa Highland Arabica",
        "Roast Level": "Medium-Dark Aromatic Roast",
        "Botanicals": "Green Cardamom, Dried Ginger, Hint of Cinnamon",
        "Brew Method": "Jebena, Stovetop Moka, French Press, or Pour-Over"
      }
    },
    {
      id: "dirac",
      name: "Silk-Chiffon Dirac Ensemble",
      category: "Attire & Textiles",
      categorySlug: "attire-textiles",
      badge: "Ceremonial",
      priceEUR: 118.00,
      unit: "Dirac + Garbasaar",
      image: "assets/images/dirac.webp",
      fallback: "assets/images/dirac.jpg",
      shortDesc: "Hand-dyed sunset terracotta and gold silk-chiffon Dirac paired with an embroidered Garbasaar shawl.",
      description: "Featherlight and luminous in motion, our Ceremonial Dirac is crafted from breathable hand-dyed silk-chiffon in sunlit terracotta and burnished amber tones, finished with subtle metallic floral border embroidery and a matching full-length Garbasaar shawl.",
      variants: [
        { label: "Standard Flow (Fits XS–XL)", priceEUR: 118.00 },
        { label: "Tall Length + Matching Underskirt", priceEUR: 142.00 }
      ],
      specs: {
        "Fabric": "Premium Silk-Chiffon Blend",
        "Included": "Full-length Dirac + Matching Embroidered Garbasaar",
        "Palette": "Sunset Terracotta, Amber & Burnished Gold",
        "Care": "Gentle hand wash cold or dry clean"
      }
    },
    {
      id: "macawis",
      name: "Heritage Woven Cotton Macawis",
      category: "Attire & Textiles",
      categorySlug: "attire-textiles",
      badge: "Artisan Weave",
      priceEUR: 42.00,
      unit: "100% Combed Cotton",
      image: "assets/images/macawis.webp",
      fallback: "assets/images/macawis.jpg",
      shortDesc: "Breathable fine-combed cotton traditional Somali sarong in deep indigo, ochre gold, and ivory.",
      description: "Designed for all-day comfort at home and celebratory gatherings alike. Loom-woven from high-thread-count combed cotton that softens with every wash, featuring crisp geometric heritage borders in indigo navy, ochre gold, and warm sandstone.",
      variants: [
        { label: "Indigo & Ochre (Standard)", priceEUR: 42.00 },
        { label: "Indigo & Ochre (Gift Boxed)", priceEUR: 48.00 }
      ],
      specs: {
        "Material": "100% Long-Staple Combed Cotton",
        "Dimensions": "205 cm × 125 cm (Generous Traditional Cut)",
        "Finish": "Pre-washed, soft breathable drape",
        "Care": "Machine wash gentle at 30°C, line dry"
      }
    },
    {
      id: "basket",
      name: "Handwoven Coiled Somali Basket",
      category: "Artisan Crafts",
      categorySlug: "artisan-crafts",
      badge: "One of a Kind",
      priceEUR: 64.00,
      unit: "Lidded Centerpiece",
      image: "assets/images/basket.webp",
      fallback: "assets/images/basket.jpg",
      shortDesc: "Intricately coiled natural palm-fiber lidded vessel woven by northern Somali women artisans.",
      description: "Each lidded basket takes over 18 hours of patient hand-coiling using sun-dried wild palm fibers and natural earth-toned dyes in terracotta, charcoal, and warm wheat. Functional as a dry-goods vessel or sculptural dining table centerpiece.",
      variants: [
        { label: "Medium (26 cm Diameter)", priceEUR: 64.00 },
        { label: "Large (34 cm Statement)", priceEUR: 88.00 }
      ],
      specs: {
        "Material": "Sustainably harvested palm fiber & natural dyes",
        "Craft": "100% Hand-coiled by women's artisan cooperative",
        "Care": "Wipe gently with a dry cloth; keep away from moisture",
        "Authenticity": "Includes artisan origin card"
      }
    },
    {
      id: "uunsi",
      name: "Artisan Somali Uunsi (Bakhoor) & Brass Tin",
      category: "Frankincense & Home",
      categorySlug: "home-fragrance",
      badge: "House Blend",
      priceEUR: 34.00,
      unit: "100g Brass Tin",
      image: "assets/images/uunsi.webp",
      fallback: "assets/images/uunsi.jpg",
      shortDesc: "Slow-cured fragrant incense pellets infused with Sanaag frankincense, sandalwood, and warm amber.",
      description: "Our signature Somali Uunsi is hand-blended from powdered frankincense, fragrant wood chips, caramelized sugar, and warm amber-sandalwood oils, then cured for four weeks to create lingering, velvety home fragrance.",
      variants: [
        { label: "100g Brushed Brass Tin", priceEUR: 34.00 },
        { label: "100g Tin + Clay Dabqaad Burner", priceEUR: 56.00 }
      ],
      specs: {
        "Notes": "Frankincense, Sandalwood, Warm Amber, Subtle Rose",
        "Curing Time": "28 Days Small-Batch Maturation",
        "Burn Time": "Approx. 25–30 fragrant sessions per tin",
        "Origin": "Traditional Somali Recipe, Hand-Blended"
      }
    },
    {
      id: "xalwo",
      name: "Traditional Festive Somali Xalwo Tin",
      category: "Spices & Pantry",
      categorySlug: "spices-pantry",
      badge: "Gift Favorite",
      priceEUR: 24.00,
      unit: "400g Keepsake Tin",
      image: "assets/images/xalwo.webp",
      fallback: "assets/images/xalwo.jpg",
      shortDesc: "Glossy amber spiced confection infused with freshly ground cardamom, nutmeg, and toasted pistachios.",
      description: "Slow-cooked over gentle heat for hours until glossy and jewel-like, our festive Somali Xalwo balances caramelized sweetness with aromatic green cardamom, nutmeg, toasted sesame, and emerald pistachio slivers. Packed fresh in a brushed-gold gift tin.",
      variants: [
        { label: "400g Keepsake Gold Tin", priceEUR: 24.00 },
        { label: "800g Celebration Box", priceEUR: 42.00 }
      ],
      specs: {
        "Key Ingredients": "Caramelized sugar, clarified butter, cornstarch, cardamom, nutmeg, pistachios",
        "Allergens": "Contains tree nuts (pistachios), sesame, dairy (ghee)",
        "Pair With": "Spiced Somali Qaxwo Coffee or Shaah",
        "Freshness": "Sealed to order, 6-week ambient shelf life"
      }
    }
  ]
};

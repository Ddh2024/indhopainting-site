/* ==========================================================================
   Hibo Online Shop — Trilingual Engine (English · Deutsch · Soomaali)
   ========================================================================== */

(function () {
  "use strict";

  const LANG_KEY = "hibo_lang_v1";

  const UI = {
    en: {
      announcement: 'Complimentary tracked EU &amp; international shipping on orders over <strong>€75</strong> · Use code <strong>HIBO10</strong> for 10% off',
      nav: {
        home: "Home",
        shop: "Shop All",
        about: "Our Story",
        shipping: "Shipping & FAQ",
        contact: "Contact",
        legal: "Privacy & Terms",
        bag: "Bag"
      },
      hero: {
        eyebrow: "Horn of Africa Fashion, Craft & Botanicals",
        title: "Timeless Somali heritage, curated for modern homes & wardrobes.",
        lead: "Embroidered silk-crepe Abayas, Medina silk Hijabs, ceremonial Diracs & Guntiinos, traditional men's Macawis & Khamiis, Sanaag frankincense, xawaash spices, and coiled palm vessels—shipped worldwide.",
        ctaPrimary: "Explore the Collection",
        ctaSecondary: "Read Our Story",
        stat1Title: "100% Direct",
        stat1Sub: "Sourced from Somali artisans",
        stat2Title: "Small Batch",
        stat2Sub: "Freshly crafted & sealed",
        stat3Title: "2–5 Days EU",
        stat3Sub: "Tracked worldwide delivery"
      },
      trust: [
        ["Direct Cooperative Sourcing", "Fair partnerships with Sanaag harvesters & Somali women tailors and weavers."],
        ["Aromatic Freshness Sealed", "Spices, coffee, and resins packed in light-protective vessels."],
        ["Complimentary Shipping €75+", "Tracked dispatch across Germany, Europe, UK & North America."],
        ["Dedicated Personal Support", "Direct email care & bespoke wholesale curation."]
      ],
      sections: {
        sigEyebrow: "Signature Editions",
        sigTitle: "Curated Essentials",
        viewAll: "View All 11 Pieces →",
        craftEyebrow: "Rooted in Craft",
        craftTitle: "From the Cal Madow mountains to your wardrobe & table.",
        craftLead: "Hibo Online Shop bridges generations of Somali modest fashion, ceremonial textiles, fragrance, and hospitality with households across Europe and the global diaspora.",
        craftCta: "Discover Our Provenance",
        deptEyebrow: "Departments",
        deptTitle: "Explore by Collection",
        deptLead: "Modest fashion, traditional Somali attire for women and men, and signature home rituals.",
        reviewsEyebrow: "Community Notes",
        reviewsTitle: "Loved across Europe & the Diaspora",
        newsEyebrow: "Private Dispatch",
        newsTitle: "First access to new Abaya drops & seasonal harvests.",
        newsBtn: "Join List"
      },
      departments: {
        "abayas": ["Modest Wear", "Abayas", "Open-front silk-crepe & linen kaftan abayas"],
        "hijabs": ["Everyday Grace", "Hijabs", "Medina silk, chiffon & soft modal jersey sets"],
        "women-somali-clothes": ["Women's Heritage", "Women's Somali Clothes", "Silk-chiffon Diracs, Garbasaar & Benadir Guntiino"],
        "men-somali-clothes": ["Men's Heritage", "Men's Somali Clothes", "Combed-cotton Macawis, linen Khamiis & Koofiyad"],
        "home-fragrance": ["Home Rituals", "Frankincense & Uunsi", "Sanaag resin tears & slow-cured bakhoor blends"],
        "spices-pantry": ["Culinary Pantry", "Spices, Qaxwo & Xalwo", "Stone-ground xawaash, spiced coffee & festive sweets"]
      },
      shop: {
        title: "The Collection",
        lead: "Modest fashion, Abayas, Hijabs, traditional Women's & Men's Somali attire, Sanaag botanicals, pantry classics, and handwoven crafts—ready for tracked international dispatch.",
        searchPlaceholder: "Search collection…",
        sortFeatured: "Sort: Featured",
        sortPriceAsc: "Price: Low to High",
        sortPriceDesc: "Price: High to Low",
        sortName: "Name: A to Z",
        showing: "Showing {n} of {total} curated pieces",
        addToBag: "Add to Bag",
        tabs: {
          "all": "All Pieces",
          "abayas": "Abayas",
          "hijabs": "Hijabs",
          "women-somali-clothes": "Women's Somali Clothes",
          "men-somali-clothes": "Men's Somali Clothes",
          "home-fragrance": "Frankincense & Home",
          "spices-pantry": "Spices & Pantry",
          "artisan-crafts": "Artisan Crafts"
        }
      },
      cart: {
        title: "Your Bag",
        empty: "Your bag is currently empty.",
        browse: "Browse Collection",
        subtotal: "Subtotal",
        shipping: "Shipping",
        free: "Free",
        total: "Total",
        checkout: "Proceed to Checkout",
        orderTitle: "Complete Your Order",
        placeOrder: "Confirm Order Request",
        apply: "Apply",
        addedToast: "Added {name} to your bag"
      },
      footer: {
        tagline: "Authentic Somali modest fashion, Abayas, Hijabs, Women's & Men's Somali attire, frankincense, spices, and artisan goods delivered worldwide.",
        shopCol: "Shop",
        infoCol: "Information",
        contactCol: "Direct Contact",
        allProducts: "All Products",
        story: "Our Story & Sourcing",
        shippingFaq: "Shipping & FAQ",
        contactWholesale: "Contact & Wholesale",
        privacy: "Privacy Policy",
        terms: "Terms & Returns"
      },
      pages: {
        aboutTitle: "Our Story & Provenance",
        shippingTitle: "Shipping, Delivery & FAQ",
        contactTitle: "Contact & Wholesale",
        legalTitle: "Privacy Policy & Terms"
      }
    },

    de: {
      announcement: 'Kostenloser versicherter EU- &amp; Weltversand ab <strong>75 €</strong> · Code <strong>HIBO10</strong> für 10 % Rabatt',
      nav: {
        home: "Startseite",
        shop: "Kollektion",
        about: "Unsere Geschichte",
        shipping: "Versand & FAQ",
        contact: "Kontakt",
        legal: "Datenschutz & AGB",
        bag: "Warenkorb"
      },
      hero: {
        eyebrow: "Somalische Mode, Handwerk & Naturprodukte",
        title: "Zeitlose somalische Eleganz für moderne Garderoben & Zuhause.",
        lead: "Bestickte Seiden-Crêpe-Abayas, Medina-Seiden-Hijabs, festliche Diracs & Guntiinos, traditionelle Herren-Macawis & Khamiis, Sanaag-Weihrauch, Xawaash-Gewürze und handgeflochtene Körbe – weltweiter Versand.",
        ctaPrimary: "Kollektion entdecken",
        ctaSecondary: "Unsere Geschichte",
        stat1Title: "100 % Direkt",
        stat1Sub: "Von somalischen Kunsthandwerkern",
        stat2Title: "Kleinserien",
        stat2Sub: "Frisch gefertigt & versiegelt",
        stat3Title: "2–5 Tage EU",
        stat3Sub: "Versicherter Versand weltweit"
      },
      trust: [
        ["Direkter Einkauf", "Faire Partnerschaften mit Sanaag-Sammlern & somalischen Schneiderinnen und Weberinnen."],
        ["Aromasicher verpackt", "Gewürze, Kaffee und Harze in lichtgeschützten Gefäßen."],
        ["Gratis Versand ab 75 €", "Verfolgter Versand in Deutschland, Europa, UK & Nordamerika."],
        ["Persönlicher Service", "Direkte Beratung per E-Mail & individuelle Großhandelsbestellungen."]
      ],
      sections: {
        sigEyebrow: "Exklusive Auswahl",
        sigTitle: "Kuratierte Favoriten",
        viewAll: "Alle 11 Artikel ansehen →",
        craftEyebrow: "Verwurzelt im Handwerk",
        craftTitle: "Von den Cal-Madow-Bergen in Ihre Garderobe & Küche.",
        craftLead: "Hibo Online Shop verbindet Generationen somalischer bescheidener Mode, festlicher Textilien, Düfte und Gastfreundschaft mit Haushalten in Deutschland, Europa und weltweit.",
        craftCta: "Mehr über unsere Herkunft",
        deptEyebrow: "Kategorien",
        deptTitle: "Nach Kollektion entdecken",
        deptLead: "Bescheidene Mode, traditionelle somalische Damen- und Herrenbekleidung sowie edle Hausrituale.",
        reviewsEyebrow: "Kundenstimmen",
        reviewsTitle: "Beliebt in Deutschland, Europa & der Diaspora",
        newsEyebrow: "Newsletter",
        newsTitle: "Erster Zugang zu neuen Abayas & saisonalen Ernten.",
        newsBtn: "Anmelden"
      },
      departments: {
        "abayas": ["Bescheidene Mode", "Abayas", "Offene Seiden-Crêpe- & Leinen-Kaftan-Abayas"],
        "hijabs": ["Tägliche Eleganz", "Hijabs", "Medina-Seide, Chiffon & weiche Modal-Jersey-Sets"],
        "women-somali-clothes": ["Damenmode", "Somalische Damenkleidung", "Seiden-Chiffon-Diracs, Garbasaar & Benadir-Guntiino"],
        "men-somali-clothes": ["Herrenmode", "Somalische Herrenkleidung", "Baumwoll-Macawis, Leinen-Khamiis & Koofiyad"],
        "home-fragrance": ["Raumdüfte", "Weihrauch & Uunsi", "Sanaag-Harztränen & gereifte Bakhoor-Mischungen"],
        "spices-pantry": ["Feinkost", "Gewürze, Qaxwo & Xalwo", "Frisch gemahlenes Xawaash, Gewürzkaffee & Xalwo"]
      },
      shop: {
        title: "Die Kollektion",
        lead: "Abayas, Hijabs, traditionelle somalische Damen- & Herrenkleidung, Sanaag-Weihrauch, Gewürze und Handwerkskunst – sofort versandbereit.",
        searchPlaceholder: "Kollektion durchsuchen…",
        sortFeatured: "Sortierung: Empfohlen",
        sortPriceAsc: "Preis: Aufsteigend",
        sortPriceDesc: "Preis: Absteigend",
        sortName: "Name: A bis Z",
        showing: "{n} von {total} kuratierten Artikeln",
        addToBag: "In den Warenkorb",
        tabs: {
          "all": "Alle Artikel",
          "abayas": "Abayas",
          "hijabs": "Hijabs",
          "women-somali-clothes": "Somalische Damenkleidung",
          "men-somali-clothes": "Somalische Herrenkleidung",
          "home-fragrance": "Weihrauch & Zuhause",
          "spices-pantry": "Gewürze & Feinkost",
          "artisan-crafts": "Kunsthandwerk"
        }
      },
      cart: {
        title: "Warenkorb",
        empty: "Ihr Warenkorb ist derzeit leer.",
        browse: "Kollektion entdecken",
        subtotal: "Zwischensumme",
        shipping: "Versand",
        free: "Kostenlos",
        total: "Gesamt",
        checkout: "Zur Kasse",
        orderTitle: "Bestellung abschließen",
        placeOrder: "Bestellanfrage senden",
        apply: "Anwenden",
        addedToast: "{name} wurde hinzugefügt"
      },
      footer: {
        tagline: "Authentische somalische Mode, Abayas, Hijabs, Damen- & Herrenkleidung, Weihrauch, Gewürze und Handwerkskunst weltweit geliefert.",
        shopCol: "Shop",
        infoCol: "Informationen",
        contactCol: "Direktkontakt",
        allProducts: "Alle Produkte",
        story: "Unsere Geschichte",
        shippingFaq: "Versand & FAQ",
        contactWholesale: "Kontakt & Großhandel",
        privacy: "Datenschutz",
        terms: "AGB & Rückgabe"
      },
      pages: {
        aboutTitle: "Unsere Geschichte & Herkunft",
        shippingTitle: "Versand, Lieferung & FAQ",
        contactTitle: "Kontakt & Großhandel",
        legalTitle: "Datenschutz & AGB"
      }
    },

    so: {
      announcement: 'Rar bilaash ah EU &amp; caalamka dalabyada ka badan <strong>€75</strong> · Isticmaal koodhka <strong>HIBO10</strong> 10% qiimo dhimis',
      nav: {
        home: "Bogga Hore",
        shop: "Dukaanka",
        about: "Sheekadeenna",
        shipping: "Rarista & Su'aalo",
        contact: "Nala Soo Xiriir",
        legal: "Asturnaanta & Shuruudaha",
        bag: "Shandadda"
      },
      hero: {
        eyebrow: "Dharka Soomaalida, Fanka & Udgoonka",
        title: "Hidaha Soomaaliyeed ee casriga ah, guryaha iyo labiskaaga.",
        lead: "Cabaayado xariir ah, Xijaabyo tayo sare leh, Dirac iyo Guntiino, Macawis iyo Khamiis ragga, Luubaan Sanaag, Xawaash, Qaxwo iyo dambiilo gacan-ku-samays ah—oo adduunka oo dhan loo raro.",
        ctaPrimary: "Daawo Alaabta",
        ctaSecondary: "Akhri Sheekadeenna",
        stat1Title: "100% Toos ah",
        stat1Sub: "Farsamayaqaannada Soomaaliyeed",
        stat2Title: "Tayo Sare",
        stat2Sub: "Cusub oo si taxaddar leh loo xiray",
        stat3Title: "2–5 Maalmood EU",
        stat3Sub: "Raris la socon karo adduunka"
      },
      trust: [
        ["Iib Toos ah", "Iskaashi caddaalad ah oo lala yeesho beeraleyda Sanaag iyo harqaanleyaasha Soomaaliyeed."],
        ["Udgoon Cusub", "Xawaashka, qaxwada iyo luubaanta waxaa lagu xiraa weel ilaaliya tayada."],
        ["Raris Bilaash ah €75+", "Diris degdeg ah Jarmalka, Yurub, UK iyo Waqooyiga Ameerika."],
        ["Taageero Gaar ah", "Adeeg toos ah iyo dalabyo jumlo ah oo gaar kuu ah."]
      ],
      sections: {
        sigEyebrow: "Xulasho Gaar ah",
        sigTitle: "Alaabta Ugu Caansan",
        viewAll: "Daawo Dhammaan 11-ka Alaab →",
        craftEyebrow: "Asal & Farsamo",
        craftTitle: "Laga bilaabo buuraha Cal Madow ilaa gurigaaga & labiskaaga.",
        craftLead: "Hibo Online Shop waxay isku xirtaa hidaha dharka asturan ee Soomaalida, udgoonka guryaha iyo martisoorka qoysaska ku nool Yurub iyo qurbaha.",
        craftCta: "Baro Asalkeenna",
        deptEyebrow: "Qaybaha",
        deptTitle: "Ka Raadi Qaybaha",
        deptLead: "Cabaayado, Xijaabyo, dharka hidaha haweenka & ragga Soomaaliyeed, iyo udgoonka guryaha.",
        reviewsEyebrow: "Aragtida Macaamiisha",
        reviewsTitle: "Laga jecel yahay Yurub & Qurbaha",
        newsEyebrow: "Wargeyska Gaarka ah",
        newsTitle: "Hel ogeysiiska ugu horreeya ee Cabaayadaha cusub & alaabta xilliyeed.",
        newsBtn: "Ku Biir"
      },
      departments: {
        "abayas": ["Dhar Asturan", "Cabaayado (Abayas)", "Cabaayado xariir ah iyo linen qurux badan"],
        "hijabs": ["Qurux Maalinle ah", "Xijaabyo (Hijabs)", "Xijaabyo xariir Medina, chiffon & jersey jilicsan"],
        "women-somali-clothes": ["Dharka Haweenka", "Dharka Haweenka Soomaaliyeed", "Dirac xariir ah, Garbasaar & Guntiino Banaadiri"],
        "men-somali-clothes": ["Dharka Ragga", "Dharka Ragga Soomaaliyeed", "Macawis suuf ah, Khamiis linen & Koofiyad"],
        "home-fragrance": ["Udgoonka Guriga", "Luubaan & Uunsi", "Luubaan Sanaag iyo Uunsi si gaar ah loo diyaariyay"],
        "spices-pantry": ["Cuntada & Udgoonka", "Xawaash, Qaxwo & Xalwo", "Xawaash cusub, qaxwo hayl leh iyo xalwo macaan"]
      },
      shop: {
        title: "Dhammaan Alaabta",
        lead: "Cabaayado, Xijaabyo, Dharka Haweenka & Ragga Soomaaliyeed, Luubaan, Xawaash iyo farsamada gacanta—oo diyaar u ah diris caalami ah.",
        searchPlaceholder: "Raadi alaab…",
        sortFeatured: "Kala saar: Xulasho",
        sortPriceAsc: "Qiimaha: Yar ilaa Weyn",
        sortPriceDesc: "Qiimaha: Weyn ilaa Yar",
        sortName: "Magaca: A ilaa Z",
        showing: "Waxaa muuqda {n} ka mid ah {total} alaab",
        addToBag: "Ku Dar Shandadda",
        tabs: {
          "all": "Dhammaan",
          "abayas": "Cabaayado",
          "hijabs": "Xijaabyo",
          "women-somali-clothes": "Dharka Haweenka",
          "men-somali-clothes": "Dharka Ragga",
          "home-fragrance": "Luubaan & Uunsi",
          "spices-pantry": "Xawaash & Qaxwo",
          "artisan-crafts": "Farsamada Gacanta"
        }
      },
      cart: {
        title: "Shandaddaada",
        empty: "Shandaddaadu hadda way madhan tahay.",
        browse: "Daawo Alaabta",
        subtotal: "Wadarta Hoose",
        shipping: "Rarista",
        free: "Bilaash",
        total: "Wadarta Guud",
        checkout: "U Gudub Bixinta",
        orderTitle: "Dhammaystir Dalabkaaga",
        placeOrder: "Xaqiiji Dalabka",
        apply: "Codso",
        addedToast: "{name} waxaa lagu daray shandadda"
      },
      footer: {
        tagline: "Dharka asturan ee Soomaalida, Cabaayado, Xijaabyo, Dirac, Guntiino, Macawis, Khamiis, Luubaan iyo Xawaash oo adduunka oo dhan loo raro.",
        shopCol: "Dukaanka",
        infoCol: "Macluumaad",
        contactCol: "Xiriir Toos ah",
        allProducts: "Dhammaan Alaabta",
        story: "Sheekadeenna",
        shippingFaq: "Rarista & Su'aalo",
        contactWholesale: "Xiriir & Jumlo",
        privacy: "Asturnaanta",
        terms: "Shuruudaha & Celinta"
      },
      pages: {
        aboutTitle: "Sheekadeenna & Asalka",
        shippingTitle: "Rarista, Gaarsiinta & Su'aalo",
        contactTitle: "Nala Soo Xiriir & Jumlo",
        legalTitle: "Asturnaanta & Shuruudaha"
      }
    }
  };

  const PRODUCTS_I18N = {
    de: {
      abaya: { name: "Bestickte Seiden-Crêpe Open Abaya", category: "Abayas", badge: "Neuheit", shortDesc: "Fließende espresso-schwarze Seiden-Crêpe-Abaya mit feiner Goldstickerei an Ärmeln und Revers." },
      "abaya-sand": { name: "Wüstensand Leinen-Kaftan Abaya", category: "Abayas", badge: "Leinen-Edition", shortDesc: "Atmungsaktive sandfarbene Leinen-Kaftan-Abaya mit elfenbeinfarbener Paspelierung und Bindegürtel." },
      hijab: { name: "Medina-Seide & Chiffon Hijab Trio", category: "Hijabs", badge: "3er-Set", shortDesc: "Drei blickdichte, seidenweiche Hijabs in warmem Sand, Salbei und Kakao." },
      "hijab-jersey": { name: "Premium Modal-Jersey Hijab Set", category: "Hijabs", badge: "Alltags-Favorit", shortDesc: "Drei geschmeidige, rutschfeste Modal-Jersey-Hijabs in Champagner, Altrosa und Espresso." },
      dirac: { name: "Seiden-Chiffon Dirac Ensemble", category: "Somalische Damenkleidung", badge: "Festlich", shortDesc: "Handgefärbter Terrakotta- & Gold-Dirac aus Seiden-Chiffon mit besticktem Garbasaar-Schal." },
      guntiino: { name: "Handgewebtes Benadir Guntiino", category: "Somalische Damenkleidung", badge: "Traditionsgewebe", shortDesc: "Authentisches Benadir-Guntiino aus Baumwoll-Seide in Terrakotta, Gold und Elfenbein." },
      macawis: { name: "Traditionelles Baumwoll-Macawis", category: "Somalische Herrenkleidung", badge: "Handgewebt", shortDesc: "Atmungsaktiver somalischer Herren-Sarong aus gekämmter Baumwolle in Indigo, Ocker und Elfenbein." },
      khamiis: { name: "Somalisches Leinen-Khamiis & Koofiyad Set", category: "Somalische Herrenkleidung", badge: "Herren-Set", shortDesc: "Maßgeschneiderte elfenbeinweiße Leinen-Khamiis-Tunika mit goldener Kragenstickerei und bestickter Koofiyad." },
      frankincense: { name: "Königlicher Sanaag Weihrauch (Luubaan)", category: "Weihrauch & Zuhause", badge: "Bestseller", shortDesc: "Wild geerntete Boswellia-carterii-Harztränen der Güteklasse A aus dem Cal-Madow-Gebirge." },
      uunsi: { name: "Handgemachtes Somalisches Uunsi (Bakhoor)", category: "Weihrauch & Zuhause", badge: "Hausmischung", shortDesc: "Langsam gereifte Räucherperlen aus Sanaag-Weihrauch, Sandelholz und warmem Bernstein." },
      xawaash: { name: "Hausgemachte Somalische Xawaash-Mischung", category: "Gewürze & Feinkost", badge: "Kleinserie", shortDesc: "Schonend gerösteter Kreuzkümmel, Koriander, grüner Kardamom, Zimt, Nelken und Kurkuma." },
      coffee: { name: "Somalischer Qaxwo Gewürzkaffee", category: "Gewürze & Feinkost", badge: "Neue Ernte", shortDesc: "Dunkel gerösteter ostafrikanischer Arabica, verfeinert mit grünem Kardamom und Ingwer." },
      xalwo: { name: "Traditionelles Festliches Xalwo", category: "Gewürze & Feinkost", badge: "Geschenk-Tipp", shortDesc: "Bernsteinfarbenes Gewürzkonfekt mit frisch gemahlenem Kardamom, Muskat und Pistazien." },
      basket: { name: "Handgeflochtener Somalischer Korb", category: "Kunsthandwerk", badge: "Unikat", shortDesc: "Kunstvoll geflochtenes Deckelgefäß aus Natur-Palmfasern von somalischen Kunsthandwerkerinnen." },
      dabqaad: { name: "Handgeschnitzter Ton-Dabqaad Räucherbrenner", category: "Kunsthandwerk", badge: "Handgeschnitzt", shortDesc: "Traditioneller somalischer Terrakotta-Dabqaad mit geometrischen Schnitzereien für Luubaan & Uunsi." }
    },
    so: {
      abaya: { name: "Cabaayad Xariir ah oo Furan (Dahab-xardhan)", category: "Cabaayado", badge: "Cusub", shortDesc: "Cabaayad madow oo xariir-crepe ah oo leh xardho dahabi ah oo qurux badan iyo suun." },
      "abaya-sand": { name: "Cabaayad Kaftan Linen (Midabka Ciidda)", category: "Cabaayado", badge: "Linen Cusub", shortDesc: "Cabaayad linen ah oo qabow midabka ciidda leh, xardho cad iyo suun isku midab ah." },
      hijab: { name: "Xijaab Xariir Medina & Chiffon (3 Xabbo)", category: "Xijaabyo", badge: "3 Xabbo", shortDesc: "Saddex xijaab oo jilicsan oo aan la dhex arkin midabyada ciidda, cagaarka khafiifka iyo buniga." },
      "hijab-jersey": { name: "Xijaab Modal Jersey Maalinle (3 Xabbo)", category: "Xijaabyo", badge: "Maalinle", shortDesc: "Saddex xijaab oo jersey jilicsan ah oo aan sibiqsan midabyada kareem, guduud khafiif iyo madow." },
      dirac: { name: "Dirac Xariir-Chiffon & Garbasaar", category: "Dharka Haweenka", badge: "Xaflad", shortDesc: "Dirac xariir-chiffon ah oo gacan lagu midabeeyay iyo garbasaar xardhan oo isku eg." },
      guntiino: { name: "Guntiino Banaadiri Gacan-ku-samays ah", category: "Dharka Haweenka", badge: "Hiddo & Dhaqan", shortDesc: "Guntiino dhaqameed Banaadiri ah oo suuf iyo xariir isku jira ah midabyada guduud iyo dahab." },
      macawis: { name: "Macawis Suuf Sare oo Hiddo ah", category: "Dharka Ragga", badge: "Tayo Sare", shortDesc: "Macawis suuf saafi ah oo qabow, midabyada buluug madow, dahab iyo cad." },
      khamiis: { name: "Khamiis Linen & Koofiyad Xardhan", category: "Dharka Ragga", badge: "Set Ragga", shortDesc: "Khamiis cad oo linen tayo sare leh oo qoorta dahab ka xardhan iyo koofiyad Soomaaliyeed." },
      frankincense: { name: "Luubaan Sanaag Darajada 1aad", category: "Luubaan & Uunsi", badge: "Ugu Iib Badan", shortDesc: "Luubaan dabiici ah oo laga soo guray buuraha Cal Madow ee Sanaag." },
      uunsi: { name: "Uunsi Soomaaliyeed & Daasad Naxaas ah", category: "Luubaan & Uunsi", badge: "Isku-dar Gaar ah", shortDesc: "Uunsi udgoon oo laga sameeyay luubaan Sanaag, sandalwood iyo canbar." },
      xawaash: { name: "Xawaash Soomaaliyeed oo Cusub", category: "Xawaash & Qaxwo", badge: "Cusub", shortDesc: "Xawaash la dubay oo si cusub loo shiiday: kamoon, kabsar-caleen, hayl, qorfe, dhagayare iyo huruud." },
      coffee: { name: "Qaxwo Soomaaliyeed oo Hayl leh", category: "Xawaash & Qaxwo", badge: "Goosasho Cusub", shortDesc: "Qaxwo madow oo Geeska Afrika ah oo lagu daray hayl cagaaran iyo sinjibiil." },
      xalwo: { name: "Xalwo Soomaaliyeed oo Xaflad ah", category: "Xawaash & Qaxwo", badge: "Hadiyad", shortDesc: "Xalwo macaan oo hayl, joos iyo lawska pistachio lagu qurxiyay." },
      basket: { name: "Dambiil Soomaaliyeed oo Gacan lagu Faliyay", category: "Farsamada Gacanta", badge: "Gacan-ku-samays", shortDesc: "Dambiil dabool leh oo ka samaysan caleenta timirta oo haweenka Soomaaliyeed faliyeen." },
      dabqaad: { name: "Dabqaad Dhoobo ah oo Gacan lagu Xardhay", category: "Farsamada Gacanta", badge: "Hiddo", shortDesc: "Dabqaad dhoobo guduudan ah oo xardho dhaqameed leh oo loogu talagalay Luubaanta iyo Uunsiga." }
    }
  };

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && UI[saved]) return saved;
    } catch (_) {}
    return "en";
  }

  function setLang(lang) {
    if (!UI[lang]) lang = "en";
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}
    document.documentElement.lang = lang;
    applyTranslations(lang);
    document.querySelectorAll("[data-lang-select]").forEach((sel) => (sel.value = lang));
    window.dispatchEvent(new CustomEvent("hibo:langchange", { detail: { lang } }));
  }

  function localizeProduct(p, lang) {
    const l = lang || getLang();
    if (l === "en" || !PRODUCTS_I18N[l] || !PRODUCTS_I18N[l][p.id]) return p;
    return Object.assign({}, p, PRODUCTS_I18N[l][p.id]);
  }

  function t(path, vars) {
    const lang = getLang();
    const parts = path.split(".");
    let cur = UI[lang] || UI.en;
    for (const k of parts) {
      cur = cur && cur[k];
    }
    if (cur == null) {
      cur = UI.en;
      for (const k of parts) cur = cur && cur[k];
    }
    if (typeof cur === "string" && vars) {
      return cur.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
    }
    return cur;
  }

  function mountLangSwitcher() {
    const actions = document.querySelector(".header-actions");
    if (!actions || actions.querySelector("[data-lang-select]")) return;
    const sel = document.createElement("select");
    sel.className = "currency-select lang-select";
    sel.setAttribute("data-lang-select", "");
    sel.setAttribute("aria-label", "Select language");
    sel.innerHTML = `
      <option value="en">EN</option>
      <option value="de">DE</option>
      <option value="so">SO</option>
    `;
    sel.value = getLang();
    sel.addEventListener("change", (e) => setLang(e.target.value));
    actions.insertBefore(sel, actions.firstChild);
  }

  function applyTranslations(lang) {
    const d = UI[lang] || UI.en;

    // Announcement bar
    const ann = document.querySelector(".announcement-bar");
    if (ann) ann.innerHTML = d.announcement;

    // Primary & Mobile Nav
    const navMap = {
      "index.html": d.nav.home,
      "shop.html": d.nav.shop,
      "about.html": d.nav.about,
      "shipping.html": d.nav.shipping,
      "contact.html": d.nav.contact,
      "legal.html": d.nav.legal
    };
    document.querySelectorAll(".primary-nav a, .mobile-nav a").forEach((a) => {
      const href = (a.getAttribute("href") || "").split("#")[0].split("?")[0];
      if (navMap[href]) a.textContent = navMap[href];
    });

    // Categories Menu Bar & Hero Lookbook Cards
    document.querySelectorAll(".cat-nav-link[data-cat-nav]").forEach((a) => {
      const slug = a.getAttribute("data-cat-nav");
      if (d.shop.tabs[slug]) {
        const sp = a.querySelector("span");
        if (sp) sp.textContent = d.shop.tabs[slug];
        else a.textContent = d.shop.tabs[slug];
      }
    });
    document.querySelectorAll(".hero-look-card[data-cat-nav]").forEach((a) => {
      const slug = a.getAttribute("data-cat-nav");
      const lbl = a.querySelector(".hero-look-label > span:first-child");
      if (lbl && d.shop.tabs[slug]) lbl.textContent = d.shop.tabs[slug];
    });

    // Header bag label
    const bagSpan = document.querySelector("#header-cart-btn > span:first-child");
    if (bagSpan) bagSpan.textContent = d.nav.bag;

    // Homepage Hero
    const hero = document.querySelector(".hero");
    if (hero) {
      const eb = hero.querySelector(".eyebrow");
      const h1 = hero.querySelector("h1");
      const lead = hero.querySelector(".lead");
      const cta1 = document.getElementById("hero-shop-cta");
      const cta2 = document.getElementById("hero-story-cta");
      if (eb) eb.textContent = d.hero.eyebrow;
      if (h1) h1.textContent = d.hero.title;
      if (lead) lead.textContent = d.hero.lead;
      if (cta1) cta1.textContent = d.hero.ctaPrimary;
      if (cta2) cta2.textContent = d.hero.ctaSecondary;
      const stats = hero.querySelectorAll(".hero-meta > div");
      if (stats.length === 3) {
        stats[0].innerHTML = `<strong>${d.hero.stat1Title}</strong>${d.hero.stat1Sub}`;
        stats[1].innerHTML = `<strong>${d.hero.stat2Title}</strong>${d.hero.stat2Sub}`;
        stats[2].innerHTML = `<strong>${d.hero.stat3Title}</strong>${d.hero.stat3Sub}`;
      }
    }

    // Trust strip
    document.querySelectorAll(".trust-item").forEach((item, idx) => {
      if (d.trust[idx]) {
        const tt = item.querySelector(".trust-title");
        const td = item.querySelector(".trust-desc");
        if (tt) tt.textContent = d.trust[idx][0];
        if (td) td.textContent = d.trust[idx][1];
      }
    });

    // Featured collection header
    const feat = document.getElementById("featured-collection");
    if (feat) {
      const eb = feat.querySelector(".section-header .eyebrow");
      const h2 = feat.querySelector(".section-header h2");
      const btn = feat.querySelector(".section-header a.btn");
      if (eb) eb.textContent = d.sections.sigEyebrow;
      if (h2) h2.textContent = d.sections.sigTitle;
      if (btn) btn.textContent = d.sections.viewAll;

      // Localize static product cards on homepage
      feat.querySelectorAll(".product-card").forEach((card) => {
        const btnAdd = card.querySelector("[data-add-to-cart]");
        if (!btnAdd) return;
        const id = btnAdd.getAttribute("data-add-to-cart");
        const base = window.SCS_STORE && window.SCS_STORE.products.find((x) => x.id === id);
        if (!base) return;
        const p = localizeProduct(base, lang);
        const tag = card.querySelector(".product-tag");
        const cat = card.querySelector(".product-cat");
        const titleA = card.querySelector(".product-title a");
        const shortEl = card.querySelector(".product-short");
        if (tag) tag.textContent = p.badge;
        if (cat) cat.textContent = p.category;
        if (titleA) titleA.textContent = p.name;
        if (shortEl) shortEl.textContent = p.shortDesc;
        btnAdd.textContent = d.shop.addToBag;
      });
    }

    // Editorial split
    const split = document.querySelector(".editorial-split");
    if (split) {
      const eb = split.querySelector(".eyebrow");
      const h2 = split.querySelector("h2");
      const lead = split.querySelector(".lead");
      const cta = split.querySelector("a.btn");
      if (eb) eb.textContent = d.sections.craftEyebrow;
      if (h2) h2.textContent = d.sections.craftTitle;
      if (lead) lead.textContent = d.sections.craftLead;
      if (cta) cta.textContent = d.sections.craftCta;
    }

    // Departments
    const catGrid = document.querySelector(".category-grid");
    if (catGrid) {
      const sec = catGrid.closest("section");
      if (sec) {
        const eb = sec.querySelector(".eyebrow");
        const h2 = sec.querySelector("h2");
        const lead = sec.querySelector(".lead");
        if (eb) eb.textContent = d.sections.deptEyebrow;
        if (h2) h2.textContent = d.sections.deptTitle;
        if (lead) lead.textContent = d.sections.deptLead;
      }
      catGrid.querySelectorAll(".category-card").forEach((card) => {
        const href = card.getAttribute("href") || "";
        const m = href.match(/category=([a-z-]+)/);
        if (m && d.departments[m[1]]) {
          const [sub, title, desc] = d.departments[m[1]];
          const sp = card.querySelector(".category-card-content span");
          const h3 = card.querySelector(".category-card-content h3");
          const p = card.querySelector(".category-card-content p");
          if (sp) sp.textContent = sub;
          if (h3) h3.textContent = title;
          if (p) p.textContent = desc;
        }
      });
    }

    // Shop page toolbar & headings
    const shopGrid = document.getElementById("shop-product-grid");
    if (shopGrid) {
      const h1 = document.querySelector(".page-hero h1");
      const lead = document.querySelector(".page-hero .lead");
      if (h1) h1.textContent = d.shop.title;
      if (lead) lead.textContent = d.shop.lead;
      const search = document.getElementById("shop-search");
      if (search) search.placeholder = d.shop.searchPlaceholder;
      const sort = document.getElementById("shop-sort");
      if (sort && sort.options.length >= 4) {
        sort.options[0].textContent = d.shop.sortFeatured;
        sort.options[1].textContent = d.shop.sortPriceAsc;
        sort.options[2].textContent = d.shop.sortPriceDesc;
        sort.options[3].textContent = d.shop.sortName;
      }
      document.querySelectorAll("[data-category-filter]").forEach((btn) => {
        const slug = btn.getAttribute("data-category-filter");
        if (d.shop.tabs[slug]) btn.textContent = d.shop.tabs[slug];
      });
    }

    // Secondary page titles
    const path = (window.location.pathname || "").toLowerCase();
    const pageH1 = document.querySelector(".page-hero h1");
    if (pageH1 && !shopGrid) {
      if (path.includes("about")) pageH1.textContent = d.pages.aboutTitle;
      else if (path.includes("shipping")) pageH1.textContent = d.pages.shippingTitle;
      else if (path.includes("contact")) pageH1.textContent = d.pages.contactTitle;
      else if (path.includes("legal")) pageH1.textContent = d.pages.legalTitle;
    }

    // Footer
    const footerCols = document.querySelectorAll(".footer-col");
    if (footerCols.length >= 4) {
      const tag = footerCols[0].querySelector("p");
      if (tag) tag.textContent = d.footer.tagline;
      const h1 = footerCols[1].querySelector("h4");
      const h2 = footerCols[2].querySelector("h4");
      const h3 = footerCols[3].querySelector("h4");
      if (h1) h1.textContent = d.footer.shopCol;
      if (h2) h2.textContent = d.footer.infoCol;
      if (h3) h3.textContent = d.footer.contactCol;
      footerCols[1].querySelectorAll("a").forEach((a) => {
        const href = a.getAttribute("href") || "";
        if (href === "shop.html") a.textContent = d.footer.allProducts;
        else if (href.includes("category=abayas")) a.textContent = d.shop.tabs["abayas"];
        else if (href.includes("category=hijabs")) a.textContent = d.shop.tabs["hijabs"];
        else if (href.includes("category=women-somali-clothes")) a.textContent = d.shop.tabs["women-somali-clothes"];
        else if (href.includes("category=men-somali-clothes")) a.textContent = d.shop.tabs["men-somali-clothes"];
        else if (href.includes("category=home-fragrance")) a.textContent = d.shop.tabs["home-fragrance"];
        else if (href.includes("category=spices-pantry")) a.textContent = d.shop.tabs["spices-pantry"];
      });
      footerCols[2].querySelectorAll("a").forEach((a) => {
        const href = a.getAttribute("href") || "";
        if (href.includes("about")) a.textContent = d.footer.story;
        else if (href.includes("shipping")) a.textContent = d.footer.shippingFaq;
        else if (href.includes("contact")) a.textContent = d.footer.contactWholesale;
        else if (href.includes("#privacy")) a.textContent = d.footer.privacy;
        else if (href.includes("#terms")) a.textContent = d.footer.terms;
      });
    }

    // Cart Drawer & Checkout Modal labels (if mounted)
    const drawerTitle = document.querySelector("#cart-drawer .drawer-header h3");
    if (drawerTitle) drawerTitle.textContent = d.cart.title;
    const checkoutBtn = document.getElementById("proceed-checkout-btn");
    if (checkoutBtn) checkoutBtn.textContent = d.cart.checkout;
    const modalTitle = document.querySelector("#checkout-modal .modal-header h3");
    if (modalTitle) modalTitle.textContent = d.cart.orderTitle;
    const applyBtn = document.getElementById("apply-promo-btn");
    if (applyBtn) applyBtn.textContent = d.cart.apply;
  }

  window.HIBO_I18N = {
    getLang,
    setLang,
    t,
    localizeProduct,
    applyTranslations,
    UI
  };

  document.addEventListener("DOMContentLoaded", () => {
    const lang = getLang();
    document.documentElement.lang = lang;
    mountLangSwitcher();
    applyTranslations(lang);
  });
})();

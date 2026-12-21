// Official Belezia Salon menu data synced from POS catalog.
// Contains 173 services (9 categories), 8 packages & combos, 40 retail products, and 1 membership plan.

export const SERVICE_CATEGORIES = [
  {
    "id": "mens-grooming",
    "name": "Men's Grooming & Basic Services",
    "tagline": "Shampoos, trims, grooming, facials & basics",
    "icon": "User"
  },
  {
    "id": "mens-detan",
    "name": "Men's De-Tan",
    "tagline": "Targeted tan removal by Beardo, Ozon, Sara, O3+ & Kanpeki",
    "icon": "Sun"
  },
  {
    "id": "hair-colour",
    "name": "Hair Colour (L'Oréal)",
    "tagline": "Majirel, Inoa, Global Colour, Balayage & Highlights",
    "icon": "Palette"
  },
  {
    "id": "hair-spa",
    "name": "Hair Spa (L'Oréal)",
    "tagline": "Nourishment, Repair, Scalp Advance & Molecule Spa",
    "icon": "Droplets"
  },
  {
    "id": "hair-treatments",
    "name": "Hair Treatments, Smoothing & Styling (Unisex)",
    "tagline": "Haircuts, styling, Keratin, Botox, Smoothening & Extensions",
    "icon": "Scissors"
  },
  {
    "id": "bleach",
    "name": "Bleach",
    "tagline": "Fruit, Ozon, Oxy, Face & Neck Bleach",
    "icon": "Sparkles"
  },
  {
    "id": "facial-cleanup",
    "name": "Facial, Cleanup & Mask",
    "tagline": "Cleanups, masks, O3+, Kanpeki, Ozone, Lotus & Hydra Facials",
    "icon": "Flower2"
  },
  {
    "id": "waxing-nails",
    "name": "Waxing, Threading, Nails & Beauty",
    "tagline": "Threading, Normal/White Chocolate/Rica Waxing & Nail Art",
    "icon": "Gem"
  },
  {
    "id": "makeup-body",
    "name": "Makeup & Body Care",
    "tagline": "De-Tan body zones, Light/Party/HD Makeup & Body Massage",
    "icon": "Crown"
  }
];

export const SERVICES = [
  {
    "id": "svc-mens-grooming-hair-wash-shampoo-only",
    "category": "mens-grooming",
    "name": "Hair Wash — Shampoo Only",
    "duration": "45 mins",
    "price": "₹50",
    "priceValue": 50
  },
  {
    "id": "svc-mens-grooming-hair-wash-shampoo-conditioner",
    "category": "mens-grooming",
    "name": "Hair Wash — Shampoo + Conditioner",
    "duration": "45 mins",
    "price": "₹100",
    "priceValue": 100
  },
  {
    "id": "svc-mens-grooming-beard-wash",
    "category": "mens-grooming",
    "name": "Beard Wash",
    "duration": "45 mins",
    "price": "₹100",
    "priceValue": 100
  },
  {
    "id": "svc-mens-grooming-shave",
    "category": "mens-grooming",
    "name": "Shave",
    "duration": "45 mins",
    "price": "₹100",
    "priceValue": 100
  },
  {
    "id": "svc-mens-grooming-blow-dryer",
    "category": "mens-grooming",
    "name": "Blow Dryer",
    "duration": "45 mins",
    "price": "₹200",
    "priceValue": 200
  },
  {
    "id": "svc-mens-grooming-nail-removal",
    "category": "mens-grooming",
    "name": "Nail Removal",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-mens-grooming-beard-colour",
    "category": "mens-grooming",
    "name": "Beard Colour",
    "duration": "45 mins",
    "price": "₹400",
    "priceValue": 400
  },
  {
    "id": "svc-mens-grooming-hair-wash-blow-dryer",
    "category": "mens-grooming",
    "name": "Hair Wash + Blow Dryer",
    "duration": "45 mins",
    "price": "₹400",
    "priceValue": 400
  },
  {
    "id": "svc-mens-grooming-de-tan",
    "category": "mens-grooming",
    "name": "De-Tan",
    "duration": "30 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-mens-grooming-pressing",
    "category": "mens-grooming",
    "name": "Pressing",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-mens-grooming-back-hair-trimming",
    "category": "mens-grooming",
    "name": "Back Hair Trimming",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-mens-grooming-chest-hair-trimming",
    "category": "mens-grooming",
    "name": "Chest Hair Trimming",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-mens-grooming-hand-hair-trimming",
    "category": "mens-grooming",
    "name": "Hand Hair Trimming",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-mens-grooming-hair-colour",
    "category": "mens-grooming",
    "name": "Hair Colour",
    "duration": "45 mins",
    "price": "₹800",
    "priceValue": 800
  },
  {
    "id": "svc-mens-grooming-body-trimming",
    "category": "mens-grooming",
    "name": "Body Trimming",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-mens-grooming-fruit-facial",
    "category": "mens-grooming",
    "name": "Fruit Facial",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-mens-grooming-beardo-facial",
    "category": "mens-grooming",
    "name": "Beardo Facial",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-mens-grooming-hydra-machine-treatment",
    "category": "mens-grooming",
    "name": "Hydra Machine Treatment",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-mens-grooming-hair-spa",
    "category": "mens-grooming",
    "name": "Hair Spa",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-mens-grooming-hair-toning",
    "category": "mens-grooming",
    "name": "Hair Toning",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-mens-grooming-lotus-facial-2000",
    "category": "mens-grooming",
    "name": "Lotus Facial (2000)",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-mens-grooming-kanpeki-phytoferments-facial",
    "category": "mens-grooming",
    "name": "Kanpeki Phytoferments Facial",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-mens-grooming-keratin",
    "category": "mens-grooming",
    "name": "Keratin",
    "duration": "45 mins",
    "price": "₹3,000",
    "priceValue": 3000
  },
  {
    "id": "svc-mens-grooming-full-body-wax-rica",
    "category": "mens-grooming",
    "name": "Full Body Wax — Rica",
    "duration": "45 mins",
    "price": "₹3,500",
    "priceValue": 3500
  },
  {
    "id": "svc-mens-detan-detan-beardo",
    "category": "mens-detan",
    "name": "Detan — Beardo",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-mens-detan-detan-ozon",
    "category": "mens-detan",
    "name": "Detan — Ozon",
    "duration": "45 mins",
    "price": "₹400",
    "priceValue": 400
  },
  {
    "id": "svc-mens-detan-detan-sara",
    "category": "mens-detan",
    "name": "Detan — Sara",
    "duration": "45 mins",
    "price": "₹400",
    "priceValue": 400
  },
  {
    "id": "svc-mens-detan-detan-o3",
    "category": "mens-detan",
    "name": "Detan — O3+",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-mens-detan-detan-kanpeki",
    "category": "mens-detan",
    "name": "Detan — Kanpeki",
    "duration": "45 mins",
    "price": "₹700",
    "priceValue": 700
  },
  {
    "id": "svc-hair-colour-hair-colour-l-or-al-majirel",
    "category": "hair-colour",
    "name": "Hair Colour — L'Oréal Majirel",
    "duration": "45 mins",
    "price": "₹600",
    "priceValue": 600
  },
  {
    "id": "svc-hair-colour-hair-colour-l-or-al-inoa",
    "category": "hair-colour",
    "name": "Hair Colour — L'Oréal Inoa",
    "duration": "45 mins",
    "price": "₹800",
    "priceValue": 800
  },
  {
    "id": "svc-hair-colour-colour-touch-up",
    "category": "hair-colour",
    "name": "Colour Touch-Up",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-hair-colour-female-l-or-al-global-colour",
    "category": "hair-colour",
    "name": "Female L'Oréal Global Colour",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-hair-colour-hair-colour-balayage",
    "category": "hair-colour",
    "name": "Hair Colour — Balayage",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-colour-highlights",
    "category": "hair-colour",
    "name": "Highlights",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-spa-hair-spa-l-or-al-nourishment",
    "category": "hair-spa",
    "name": "Hair Spa — L'Oréal Nourishment",
    "duration": "45 mins",
    "price": "₹600",
    "priceValue": 600
  },
  {
    "id": "svc-hair-spa-hair-spa-l-or-al-absolute-repair",
    "category": "hair-spa",
    "name": "Hair Spa — L'Oréal Absolute Repair",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-hair-spa-hair-spa-l-or-al-inforcer",
    "category": "hair-spa",
    "name": "Hair Spa — L'Oréal Inforcer",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-hair-spa-hair-spa-l-or-al-liss-unlimited",
    "category": "hair-spa",
    "name": "Hair Spa — L'Oréal Liss Unlimited",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-hair-spa-hair-spa-l-or-al-vitamin-o",
    "category": "hair-spa",
    "name": "Hair Spa — L'Oréal Vitamin O",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-hair-spa-hair-spa-l-or-al-scalp-advance",
    "category": "hair-spa",
    "name": "Hair Spa — L'Oréal Scalp Advance",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-hair-spa-hair-spa-l-or-al-treatment",
    "category": "hair-spa",
    "name": "Hair Spa — L'Oréal Treatment",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-hair-spa-l-or-al-hair-spa",
    "category": "hair-spa",
    "name": "L'Oréal Hair Spa",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-hair-spa-hair-spa-l-or-al-absolute-repair-molecule",
    "category": "hair-spa",
    "name": "Hair Spa — L'Oréal Absolute Repair Molecule",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-hair-spa-l-or-al-hair-spa-treatment-k-a-s",
    "category": "hair-spa",
    "name": "L'Oréal Hair Spa Treatment (K.A.S)",
    "duration": "45 mins",
    "price": "₹4,500",
    "priceValue": 4500
  },
  {
    "id": "svc-hair-treatments-hair-styling",
    "category": "hair-treatments",
    "name": "Hair Styling",
    "duration": "45 mins",
    "price": "₹100",
    "priceValue": 100
  },
  {
    "id": "svc-hair-treatments-haircut",
    "category": "hair-treatments",
    "name": "Haircut",
    "duration": "45 mins",
    "price": "₹200",
    "priceValue": 200
  },
  {
    "id": "svc-hair-treatments-head-wash",
    "category": "hair-treatments",
    "name": "Head Wash",
    "duration": "45 mins",
    "price": "₹200",
    "priceValue": 200
  },
  {
    "id": "svc-hair-treatments-pressing",
    "category": "hair-treatments",
    "name": "Pressing",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-hair-treatments-split-ends-trim",
    "category": "hair-treatments",
    "name": "Split Ends Trim",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-hair-treatments-haircut-wash",
    "category": "hair-treatments",
    "name": "Haircut + Wash",
    "duration": "45 mins",
    "price": "₹400",
    "priceValue": 400
  },
  {
    "id": "svc-hair-treatments-advance-haircut",
    "category": "hair-treatments",
    "name": "Advance Haircut",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-hair-treatments-aminexil-ampoule",
    "category": "hair-treatments",
    "name": "Aminexil Ampoule",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-hair-treatments-ironing",
    "category": "hair-treatments",
    "name": "Ironing",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-hair-treatments-l-or-al-concentrate",
    "category": "hair-treatments",
    "name": "L'Oréal Concentrate",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-hair-treatments-treatment-hair-wash",
    "category": "hair-treatments",
    "name": "Treatment Hair Wash",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-hair-treatments-haircut-wash-blow-dryer",
    "category": "hair-treatments",
    "name": "Haircut + Wash + Blow Dryer",
    "duration": "45 mins",
    "price": "₹600",
    "priceValue": 600
  },
  {
    "id": "svc-hair-treatments-hair-spa-basics",
    "category": "hair-treatments",
    "name": "Hair Spa Basics",
    "duration": "45 mins",
    "price": "₹600",
    "priceValue": 600
  },
  {
    "id": "svc-hair-treatments-female-hair-styling",
    "category": "hair-treatments",
    "name": "Female Hair Styling",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-hair-treatments-ironing-curls",
    "category": "hair-treatments",
    "name": "Ironing Curls",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-hair-treatments-styling-tong-curl",
    "category": "hair-treatments",
    "name": "Styling Tong Curl",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-hair-treatments-metal-dx-hair-treatment",
    "category": "hair-treatments",
    "name": "Metal DX Hair Treatment",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-hair-treatments-spa-dandruff-treatment",
    "category": "hair-treatments",
    "name": "Spa Dandruff Treatment",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-hair-treatments-spa-hair-fall-treatment",
    "category": "hair-treatments",
    "name": "Spa Hair Fall Treatment",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-hair-treatments-enzo-smoothening",
    "category": "hair-treatments",
    "name": "Enzo Smoothening",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-hair-treatments-hair-spa-treatment",
    "category": "hair-treatments",
    "name": "Hair Spa Treatment",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-hair-treatments-pro-techs-botox",
    "category": "hair-treatments",
    "name": "Pro-Techs Botox",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-hair-treatments-pro-techs-keratin",
    "category": "hair-treatments",
    "name": "Pro-Techs Keratin",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-hair-treatments-schwarzkopf-smoothening",
    "category": "hair-treatments",
    "name": "Schwarzkopf Smoothening",
    "duration": "45 mins",
    "price": "₹3,500",
    "priceValue": 3500
  },
  {
    "id": "svc-hair-treatments-smoothening",
    "category": "hair-treatments",
    "name": "Smoothening",
    "duration": "45 mins",
    "price": "₹3,500",
    "priceValue": 3500
  },
  {
    "id": "svc-hair-treatments-kera-fine-keratin",
    "category": "hair-treatments",
    "name": "Kera-Fine Keratin",
    "duration": "45 mins",
    "price": "₹4,000",
    "priceValue": 4000
  },
  {
    "id": "svc-hair-treatments-pro-techs-nano-plastia",
    "category": "hair-treatments",
    "name": "Pro-Techs Nano-Plastia",
    "duration": "45 mins",
    "price": "₹4,000",
    "priceValue": 4000
  },
  {
    "id": "svc-hair-treatments-botox",
    "category": "hair-treatments",
    "name": "Botox",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-hair-perming",
    "category": "hair-treatments",
    "name": "Hair Perming",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-kera-smooth",
    "category": "hair-treatments",
    "name": "Kera Smooth",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-lice-treatment",
    "category": "hair-treatments",
    "name": "Lice Treatment",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-l-or-al-smoothening",
    "category": "hair-treatments",
    "name": "L'Oréal Smoothening",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-nano-plastia",
    "category": "hair-treatments",
    "name": "Nano-Plastia",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-olaplex-hair-treatment",
    "category": "hair-treatments",
    "name": "Olaplex Hair Treatment",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-rebonding",
    "category": "hair-treatments",
    "name": "Rebonding",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-revival-therapy",
    "category": "hair-treatments",
    "name": "Revival Therapy",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-revival-therapy-treatment",
    "category": "hair-treatments",
    "name": "Revival Therapy Treatment",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-scalp-therapy",
    "category": "hair-treatments",
    "name": "Scalp Therapy",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-scalp-treatment",
    "category": "hair-treatments",
    "name": "Scalp Treatment",
    "duration": "45 mins",
    "price": "₹5,000",
    "priceValue": 5000
  },
  {
    "id": "svc-hair-treatments-gk-botox",
    "category": "hair-treatments",
    "name": "GK Botox",
    "duration": "45 mins",
    "price": "₹8,000",
    "priceValue": 8000
  },
  {
    "id": "svc-hair-treatments-hair-extension-removal",
    "category": "hair-treatments",
    "name": "Hair Extension Removal",
    "duration": "45 mins",
    "price": "₹10,000",
    "priceValue": 10000
  },
  {
    "id": "svc-hair-treatments-hair-extension",
    "category": "hair-treatments",
    "name": "Hair Extension",
    "duration": "45 mins",
    "price": "₹20,000",
    "priceValue": 20000
  },
  {
    "id": "svc-bleach-bleach-fruit",
    "category": "bleach",
    "name": "Bleach — Fruit",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-bleach-bleach-ozon",
    "category": "bleach",
    "name": "Bleach — Ozon",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-bleach-bleach-face",
    "category": "bleach",
    "name": "Bleach Face",
    "duration": "45 mins",
    "price": "₹600",
    "priceValue": 600
  },
  {
    "id": "svc-bleach-bleach-neck",
    "category": "bleach",
    "name": "Bleach Neck",
    "duration": "45 mins",
    "price": "₹600",
    "priceValue": 600
  },
  {
    "id": "svc-bleach-bleach-oxy",
    "category": "bleach",
    "name": "Bleach — Oxy",
    "duration": "45 mins",
    "price": "₹700",
    "priceValue": 700
  },
  {
    "id": "svc-facial-cleanup-face-cleansing",
    "category": "facial-cleanup",
    "name": "Face Cleansing",
    "duration": "45 mins",
    "price": "₹100",
    "priceValue": 100
  },
  {
    "id": "svc-facial-cleanup-face-massage",
    "category": "facial-cleanup",
    "name": "Face Massage",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-facial-cleanup-head-massage",
    "category": "facial-cleanup",
    "name": "Head Massage",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-facial-cleanup-face-pack",
    "category": "facial-cleanup",
    "name": "Face Pack",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-facial-cleanup-facial-just-o2-mask",
    "category": "facial-cleanup",
    "name": "Facial — Just O2 Mask",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-facial-cleanup-o2-rubber-mask",
    "category": "facial-cleanup",
    "name": "O2 Rubber Mask",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-facial-cleanup-clean-up",
    "category": "facial-cleanup",
    "name": "Clean Up",
    "duration": "45 mins",
    "price": "₹700",
    "priceValue": 700
  },
  {
    "id": "svc-facial-cleanup-facial-standard",
    "category": "facial-cleanup",
    "name": "Facial (Standard)",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-facial-cleanup-facial-aroma-magic",
    "category": "facial-cleanup",
    "name": "Facial — Aroma Magic",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-facial-cleanup-facial-beardo-gold",
    "category": "facial-cleanup",
    "name": "Facial — Beardo Gold",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-facial-cleanup-facial-beardo-power-glow",
    "category": "facial-cleanup",
    "name": "Facial — Beardo Power Glow",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-facial-cleanup-facial-beardo-war-zone",
    "category": "facial-cleanup",
    "name": "Facial — Beardo War Zone",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-facial-cleanup-facial-just-o2",
    "category": "facial-cleanup",
    "name": "Facial — Just O2",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-facial-cleanup-facial-kanpeki-4-step",
    "category": "facial-cleanup",
    "name": "Facial — Kanpeki 4-Step",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-lotus-gold-sheen",
    "category": "facial-cleanup",
    "name": "Facial — Lotus Gold Sheen",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-lotus-insta-fair",
    "category": "facial-cleanup",
    "name": "Facial — Lotus Insta Fair",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-o3-derma-cult",
    "category": "facial-cleanup",
    "name": "Facial — O3+ Derma Cult",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-o3-power-glow-cleanup",
    "category": "facial-cleanup",
    "name": "Facial — O3+ Power Glow Cleanup",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-ozone-acne",
    "category": "facial-cleanup",
    "name": "Facial — Ozone Acne",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-ozone-cbt",
    "category": "facial-cleanup",
    "name": "Facial — Ozone CBT",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-ozone-de-tan",
    "category": "facial-cleanup",
    "name": "Facial — Ozone De-Tan",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-ozone-pst",
    "category": "facial-cleanup",
    "name": "Facial — Ozone PST",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-ozone-restoring-youth",
    "category": "facial-cleanup",
    "name": "Facial — Ozone Restoring Youth",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-ozone-vitamin-c",
    "category": "facial-cleanup",
    "name": "Facial — Ozone Vitamin C",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-facial-cleanup-facial-kanpeki-avocado",
    "category": "facial-cleanup",
    "name": "Facial — Kanpeki Avocado",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-facial-kanpeki-chocolate",
    "category": "facial-cleanup",
    "name": "Facial — Kanpeki Chocolate",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-facial-kanpeki-coconut",
    "category": "facial-cleanup",
    "name": "Facial — Kanpeki Coconut",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-facial-kanpeki-mango",
    "category": "facial-cleanup",
    "name": "Facial — Kanpeki Mango",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-facial-kanpeki-pumpkin",
    "category": "facial-cleanup",
    "name": "Facial — Kanpeki Pumpkin",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-facial-kanpeki-quinoa",
    "category": "facial-cleanup",
    "name": "Facial — Kanpeki Quinoa",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-facial-o3-whitening",
    "category": "facial-cleanup",
    "name": "Facial — O3+ Whitening",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-facial-ozone-glow-for-sure",
    "category": "facial-cleanup",
    "name": "Facial — Ozone Glow For Sure",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-facial-ozone-illuminous-gold",
    "category": "facial-cleanup",
    "name": "Facial — Ozone Illuminous Gold",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-hydra-facial",
    "category": "facial-cleanup",
    "name": "Hydra Facial",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-facial-cleanup-facial-kanpeki-papaya",
    "category": "facial-cleanup",
    "name": "Facial — Kanpeki Papaya",
    "duration": "45 mins",
    "price": "₹4,000",
    "priceValue": 4000
  },
  {
    "id": "svc-facial-cleanup-facial-o3-meladerm",
    "category": "facial-cleanup",
    "name": "Facial — O3+ MelaDerm",
    "duration": "45 mins",
    "price": "₹4,000",
    "priceValue": 4000
  },
  {
    "id": "svc-facial-cleanup-facial-sara-korean-facial",
    "category": "facial-cleanup",
    "name": "Facial — Sara Korean Facial",
    "duration": "45 mins",
    "price": "₹4,200",
    "priceValue": 4200
  },
  {
    "id": "svc-waxing-nails-threading",
    "category": "waxing-nails",
    "name": "Threading",
    "duration": "20 mins",
    "price": "₹30",
    "priceValue": 30
  },
  {
    "id": "svc-waxing-nails-chin-wax",
    "category": "waxing-nails",
    "name": "Chin Wax",
    "duration": "45 mins",
    "price": "₹60",
    "priceValue": 60
  },
  {
    "id": "svc-waxing-nails-face-chin-wax",
    "category": "waxing-nails",
    "name": "Face Chin Wax",
    "duration": "45 mins",
    "price": "₹60",
    "priceValue": 60
  },
  {
    "id": "svc-waxing-nails-face-nose-wax",
    "category": "waxing-nails",
    "name": "Face Nose Wax",
    "duration": "45 mins",
    "price": "₹60",
    "priceValue": 60
  },
  {
    "id": "svc-waxing-nails-face-upper-lip-wax",
    "category": "waxing-nails",
    "name": "Face Upper Lip Wax",
    "duration": "45 mins",
    "price": "₹60",
    "priceValue": 60
  },
  {
    "id": "svc-waxing-nails-nose-wax",
    "category": "waxing-nails",
    "name": "Nose Wax",
    "duration": "45 mins",
    "price": "₹60",
    "priceValue": 60
  },
  {
    "id": "svc-waxing-nails-eyebrow-wax",
    "category": "waxing-nails",
    "name": "Eyebrow Wax",
    "duration": "45 mins",
    "price": "₹100",
    "priceValue": 100
  },
  {
    "id": "svc-waxing-nails-face-forehead-wax",
    "category": "waxing-nails",
    "name": "Face Forehead Wax",
    "duration": "45 mins",
    "price": "₹100",
    "priceValue": 100
  },
  {
    "id": "svc-waxing-nails-forehead-wax",
    "category": "waxing-nails",
    "name": "Forehead Wax",
    "duration": "45 mins",
    "price": "₹100",
    "priceValue": 100
  },
  {
    "id": "svc-waxing-nails-underarm-normal-wax",
    "category": "waxing-nails",
    "name": "Underarm Normal Wax",
    "duration": "45 mins",
    "price": "₹100",
    "priceValue": 100
  },
  {
    "id": "svc-waxing-nails-underarm-white-chocolate-wax",
    "category": "waxing-nails",
    "name": "Underarm White Chocolate Wax",
    "duration": "45 mins",
    "price": "₹120",
    "priceValue": 120
  },
  {
    "id": "svc-waxing-nails-half-arms-normal-wax",
    "category": "waxing-nails",
    "name": "Half Arms Normal Wax",
    "duration": "45 mins",
    "price": "₹150",
    "priceValue": 150
  },
  {
    "id": "svc-waxing-nails-underarm-rica-wax",
    "category": "waxing-nails",
    "name": "Underarm Rica Wax",
    "duration": "45 mins",
    "price": "₹150",
    "priceValue": 150
  },
  {
    "id": "svc-waxing-nails-half-arms-white-wax",
    "category": "waxing-nails",
    "name": "Half Arms White Wax",
    "duration": "45 mins",
    "price": "₹200",
    "priceValue": 200
  },
  {
    "id": "svc-waxing-nails-full-arms-normal-wax",
    "category": "waxing-nails",
    "name": "Full Arms Normal Wax",
    "duration": "45 mins",
    "price": "₹250",
    "priceValue": 250
  },
  {
    "id": "svc-waxing-nails-face-side-wax",
    "category": "waxing-nails",
    "name": "Face Side Wax",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-waxing-nails-half-arms-rica-wax",
    "category": "waxing-nails",
    "name": "Half Arms Rica Wax",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-waxing-nails-half-legs-normal-wax",
    "category": "waxing-nails",
    "name": "Half Legs Normal Wax",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-waxing-nails-side-wax",
    "category": "waxing-nails",
    "name": "Side Wax",
    "duration": "45 mins",
    "price": "₹300",
    "priceValue": 300
  },
  {
    "id": "svc-waxing-nails-full-arms-white-chocolate-wax",
    "category": "waxing-nails",
    "name": "Full Arms White Chocolate Wax",
    "duration": "45 mins",
    "price": "₹350",
    "priceValue": 350
  },
  {
    "id": "svc-waxing-nails-half-legs-white-chocolate-wax",
    "category": "waxing-nails",
    "name": "Half Legs White Chocolate Wax",
    "duration": "45 mins",
    "price": "₹400",
    "priceValue": 400
  },
  {
    "id": "svc-waxing-nails-full-arms-rica-wax",
    "category": "waxing-nails",
    "name": "Full Arms Rica Wax",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-waxing-nails-full-face-wax",
    "category": "waxing-nails",
    "name": "Full Face Wax",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-waxing-nails-full-legs-normal-wax",
    "category": "waxing-nails",
    "name": "Full Legs Normal Wax",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-waxing-nails-half-legs-rica-wax",
    "category": "waxing-nails",
    "name": "Half Legs Rica Wax",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-waxing-nails-full-legs-white-chocolate-wax",
    "category": "waxing-nails",
    "name": "Full Legs White Chocolate Wax",
    "duration": "45 mins",
    "price": "₹600",
    "priceValue": 600
  },
  {
    "id": "svc-waxing-nails-full-legs-rica-wax",
    "category": "waxing-nails",
    "name": "Full Legs Rica Wax",
    "duration": "45 mins",
    "price": "₹700",
    "priceValue": 700
  },
  {
    "id": "svc-waxing-nails-front-wax-normal",
    "category": "waxing-nails",
    "name": "Front Wax — Normal",
    "duration": "45 mins",
    "price": "₹800",
    "priceValue": 800
  },
  {
    "id": "svc-waxing-nails-front-wax-white-chocolate",
    "category": "waxing-nails",
    "name": "Front Wax — White Chocolate",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-waxing-nails-full-back-wax",
    "category": "waxing-nails",
    "name": "Full Back Wax",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-waxing-nails-full-front-wax",
    "category": "waxing-nails",
    "name": "Full Front Wax",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-waxing-nails-back-waxing",
    "category": "waxing-nails",
    "name": "Back Waxing",
    "duration": "45 mins",
    "price": "₹1,200",
    "priceValue": 1200
  },
  {
    "id": "svc-waxing-nails-front-wax-rica",
    "category": "waxing-nails",
    "name": "Front Wax — Rica",
    "duration": "45 mins",
    "price": "₹1,200",
    "priceValue": 1200
  },
  {
    "id": "svc-waxing-nails-nail-art",
    "category": "waxing-nails",
    "name": "Nail Art",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-waxing-nails-full-body-wax-honey-wax",
    "category": "waxing-nails",
    "name": "Full Body Wax — Honey Wax",
    "duration": "45 mins",
    "price": "₹2,000",
    "priceValue": 2000
  },
  {
    "id": "svc-waxing-nails-full-body-wax-white-chocolate",
    "category": "waxing-nails",
    "name": "Full Body Wax — White Chocolate",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-makeup-body-de-tan-neck",
    "category": "makeup-body",
    "name": "De-Tan Neck",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-makeup-body-de-tan-underarm",
    "category": "makeup-body",
    "name": "De-Tan Underarm",
    "duration": "45 mins",
    "price": "₹500",
    "priceValue": 500
  },
  {
    "id": "svc-makeup-body-de-tan-full-arm",
    "category": "makeup-body",
    "name": "De-Tan Full Arm",
    "duration": "45 mins",
    "price": "₹800",
    "priceValue": 800
  },
  {
    "id": "svc-makeup-body-de-tan-full-hand",
    "category": "makeup-body",
    "name": "De-Tan Full Hand",
    "duration": "45 mins",
    "price": "₹1,000",
    "priceValue": 1000
  },
  {
    "id": "svc-makeup-body-light-make-up",
    "category": "makeup-body",
    "name": "Light Make-up",
    "duration": "45 mins",
    "price": "₹1,500",
    "priceValue": 1500
  },
  {
    "id": "svc-makeup-body-party-make-up",
    "category": "makeup-body",
    "name": "Party Make-up",
    "duration": "45 mins",
    "price": "₹2,500",
    "priceValue": 2500
  },
  {
    "id": "svc-makeup-body-body-massage",
    "category": "makeup-body",
    "name": "Body Massage",
    "duration": "45 mins",
    "price": "₹3,500",
    "priceValue": 3500
  },
  {
    "id": "svc-makeup-body-hd-make-up",
    "category": "makeup-body",
    "name": "HD Make-up",
    "duration": "45 mins",
    "price": "₹3,500",
    "priceValue": 3500
  }
];

export const PACKAGES_COMBOS = [
  {
    "id": "pkg-hair-cut-wash",
    "name": "Hair Cut + Wash",
    "includedText": "Hair Cut (₹200) + Hair Wash — Shampoo Only (₹50)",
    "includedItems": [
      "Hair Cut (₹200)",
      "Hair Wash — Shampoo Only (₹50)"
    ],
    "regularValue": "₹250",
    "regularPriceValue": 250,
    "price": "₹250",
    "priceValue": 250,
    "savings": null,
    "savingsValue": 0,
    "isOffer": false
  },
  {
    "id": "pkg-hair-cut-shave",
    "name": "Hair Cut + Shave",
    "includedText": "Hair Cut (₹200) + Shave (₹100)",
    "includedItems": [
      "Hair Cut (₹200)",
      "Shave (₹100)"
    ],
    "regularValue": "₹300",
    "regularPriceValue": 300,
    "price": "₹300",
    "priceValue": 300,
    "savings": null,
    "savingsValue": 0,
    "isOffer": false
  },
  {
    "id": "pkg-hair-cut-conditioner-wash",
    "name": "Hair Cut + Conditioner Wash",
    "includedText": "Hair Cut (₹200) + Hair Wash — Shampoo + Conditioner (₹100)",
    "includedItems": [
      "Hair Cut (₹200)",
      "Hair Wash — Shampoo + Conditioner (₹100)"
    ],
    "regularValue": "₹300",
    "regularPriceValue": 300,
    "price": "₹300",
    "priceValue": 300,
    "savings": null,
    "savingsValue": 0,
    "isOffer": false
  },
  {
    "id": "pkg-hair-cut-wash-shave",
    "name": "Hair Cut + Wash + Shave",
    "includedText": "Hair Cut (₹200) + Hair Wash — Shampoo Only (₹50) + Shave (₹100)",
    "includedItems": [
      "Hair Cut (₹200)",
      "Hair Wash — Shampoo Only (₹50)",
      "Shave (₹100)"
    ],
    "regularValue": "₹350",
    "regularPriceValue": 350,
    "price": "₹350",
    "priceValue": 350,
    "savings": null,
    "savingsValue": 0,
    "isOffer": false
  },
  {
    "id": "pkg-hair-cut-blow-dryer",
    "name": "Hair Cut + Blow Dryer",
    "includedText": "Hair Cut (₹200) + Blow Dryer (₹200)",
    "includedItems": [
      "Hair Cut (₹200)",
      "Blow Dryer (₹200)"
    ],
    "regularValue": "₹400",
    "regularPriceValue": 400,
    "price": "₹400",
    "priceValue": 400,
    "savings": null,
    "savingsValue": 0,
    "isOffer": false
  },
  {
    "id": "pkg-hair-cut-conditioner-wash-shave",
    "name": "Hair Cut + Conditioner + Wash + Shave",
    "includedText": "Hair Cut (₹200) + Hair Wash — Shampoo + Conditioner (₹100) + Shave (₹100)",
    "includedItems": [
      "Hair Cut (₹200)",
      "Hair Wash — Shampoo + Conditioner (₹100)",
      "Shave (₹100)"
    ],
    "regularValue": "₹400",
    "regularPriceValue": 400,
    "price": "₹400",
    "priceValue": 400,
    "savings": null,
    "savingsValue": 0,
    "isOffer": false
  },
  {
    "id": "pkg-offer-detan-clean-up-haircut",
    "name": "Offer — Detan + Clean Up + Haircut",
    "includedText": "Detan — Sara (₹400) + Clean Up (₹700) + Hair Cut (₹200)",
    "includedItems": [
      "Detan — Sara (₹400)",
      "Clean Up (₹700)",
      "Hair Cut (₹200)"
    ],
    "regularValue": "₹1,300",
    "regularPriceValue": 1300,
    "price": "₹600",
    "priceValue": 600,
    "savings": "₹700",
    "savingsValue": 700,
    "isOffer": true
  },
  {
    "id": "pkg-offer-wash-head-massage-detan-lotus-cleanup-3-step-hair-cut",
    "name": "Offer — Wash + Head Massage + Detan + Lotus Cleanup 3-Step + Hair Cut",
    "includedText": "Head Massage (₹300) + Clean Up (₹700) + De-Tan (₹500) + Hair Cut + Wash (₹400)",
    "includedItems": [
      "Head Massage (₹300)",
      "Clean Up (₹700)",
      "De-Tan (₹500)",
      "Hair Cut + Wash (₹400)"
    ],
    "regularValue": "₹1,900",
    "regularPriceValue": 1900,
    "price": "₹1,100",
    "priceValue": 1100,
    "savings": "₹800",
    "savingsValue": 800,
    "isOffer": true
  }
];

export const RETAIL_CATEGORIES = [
  {
    "id": "haircare",
    "name": "Haircare Products",
    "tagline": "Shampoos, conditioners, masks, serums & oils",
    "icon": "Droplets"
  },
  {
    "id": "skincare",
    "name": "Skincare Products",
    "tagline": "Facewashes, cleansers, creams, serums & face oils",
    "icon": "Sparkles"
  }
];

export const RETAIL_PRODUCTS = [
  {
    "id": "prd-haircare-godrej-serum",
    "category": "haircare",
    "name": "Godrej — Serum",
    "sku": "PRD-GDJ-01",
    "price": "₹299",
    "priceValue": 299
  },
  {
    "id": "prd-haircare-krone-mask",
    "category": "haircare",
    "name": "Krone — Mask",
    "sku": "PRD-KRN-02",
    "price": "₹600",
    "priceValue": 600
  },
  {
    "id": "prd-haircare-l-or-al-xtenso-blue-shampoo",
    "category": "haircare",
    "name": "L'Oréal Xtenso Blue — Shampoo",
    "sku": "PRD-LRL-02",
    "price": "₹690",
    "priceValue": 690
  },
  {
    "id": "prd-haircare-l-or-al-absolut-repair-shampoo",
    "category": "haircare",
    "name": "L'Oréal Absolut Repair — Shampoo",
    "sku": "PRD-LRL-01",
    "price": "₹790",
    "priceValue": 790
  },
  {
    "id": "prd-haircare-krone-shampoo",
    "category": "haircare",
    "name": "Krone — Shampoo",
    "sku": "PRD-KRN-01",
    "price": "₹850",
    "priceValue": 850
  },
  {
    "id": "prd-haircare-l-or-al-xtenso-blue-mask",
    "category": "haircare",
    "name": "L'Oréal Xtenso Blue — Mask",
    "sku": "PRD-LRL-03",
    "price": "₹850",
    "priceValue": 850
  },
  {
    "id": "prd-haircare-l-or-al-kas-shampoo",
    "category": "haircare",
    "name": "L'Oréal KAS — Shampoo",
    "sku": "PRD-KAS-01",
    "price": "₹990",
    "priceValue": 990
  },
  {
    "id": "prd-haircare-l-or-al-absolut-repair-mask",
    "category": "haircare",
    "name": "L'Oréal Absolut Repair — Mask",
    "sku": "SKU-1629",
    "price": "₹999",
    "priceValue": 999
  },
  {
    "id": "prd-haircare-godrej-keracare-shampoo",
    "category": "haircare",
    "name": "Godrej — Keracare Shampoo",
    "sku": "PRD-GDJ-02",
    "price": "₹1,050",
    "priceValue": 1050
  },
  {
    "id": "prd-haircare-l-or-al-xtenso-gold-shampoo",
    "category": "haircare",
    "name": "L'Oréal Xtenso Gold — Shampoo",
    "sku": "PRD-LRL-04",
    "price": "₹1,120",
    "priceValue": 1120
  },
  {
    "id": "prd-haircare-pro-viva-hydration-shampoo",
    "category": "haircare",
    "name": "Pro Viva Hydration — Shampoo",
    "sku": "PRD-PV-03",
    "price": "₹1,150",
    "priceValue": 1150
  },
  {
    "id": "prd-haircare-pro-viva-repair-shampoo",
    "category": "haircare",
    "name": "Pro Viva Repair — Shampoo",
    "sku": "PRD-PV-05",
    "price": "₹1,150",
    "priceValue": 1150
  },
  {
    "id": "prd-haircare-pro-viva-smooth-shampoo",
    "category": "haircare",
    "name": "Pro Viva Smooth — Shampoo",
    "sku": "PRD-PV-01",
    "price": "₹1,150",
    "priceValue": 1150
  },
  {
    "id": "prd-haircare-72-serum",
    "category": "haircare",
    "name": "72 — Serum",
    "sku": "PRD-72-03",
    "price": "₹1,195",
    "priceValue": 1195
  },
  {
    "id": "prd-haircare-l-or-al-kas-mask",
    "category": "haircare",
    "name": "L'Oréal KAS — Mask",
    "sku": "PRD-KAS-02",
    "price": "₹1,190",
    "priceValue": 1190
  },
  {
    "id": "prd-haircare-godrej-keracare-conditioner",
    "category": "haircare",
    "name": "Godrej — Keracare Conditioner",
    "sku": "PRD-GDJ-03",
    "price": "₹1,200",
    "priceValue": 1200
  },
  {
    "id": "prd-haircare-keracare-acai-oil",
    "category": "haircare",
    "name": "Keracare Acai Oil",
    "sku": "SKU-2140",
    "price": "₹1,200",
    "priceValue": 1200
  },
  {
    "id": "prd-haircare-pro-viva-hydration-conditioner",
    "category": "haircare",
    "name": "Pro Viva Hydration — Conditioner",
    "sku": "PRD-PV-04",
    "price": "₹1,200",
    "priceValue": 1200
  },
  {
    "id": "prd-haircare-pro-viva-repair-conditioner",
    "category": "haircare",
    "name": "Pro Viva Repair — Conditioner",
    "sku": "PRD-PV-06",
    "price": "₹1,200",
    "priceValue": 1200
  },
  {
    "id": "prd-haircare-pro-viva-smooth-conditioner",
    "category": "haircare",
    "name": "Pro Viva Smooth — Conditioner",
    "sku": "PRD-PV-02",
    "price": "₹1,200",
    "priceValue": 1200
  },
  {
    "id": "prd-haircare-l-or-al-xtenso-gold-mask",
    "category": "haircare",
    "name": "L'Oréal Xtenso Gold — Mask",
    "sku": "PRD-LRL-05",
    "price": "₹1,290",
    "priceValue": 1290
  },
  {
    "id": "prd-haircare-72-conditioner",
    "category": "haircare",
    "name": "72 — Conditioner",
    "sku": "PRD-72-04",
    "price": "₹1,395",
    "priceValue": 1395
  },
  {
    "id": "prd-haircare-72-shampoo",
    "category": "haircare",
    "name": "72 — Shampoo",
    "sku": "PRD-72-01",
    "price": "₹1,395",
    "priceValue": 1395
  },
  {
    "id": "prd-haircare-72-mask",
    "category": "haircare",
    "name": "72 — Mask",
    "sku": "PRD-72-02",
    "price": "₹1,695",
    "priceValue": 1695
  },
  {
    "id": "prd-haircare-l-or-al-kas-transform-cream",
    "category": "haircare",
    "name": "L'Oréal KAS — Transform Cream",
    "sku": "PRD-KAS-03",
    "price": "₹1,800",
    "priceValue": 1800
  },
  {
    "id": "prd-skincare-ozone-acne-check-facewash",
    "category": "skincare",
    "name": "Ozone Acne Check — Facewash",
    "sku": "PRD-OZN-08",
    "price": "₹290",
    "priceValue": 290
  },
  {
    "id": "prd-skincare-ozone-complexion-brightening-facewash",
    "category": "skincare",
    "name": "Ozone Complexion Brightening — Facewash",
    "sku": "PRD-OZN-02",
    "price": "₹290",
    "priceValue": 290
  },
  {
    "id": "prd-skincare-ozone-perfect-skin-tone-facewash",
    "category": "skincare",
    "name": "Ozone Perfect Skin Tone — Facewash",
    "sku": "PRD-OZN-04",
    "price": "₹290",
    "priceValue": 290
  },
  {
    "id": "prd-skincare-ozone-youth-restoring-facewash",
    "category": "skincare",
    "name": "Ozone Youth Restoring — Facewash",
    "sku": "PRD-OZN-06",
    "price": "₹290",
    "priceValue": 290
  },
  {
    "id": "prd-skincare-ozone-acne-check-cream",
    "category": "skincare",
    "name": "Ozone Acne Check — Cream",
    "sku": "PRD-OZN-09",
    "price": "₹350",
    "priceValue": 350
  },
  {
    "id": "prd-skincare-ozone-complexion-brightening-cream",
    "category": "skincare",
    "name": "Ozone Complexion Brightening — Cream",
    "sku": "PRD-OZN-03",
    "price": "₹350",
    "priceValue": 350
  },
  {
    "id": "prd-skincare-ozone-perfect-skin-tone-cream",
    "category": "skincare",
    "name": "Ozone Perfect Skin Tone — Cream",
    "sku": "PRD-OZN-05",
    "price": "₹350",
    "priceValue": 350
  },
  {
    "id": "prd-skincare-ozone-youth-restoring-cream",
    "category": "skincare",
    "name": "Ozone Youth Restoring — Cream",
    "sku": "PRD-OZN-07",
    "price": "₹350",
    "priceValue": 350
  },
  {
    "id": "prd-skincare-lotus-water-burst-cleanser",
    "category": "skincare",
    "name": "Lotus Water Burst Cleanser",
    "sku": null,
    "price": "₹495",
    "priceValue": 495
  },
  {
    "id": "prd-skincare-lotus-water-burst-cream",
    "category": "skincare",
    "name": "Lotus Water Burst Cream",
    "sku": null,
    "price": "₹945",
    "priceValue": 945
  },
  {
    "id": "prd-skincare-kanpeki-balancing-cleanser",
    "category": "skincare",
    "name": "Kanpeki — Balancing Cleanser",
    "sku": "PRD-KNP-01",
    "price": "₹960",
    "priceValue": 960
  },
  {
    "id": "prd-skincare-kanpeki-facial-wash",
    "category": "skincare",
    "name": "Kanpeki — Facial Wash",
    "sku": "PRD-KNP-02",
    "price": "₹960",
    "priceValue": 960
  },
  {
    "id": "prd-skincare-c-10-serum",
    "category": "skincare",
    "name": "C-10 — Serum",
    "sku": "PRD-C10-01",
    "price": "₹1,199",
    "priceValue": 1199
  },
  {
    "id": "prd-skincare-abc-serum",
    "category": "skincare",
    "name": "ABC — Serum",
    "sku": "PRD-ABC-01",
    "price": "₹1,799",
    "priceValue": 1799
  },
  {
    "id": "prd-skincare-ozone-face-oil",
    "category": "skincare",
    "name": "Ozone Face Oil",
    "sku": "PRD-OZN-01",
    "price": "₹1,903",
    "priceValue": 1903
  }
];

export const MEMBERSHIP_PLANS = [
  {
    "id": "mbr-001",
    "code": "MBR-001",
    "name": "Belezia Salon Membership",
    "validity": "365 Days (1 Year)",
    "benefits": "Special member discount on eligible salon services (default 5%+)",
    "price": "₹400",
    "priceValue": 400
  }
];

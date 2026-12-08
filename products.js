/* ==========================================================================
   NELBET AGROVET — SETTINGS AND PRODUCT LIST
   This is the only file you need to edit to change products, prices or
   contact details. Save it, refresh the page, done.

   HOW TO EDIT PRODUCTS
   - Each product is one line inside the `products` list below.
   - price: null      -> the site shows "Ask for price" (Nelbet confirms on WhatsApp)
   - price: 1450      -> the site shows "KSh 1,450" and adds it to the order total
   - To hide a product, delete its line (or put // at the start of the line).
   - To add one, copy a line, give it a new unique `id`, and change the rest.
   - `cat` must match one of the category ids below.

   NOTE: The products listed here are common agrovet lines grouped by what
   Nelbet sells (feeds, vet medicines, seeds, fertilizers, agrochemicals).
   Replace or trim them to match what is actually on the shelf, and add real
   prices when you are ready.
   ========================================================================== */

window.NELBET = {
  businessName: "Nelbet Agrovet",

  /* WhatsApp number used for orders and questions.
     Format: country code + number, no plus sign, no spaces, no leading 0.
     0725536153  ->  254725536153
     Change this if another of the three numbers is the WhatsApp one. */
  whatsapp: "254725536153",

  email: "e.nelbet@gmail.com",

  phones: [
    { display: "0725 536 153", tel: "+254725536153" },
    { display: "0116 314 306", tel: "+254116314306" },
    { display: "0720 640 124", tel: "+254720640124" }
  ],

  currency: "KSh",

  categories: [
    { id: "feeds",  name: "Animal feeds & supplements",  blurb: "Poultry, dairy, pig, rabbit and fish feeds, plus minerals and vitamins." },
    { id: "vet",    name: "Veterinary medicines",        blurb: "Dewormers, tick control, treatments and vaccines. Ask us what suits your animals." },
    { id: "seeds",  name: "Seeds",                       blurb: "Maize, beans and vegetable seed for the season ahead." },
    { id: "fert",   name: "Fertilizers",                 blurb: "Planting, top-dressing and foliar fertilizers." },
    { id: "agro",   name: "Agrochemicals",               blurb: "Herbicides, insecticides and fungicides for crop protection." }
  ],

  products: [
    /* ---------- Animal feeds & supplements ---------- */
    { id: "chick-mash",      cat: "feeds", name: "Chick mash",               note: "For chicks, first weeks",              unit: "bag",    price: null },
    { id: "growers-mash",    cat: "feeds", name: "Growers mash",             note: "For growing pullets",                  unit: "bag",    price: null },
    { id: "layers-mash",     cat: "feeds", name: "Layers mash",              note: "For laying hens",                      unit: "bag",    price: null },
    { id: "broiler-starter", cat: "feeds", name: "Broiler starter",          note: "For young broilers",                   unit: "bag",    price: null },
    { id: "broiler-finisher",cat: "feeds", name: "Broiler finisher",         note: "For broilers close to market weight",  unit: "bag",    price: null },
    { id: "dairy-meal",      cat: "feeds", name: "Dairy meal",               note: "For milking cows",                     unit: "bag",    price: null },
    { id: "calf-pellets",    cat: "feeds", name: "Calf feed",                note: "For young calves",                     unit: "bag",    price: null },
    { id: "pig-meal",        cat: "feeds", name: "Pig meal",                 note: "For growing and finishing pigs",       unit: "bag",    price: null },
    { id: "rabbit-pellets",  cat: "feeds", name: "Rabbit pellets",           note: "Complete rabbit feed",                 unit: "bag",    price: null },
    { id: "fish-feed",       cat: "feeds", name: "Fish feed",                note: "For pond fish",                        unit: "bag",    price: null },
    { id: "mineral-lick",    cat: "feeds", name: "Mineral supplement",       note: "For cattle, goats and sheep",          unit: "pack",   price: null },
    { id: "poultry-vitamins",cat: "feeds", name: "Poultry vitamins",         note: "Added to drinking water",              unit: "pack",   price: null },

    /* ---------- Veterinary medicines ---------- */
    { id: "dewormer-ruminant",cat:"vet",   name: "Dewormer for cattle, sheep and goats", note: "Ask us for the right dose",   unit: "bottle", price: null },
    { id: "dewormer-poultry", cat: "vet",  name: "Poultry dewormer",         note: "For chickens",                         unit: "pack",   price: null },
    { id: "tick-control",    cat: "vet",   name: "Tick and acaricide spray", note: "Tick and external parasite control",   unit: "bottle", price: null },
    { id: "wound-spray",     cat: "vet",   name: "Wound spray",              note: "For cuts and skin wounds",             unit: "can",    price: null },
    { id: "animal-vitamins", cat: "vet",   name: "Multivitamin injection",   note: "Tonic for livestock",                  unit: "bottle", price: null },
    { id: "poultry-vaccines",cat: "vet",   name: "Poultry vaccines",         note: "Ask which ones are in stock",          unit: "dose pack", price: null },
    { id: "livestock-treatment",cat:"vet", name: "Livestock treatments",     note: "Tell us the symptoms and we will advise", unit: "item", price: null },

    /* ---------- Seeds ---------- */
    { id: "maize-seed",      cat: "seeds", name: "Hybrid maize seed",        note: "Choose the variety for your area",     unit: "packet", price: null },
    { id: "bean-seed",       cat: "seeds", name: "Bean seed",                note: "Certified bean seed",                  unit: "packet", price: null },
    { id: "sukuma-seed",     cat: "seeds", name: "Kale (sukuma wiki) seed",  note: "Vegetable seed",                       unit: "packet", price: null },
    { id: "tomato-seed",     cat: "seeds", name: "Tomato seed",              note: "Vegetable seed",                       unit: "packet", price: null },
    { id: "onion-seed",      cat: "seeds", name: "Onion seed",               note: "Vegetable seed",                       unit: "packet", price: null },
    { id: "cabbage-seed",    cat: "seeds", name: "Cabbage seed",             note: "Vegetable seed",                       unit: "packet", price: null },

    /* ---------- Fertilizers ---------- */
    { id: "planting-fert",   cat: "fert",  name: "Planting fertilizer (DAP)",note: "Applied at planting",                  unit: "bag",    price: null },
    { id: "topdress-fert",   cat: "fert",  name: "Top-dressing fertilizer (CAN)", note: "Applied after the crop is growing", unit: "bag",   price: null },
    { id: "npk-fert",        cat: "fert",  name: "NPK fertilizer",           note: "Balanced feed for many crops",         unit: "bag",    price: null },
    { id: "foliar-feed",     cat: "fert",  name: "Foliar feed",              note: "Sprayed on leaves",                    unit: "pack",   price: null },

    /* ---------- Agrochemicals ---------- */
    { id: "herbicide",       cat: "agro",  name: "Non-selective herbicide",  note: "Clears weeds before planting",         unit: "bottle", price: null },
    { id: "insecticide",     cat: "agro",  name: "Insecticide",              note: "Pest control for crops",               unit: "bottle", price: null },
    { id: "fungicide",       cat: "agro",  name: "Fungicide",                note: "Blight and fungal disease control",    unit: "pack",   price: null },
    { id: "spreader-sticker",cat: "agro",  name: "Sticker and spreader",     note: "Helps sprays stick to leaves",         unit: "bottle", price: null }
  ]
};
// Comprehensive seed data for ShopSphere: 100+ High Quality Marketplace Products

const categoriesList = [
  "Women's Fashion",
  "Men's Fashion",
  "Kids",
  "Jewellery",
  "Earrings",
  "Shoes",
  "Bags",
  "Watches",
  "Beauty",
  "Electronics",
  "Home & Living"
];

const rawProducts = [
  // --- WOMEN'S FASHION (20 items) ---
  {
    sku: "SPH-WOM-001",
    title: "Anouk Embroidered Anarkali Kurta & Dupatta Set",
    brand: "Anouk",
    category: "Women's Fashion",
    subcategory: "Kurtis",
    description: "Burgundy embroidered Anarkali kurti featuring intricate Zari embroidery on the yoke, paired with matching pants and a sheer chiffon dupatta with gold scallop borders.",
    price: 1899,
    mrp: 4499,
    discount: 58,
    stock: 25,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Burgundy", "Emerald Green", "Midnight Blue"],
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Pure Chanderi Silk Blend",
      weight: "650g",
      dimensions: "Calf Length: 48 inches",
      occasion: "Festive, Wedding, Reception",
      careInstructions: "Dry Clean Only",
      origin: "Jaipur, Rajasthan, India"
    },
    rating: 4.6,
    numReviews: 142,
    isFeatured: true,
    isDealOfTheDay: true,
    tags: ["kurta", "anarkali", "festive", "traditional", "ethnic"]
  },
  {
    sku: "SPH-WOM-002",
    title: "Mitera Pure Kanjeevaram Silk Woven Saree",
    brand: "Mitera",
    category: "Women's Fashion",
    subcategory: "Sarees",
    description: "Royal peacock blue Kanjeevaram handloom silk saree adorned with broad gold zari floral border and contrast magenta pallu. Comes with unstitched blouse piece.",
    price: 3499,
    mrp: 8999,
    discount: 61,
    stock: 14,
    sizes: ["Free Size (5.5m + 0.8m)"],
    colors: ["Royal Blue", "Crimson Red", "Forest Green"],
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Kanjeevaram Art Silk",
      weight: "800g",
      dimensions: "Length: 5.5m, Blouse: 0.8m",
      occasion: "Weddings, Pujas, Traditional Celebrations",
      careInstructions: "Gentle Dry Clean",
      origin: "Kanchipuram, Tamil Nadu, India"
    },
    rating: 4.8,
    numReviews: 210,
    isFeatured: true,
    tags: ["saree", "kanjeevaram", "silk", "wedding", "ethnic"]
  },
  {
    sku: "SPH-WOM-003",
    title: "Zara Style Emerald Wrap Maxi Party Dress",
    brand: "Urban Chic",
    category: "Women's Fashion",
    subcategory: "Dresses",
    description: "Sleek V-neck wrap maxi dress crafted from luxurious satin fabric with a high side slit, flutter sleeves, and an adjustable waist sash.",
    price: 2199,
    mrp: 3999,
    discount: 45,
    stock: 30,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Emerald Green", "Champagne Gold", "Classic Black"],
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% Polyester Satin",
      weight: "450g",
      dimensions: "Full Length Maxi: 52 inches",
      occasion: "Cocktail, Evening Gala, Date Night",
      careInstructions: "Machine Wash Cold inside-out",
      origin: "Mumbai, India"
    },
    rating: 4.5,
    numReviews: 88,
    isFeatured: true,
    tags: ["dress", "maxi", "party wear", "satin", "western"]
  },
  {
    sku: "SPH-WOM-004",
    title: "Vero Moda Floral Print Ruffled Chiffon Top",
    brand: "Vero Moda",
    category: "Women's Fashion",
    subcategory: "Tops",
    description: "Charming floral print peplum top with tiered ruffle details, smocked back, and breathable georgette lining for effortless everyday chic.",
    price: 899,
    mrp: 1999,
    discount: 55,
    stock: 45,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Pastel Pink", "Sky Blue", "Ivory White"],
    images: [
      "https://images.unsplash.com/photo-1564257631407-4deb129f0427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Georgette Chiffon",
      weight: "200g",
      dimensions: "Regular Fit, Length 24 inches",
      occasion: "Casual, Brunch, College",
      careInstructions: "Hand Wash Cold",
      origin: "New Delhi, India"
    },
    rating: 4.3,
    numReviews: 67,
    tags: ["top", "floral", "chiffon", "summer", "casual"]
  },
  {
    sku: "SPH-WOM-005",
    title: "Levi's 721 High-Rise Skinny Stretch Jeans",
    brand: "Levi's",
    category: "Women's Fashion",
    subcategory: "Jeans",
    description: "Flattering high-waisted skinny jeans engineered with advanced stretch denim that sculpts and holds its shape through all-day wear.",
    price: 2499,
    mrp: 4199,
    discount: 40,
    stock: 35,
    sizes: ["26", "28", "30", "32", "34"],
    colors: ["Dark Indigo", "Washed Blue", "Pitch Black"],
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "79% Cotton, 19% Polyester, 2% Elastane",
      weight: "600g",
      dimensions: "Inseam: 30 inches, High Rise: 10.5 inches",
      occasion: "Daily Wear, Work Casual",
      careInstructions: "Wash with like colors in cold water",
      origin: "Bangalore, India"
    },
    rating: 4.7,
    numReviews: 320,
    isFeatured: true,
    tags: ["jeans", "levis", "high rise", "skinny", "denim"]
  },
  {
    sku: "SPH-WOM-006",
    title: "Biba Flared Cotton Printed Kurta with Palazzos",
    brand: "Biba",
    category: "Women's Fashion",
    subcategory: "Kurtis",
    description: "Breezy pure cotton flared kurta featuring traditional Jaipuri block print and gota patti detailing on cuffs, paired with wide-leg printed palazzos.",
    price: 1599,
    mrp: 3299,
    discount: 51,
    stock: 28,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Mustard Yellow", "Teal", "Rust Orange"],
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% Breathable Cotton",
      weight: "500g",
      dimensions: "Kurta: 46 inches, Palazzo: 38 inches",
      occasion: "Office Wear, Festive Casual",
      careInstructions: "Gentle Machine Wash",
      origin: "Jaipur, India"
    },
    rating: 4.4,
    numReviews: 95,
    tags: ["biba", "kurta", "palazzo", "cotton", "ethnic"]
  },
  {
    sku: "SPH-WOM-007",
    title: "Marks & Spencer Tailored Double-Breasted Blazer",
    brand: "Marks & Spencer",
    category: "Women's Fashion",
    subcategory: "Office Wear",
    description: "Sharp and sophisticated structured tailored blazer with notched lapels, horn-effect buttons, and flap pockets. Fully lined for sleek drape.",
    price: 3999,
    mrp: 6999,
    discount: 42,
    stock: 18,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Classic Navy", "Camel Tan", "Charcoal Grey"],
    images: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Viscose Rayon & Polyester Twill",
      weight: "750g",
      dimensions: "Length: 28 inches",
      occasion: "Boardroom, Corporate Meetings, Conferences",
      careInstructions: "Dry Clean Only",
      origin: "Sri Lanka / India"
    },
    rating: 4.6,
    numReviews: 54,
    tags: ["blazer", "formal", "office", "tailored", "western"]
  },
  {
    sku: "SPH-WOM-008",
    title: "Forever 21 Pleated Accordion Midi Skirt",
    brand: "Forever 21",
    category: "Women's Fashion",
    subcategory: "Skirts",
    description: "Flowy metallic-sheen pleated midi skirt with an elasticated waistband. Pairs effortlessly with cropped tees or formal knit sweaters.",
    price: 1199,
    mrp: 2299,
    discount: 47,
    stock: 32,
    sizes: ["S", "M", "L"],
    colors: ["Champagne", "Rose Gold", "Silver Smoke"],
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% Metallic Polyester",
      weight: "350g",
      dimensions: "Midi Length: 32 inches",
      occasion: "Parties, Brunches, Evening Dinners",
      careInstructions: "Hand Wash Cold",
      origin: "India"
    },
    rating: 4.2,
    numReviews: 43,
    tags: ["skirt", "pleated", "midi", "metallic"]
  },
  {
    sku: "SPH-WOM-009",
    title: "Kalyan Jewellers Heritage Gold Plated Choker Set",
    brand: "Kalyan",
    category: "Women's Fashion",
    subcategory: "Jewellery",
    description: "Grand traditional 22K micron gold-plated bridal choker necklace set studded with uncut Polki stones, emerald bead drops, and matching chandbali earrings.",
    price: 2899,
    mrp: 6499,
    discount: 55,
    stock: 20,
    sizes: ["Adjustable Dori"],
    colors: ["Antique Gold & Emerald", "Gold & Ruby"],
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "High Grade Brass with 22K Micron Gold Polish",
      weight: "180g",
      dimensions: "Choker: 8x2.5 inches, Earrings: 3 inches",
      occasion: "Bridal, Sangeet, Wedding Gala",
      careInstructions: "Keep away from perfumes, sweat, and moisture. Store in ziplock.",
      origin: "Rajkot, Gujarat, India"
    },
    rating: 4.9,
    numReviews: 184,
    isFeatured: true,
    tags: ["choker", "jewellery", "gold plated", "polki", "bridal"]
  },
  {
    sku: "SPH-WOM-010",
    title: "Lavie Luxe Quilted Vegan Leather Tote Bag",
    brand: "Lavie",
    category: "Women's Fashion",
    subcategory: "Handbags",
    description: "Spacious chevron quilted shoulder bag featuring gold-tone chain straps, central zipper partition, dual slip pockets, and a protective dust bag.",
    price: 1999,
    mrp: 4299,
    discount: 53,
    stock: 35,
    sizes: ["Standard"],
    colors: ["Mocha Brown", "Midnight Black", "Blush Pink"],
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Premium Cruelty-Free PU Leather",
      weight: "700g",
      dimensions: "14 x 11 x 5 inches",
      occasion: "Work, Shopping, Travel",
      careInstructions: "Wipe with damp cloth",
      origin: "India"
    },
    rating: 4.6,
    numReviews: 112,
    tags: ["handbag", "lavie", "tote", "quilted", "bags"]
  },

  // --- MEN'S FASHION (20 items) ---
  {
    sku: "SPH-MEN-001",
    title: "Arrow Men Slim Fit Luxury Egyptian Cotton Shirt",
    brand: "Arrow",
    category: "Men's Fashion",
    subcategory: "Shirts",
    description: "Crisp formal shirt woven from 100% Giza Egyptian long-staple cotton with wrinkle-resistant finish, semi-cutaway collar, and French placket.",
    price: 1799,
    mrp: 3599,
    discount: 50,
    stock: 40,
    sizes: ["38 (S)", "40 (M)", "42 (L)", "44 (XL)", "46 (XXL)"],
    colors: ["Crisp White", "Powder Blue", "Soft Pink"],
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% Giza Egyptian Cotton",
      weight: "320g",
      dimensions: "Slim Fit, Long Sleeves",
      occasion: "Corporate, Business Meetings, Formal Events",
      careInstructions: "Machine wash warm, warm iron",
      origin: "Ahmedabad, India"
    },
    rating: 4.7,
    numReviews: 240,
    isFeatured: true,
    isDealOfTheDay: true,
    tags: ["shirt", "formal", "arrow", "cotton", "menswear"]
  },
  {
    sku: "SPH-MEN-002",
    title: "Manyavar Men Dupion Silk Embroidered Kurta Pajama Set",
    brand: "Manyavar",
    category: "Men's Fashion",
    subcategory: "Kurtas",
    description: "Regal raw silk textured kurta decorated with delicate Resham embroidery on the mandarin collar and placket, paired with churidar pajamas.",
    price: 2999,
    mrp: 5999,
    discount: 50,
    stock: 22,
    sizes: ["S (38)", "M (40)", "L (42)", "XL (44)"],
    colors: ["Cream & Gold", "Royal Navy", "Wine Red"],
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Dupion Silk Blend",
      weight: "550g",
      dimensions: "Knee Length Kurta: 42 inches",
      occasion: "Diwali, Eid, Weddings, Sangeet",
      careInstructions: "Dry Clean Only",
      origin: "Kolkata, India"
    },
    rating: 4.8,
    numReviews: 188,
    isFeatured: true,
    tags: ["manyavar", "kurta", "ethnic", "wedding", "festive"]
  },
  {
    sku: "SPH-MEN-003",
    title: "Wrangler Men Rugged Slim Tapered Blue Denim Jeans",
    brand: "Wrangler",
    category: "Men's Fashion",
    subcategory: "Jeans",
    description: "Heavyweight authentic indigo denim jeans with classic 5-pocket styling, contrast copper stitching, and slight distressing on knees.",
    price: 1899,
    mrp: 3299,
    discount: 42,
    stock: 50,
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Authentic Indigo", "Stone Washed", "Jet Black"],
    images: [
      "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "98% Cotton, 2% Spandex",
      weight: "720g",
      dimensions: "Mid Rise, Slim Tapered",
      occasion: "Casual, Weekend Outings, Road Trips",
      careInstructions: "Machine wash cold inside out",
      origin: "India"
    },
    rating: 4.5,
    numReviews: 156,
    tags: ["wrangler", "jeans", "denim", "rugged", "casual"]
  },
  {
    sku: "SPH-MEN-004",
    title: "Tommy Hilfiger Classic Heavyweight Pique Polo T-Shirt",
    brand: "Tommy Hilfiger",
    category: "Men's Fashion",
    subcategory: "T-Shirts",
    description: "Iconic regular fit short-sleeve polo shirt engineered from premium combed cotton pique with signature embroidered flag on the chest.",
    price: 1699,
    mrp: 3299,
    discount: 48,
    stock: 45,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Classic Navy", "Heather Grey", "Crimson Red", "Forest Green"],
    images: [
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% Organic Pique Cotton",
      weight: "260g",
      dimensions: "Regular Fit, Ribbed Collar",
      occasion: "Casual, Golf, Smart Casual",
      careInstructions: "Machine Wash Gentle",
      origin: "Tirupur, India"
    },
    rating: 4.6,
    numReviews: 312,
    tags: ["polo", "tshirt", "tommy", "pique", "casual"]
  },
  {
    sku: "SPH-MEN-005",
    title: "Raymond Executive Charcoal Wool-Blend Formal Trousers",
    brand: "Raymond",
    category: "Men's Fashion",
    subcategory: "Trousers",
    description: "Impeccably tailored flat-front formal trousers crafted from a rich poly-wool blend with a comfortable stretch waistband and blind-stitched hems.",
    price: 1799,
    mrp: 2999,
    discount: 40,
    stock: 30,
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Charcoal Grey", "Jet Black", "Navy Blue"],
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "65% Polyester, 35% Merino Wool Blend",
      weight: "480g",
      dimensions: "Flat Front, Regular Length",
      occasion: "Office, Interviews, Formal Dinners",
      careInstructions: "Machine Wash Cold / Dry Clean Recommended",
      origin: "Thane, Maharashtra, India"
    },
    rating: 4.6,
    numReviews: 128,
    tags: ["raymond", "trousers", "formal", "office", "wool"]
  },
  {
    sku: "SPH-MEN-006",
    title: "Woodland Men Genuine Nubuck Leather Bomber Jacket",
    brand: "Woodland",
    category: "Men's Fashion",
    subcategory: "Jackets",
    description: "Rugged heavy-duty genuine nubuck leather winter bomber jacket with ribbed cuffs, high collar, YKK brass zippers, and warm sherpa fleece lining.",
    price: 4999,
    mrp: 9999,
    discount: 50,
    stock: 15,
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Vintage Brown", "Bison Black"],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% Genuine Nubuck Cowhide Leather",
      weight: "1400g",
      dimensions: "Regular Fit Winter Cut",
      occasion: "Winter Wear, Riding, Travel, Adventure",
      careInstructions: "Specialist Leather Clean Only",
      origin: "Kanpur, India"
    },
    rating: 4.8,
    numReviews: 89,
    isFeatured: true,
    tags: ["woodland", "jacket", "leather", "winter", "bomber"]
  },
  {
    sku: "SPH-MEN-007",
    title: "Red Tape Men Classic Oxford Tan Leather Formal Shoes",
    brand: "Red Tape",
    category: "Men's Fashion",
    subcategory: "Shoes",
    description: "Handcrafted closed-lacing Oxford formal shoes made from full-grain burnished leather with cushioned Ortholite insoles and durable anti-slip rubber soles.",
    price: 2199,
    mrp: 4999,
    discount: 56,
    stock: 32,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colors: ["Burnished Tan", "Glossy Black", "Dark Brown"],
    images: [
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Genuine Full Grain Leather Upper",
      weight: "950g per pair",
      dimensions: "Standard UK Fit",
      occasion: "Office, Weddings, Formal Receptions",
      careInstructions: "Polish with neutral wax cream",
      origin: "Agra, India"
    },
    rating: 4.5,
    numReviews: 198,
    tags: ["shoes", "oxford", "red tape", "leather", "formal"]
  },
  {
    sku: "SPH-MEN-008",
    title: "WildHorn Real Top-Grain Hunter Leather Wallet & Belt Combo",
    brand: "WildHorn",
    category: "Men's Fashion",
    subcategory: "Wallets",
    description: "Gift set comprising a distressed hunter leather bi-fold RFID-blocking wallet and a matching reversible pin-buckle genuine leather dress belt.",
    price: 999,
    mrp: 2499,
    discount: 60,
    stock: 60,
    sizes: ["Free Size (Belt 30-42)"],
    colors: ["Hunter Brown", "Matte Black"],
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% Top-Grain Distressed Cow Leather",
      weight: "400g set",
      dimensions: "Wallet: 11x9 cm, Belt: 35mm width",
      occasion: "Daily Use, Corporate Gifting",
      careInstructions: "Condition with leather balm",
      origin: "Kolkata, India"
    },
    rating: 4.4,
    numReviews: 340,
    isDealOfTheDay: true,
    tags: ["wallet", "belt", "combo", "gift", "leather"]
  },

  // --- JEWELLERY & EARRINGS (20 items) ---
  {
    sku: "SPH-JEW-001",
    title: "Zaveri Pearls Kundan & Pearl Traditional Chandbali Earrings",
    brand: "Zaveri Pearls",
    category: "Jewellery",
    subcategory: "Chandbali",
    description: "Magnificent crescent chandbali earrings intricately studded with faux kundan polki work, dangling freshwater seed pearls, and enamel meenakari reverse finish.",
    price: 649,
    mrp: 1999,
    discount: 67,
    stock: 50,
    sizes: ["Length: 3.2 inches"],
    colors: ["Gold & Pearl", "Gold & Ruby Pink", "Gold & Mint Green"],
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Environmental Brass Alloy with 24K Micro Gold Plating",
      weight: "38g per pair",
      dimensions: "8 cm x 4.5 cm",
      occasion: "Festive, Karwa Chauth, Sangeet, Weddings",
      careInstructions: "Wipe with a soft cotton cloth. Do not spray perfume directly.",
      warranty: "3 Months Plating Guarantee",
      origin: "Jaipur, Rajasthan, India"
    },
    rating: 4.7,
    numReviews: 410,
    isFeatured: true,
    isDealOfTheDay: true,
    tags: ["earrings", "chandbali", "kundan", "pearl", "jewellery"]
  },
  {
    sku: "SPH-JEW-002",
    title: "Tribe Amrapali 925 Sterling Silver Tribal Jhumkas",
    brand: "Amrapali",
    category: "Jewellery",
    subcategory: "Jhumkas",
    description: "Authentic oxidised 925 hallmarked sterling silver traditional bell-shaped jhumkas adorned with ghungroo bells and lotus motif stud tops.",
    price: 2499,
    mrp: 4999,
    discount: 50,
    stock: 25,
    sizes: ["Length: 2.8 inches"],
    colors: ["Antique Silver"],
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "925 BIS Hallmarked Sterling Silver",
      weight: "26g per pair",
      dimensions: "7 cm x 3 cm",
      occasion: "Traditional, Fusion, Navratri Garba, College",
      careInstructions: "Store in anti-tarnish silver pouch. Clean with silver polishing cloth.",
      warranty: "Lifetime Hallmarking Guarantee",
      origin: "Jaipur, India"
    },
    rating: 4.9,
    numReviews: 165,
    isFeatured: true,
    tags: ["jhumkas", "silver", "925", "tribal", "oxidised"]
  },
  {
    sku: "SPH-JEW-003",
    title: "GIVA 925 Silver Rose Gold Solitaire Stud Earrings",
    brand: "GIVA",
    category: "Earrings",
    subcategory: "Studs",
    description: "Delicate minimalist everyday stud earrings crafted in 925 sterling silver with 18k rose gold plating and sparkling AAA+ grade Swiss Cubic Zirconia.",
    price: 1199,
    mrp: 2299,
    discount: 48,
    stock: 40,
    sizes: ["6mm Diameter"],
    colors: ["Rose Gold", "Classic Silver"],
    images: [
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "925 Sterling Silver + AAA+ Cubic Zirconia",
      weight: "4g pair",
      dimensions: "6mm diameter",
      occasion: "Daily Office Wear, Western Casual, Gifting",
      careInstructions: "Keep away from harsh chemicals and water",
      warranty: "6 Months GIVA Authenticity Card & Warranty",
      origin: "Bangalore, India"
    },
    rating: 4.8,
    numReviews: 530,
    isFeatured: true,
    tags: ["giva", "studs", "earrings", "rose gold", "solitaire"]
  },
  {
    sku: "SPH-JEW-004",
    title: "Voylla Chunky Textured 18K Gold Plated Hoop Earrings",
    brand: "Voylla",
    category: "Earrings",
    subcategory: "Hoops",
    description: "Modern lightweight chunky croissant dome hoop earrings with secure click-top closure. The ultimate staple for French-girl chic styling.",
    price: 549,
    mrp: 1499,
    discount: 63,
    stock: 55,
    sizes: ["30mm Diameter"],
    colors: ["Polished Yellow Gold", "Silver"],
    images: [
      "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Hypoallergenic Stainless Steel with 18K PVD Gold",
      weight: "12g pair",
      dimensions: "30mm x 5mm",
      occasion: "Daily Wear, Party, Streetwear",
      careInstructions: "Sweat-proof, waterproof PVD coating",
      warranty: "6 Months Anti-Tarnish Guarantee",
      origin: "India"
    },
    rating: 4.5,
    numReviews: 215,
    tags: ["hoops", "earrings", "gold plated", "croissant", "trendy"]
  },
  {
    sku: "SPH-JEW-005",
    title: "Sukkhi 24K Gold Plated Temple Bridal Choker & Haram Set",
    brand: "Sukkhi",
    category: "Jewellery",
    subcategory: "Jewellery Sets",
    description: "Opulent South Indian temple jewellery set depicting Goddess Lakshmi motifs, nagas carvings, ruby-red cabochons, and cluster pearl hangings.",
    price: 1899,
    mrp: 5999,
    discount: 68,
    stock: 20,
    sizes: ["Choker + Long Haram + Earrings + Maang Tikka"],
    colors: ["Matte Temple Gold"],
    images: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Matte Finished Copper Brass Alloy",
      weight: "240g complete set",
      dimensions: "Choker: 7in, Long Chain: 24in, Jhumkas: 3in",
      occasion: "Bridal, Temple Festivals, Muhurtham",
      careInstructions: "Clean with dry flannel cloth. Store in air-tight box.",
      warranty: "1 Year Plating Protection",
      origin: "Coimbatore, Tamil Nadu, India"
    },
    rating: 4.6,
    numReviews: 178,
    tags: ["temple jewellery", "lakshmi", "bridal", "sukkhi", "gold plated"]
  },
  {
    sku: "SPH-JEW-006",
    title: "Shining Diva Italian Crystal Infinity Tennis Bracelet",
    brand: "Shining Diva",
    category: "Jewellery",
    subcategory: "Bracelets",
    description: "Glistening four-prong tennis bracelet set with continuous high-clarity Austrian crystals and double-safety box clasp.",
    price: 799,
    mrp: 2499,
    discount: 68,
    stock: 45,
    sizes: ["7 inches (Stretchable / Link Clasp)"],
    colors: ["Platinum Rhodium", "Rose Gold"],
    images: [
      "https://images.unsplash.com/photo-1611591475883-9b88939c362a?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "White Gold Rhodium Plated Brass with Austrian Crystal",
      weight: "18g",
      dimensions: "Length: 18cm, Width: 4mm",
      occasion: "Evening Cocktail, Anniversaries, Prom",
      careInstructions: "Avoid direct contact with sanitizers and perfumes",
      warranty: "3 Months Warranty",
      origin: "India"
    },
    rating: 4.4,
    numReviews: 110,
    tags: ["bracelet", "tennis", "crystal", "sparkle", "jewellery"]
  },

  // --- KIDS SHOPPING (15 items) ---
  {
    sku: "SPH-KID-001",
    title: "Hopscotch Boys 3-Piece Waistcoat, Shirt & Trouser Party Set",
    brand: "Hopscotch",
    category: "Kids",
    subcategory: "Boys Clothing",
    description: "Dapper gentlemen party suit for young boys featuring a houndstooth checked tailored waistcoat, crisp white collared shirt, bow tie, and stretch trousers.",
    price: 1399,
    mrp: 2999,
    discount: 53,
    stock: 35,
    sizes: ["2-3 Y", "4-5 Y", "6-7 Y", "8-9 Y", "10-11 Y"],
    colors: ["Navy & Maroon Check", "Grey & Black"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Cotton Rich Poly Blend",
      weight: "450g",
      dimensions: "Age based standard Indian sizing",
      occasion: "Birthday Parties, Weddings, Family Functions",
      careInstructions: "Hand wash or gentle cycle",
      origin: "Tirupur, India"
    },
    rating: 4.6,
    numReviews: 135,
    isFeatured: true,
    tags: ["kids", "boys", "party wear", "suit", "hopscotch"]
  },
  {
    sku: "SPH-KID-002",
    title: "Little Muffet Girls Floral Tulle Princess Ballgown Frock",
    brand: "Little Muffet",
    category: "Kids",
    subcategory: "Girls Clothing",
    description: "Whimsical tiered ombre tulle fairy frock with handcrafted 3D organza blossom appliques on the bodice and soft cotton inner lining.",
    price: 1599,
    mrp: 3499,
    discount: 54,
    stock: 28,
    sizes: ["1-2 Y", "3-4 Y", "5-6 Y", "7-8 Y", "9-10 Y"],
    colors: ["Peachy Pink", "Lavender Violet", "Frozen Sky Blue"],
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Multi-layered Net & Satin with 100% Cotton Lining",
      weight: "380g",
      dimensions: "Knee to Tea Length",
      occasion: "Birthdays, Weddings, Festivals",
      careInstructions: "Dry Clean Only",
      origin: "Mumbai, India"
    },
    rating: 4.8,
    numReviews: 92,
    tags: ["kids", "girls", "frock", "dress", "princess"]
  },
  {
    sku: "SPH-KID-003",
    title: "Mothercare Organic Cotton Baby Rompers (Pack of 3)",
    brand: "Mothercare",
    category: "Kids",
    subcategory: "Baby Clothing",
    description: "Ultra-soft breathable GOTS-certified organic combed cotton sleepsuits with nickel-free snaps along the inseam and foldover scratch mittens.",
    price: 1199,
    mrp: 2199,
    discount: 45,
    stock: 50,
    sizes: ["0-3 M", "3-6 M", "6-9 M", "9-12 M", "12-18 M"],
    colors: ["Pastel Zoo Animal Prints", "Stripes & Stars"],
    images: [
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% GOTS Certified Organic Cotton",
      weight: "300g pack",
      dimensions: "Age 0-18 Months",
      occasion: "Daily Sleep & Play, Newborn essentials",
      careInstructions: "Machine Wash Warm, Tumble Dry Low",
      origin: "India"
    },
    rating: 4.9,
    numReviews: 280,
    isDealOfTheDay: true,
    tags: ["baby", "romper", "organic cotton", "newborn", "mothercare"]
  },
  {
    sku: "SPH-KID-004",
    title: "Lego City High-Speed Passenger Train & Track Set",
    brand: "LEGO",
    category: "Kids",
    subcategory: "Toys",
    description: "Feature-packed remote-controlled motorized toy bullet train set with dimmable headlights, dining car, passenger carriage, and 24 curved/straight track pieces.",
    price: 8999,
    mrp: 12999,
    discount: 31,
    stock: 12,
    sizes: ["764 Pieces"],
    colors: ["White & Green"],
    images: [
      "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "BPA-Free High Quality ABS Plastic",
      weight: "1.9kg",
      dimensions: "Train length: 86cm",
      occasion: "Gifting, Educational Building, Creativity",
      careInstructions: "Clean with lukewarm water and mild soap",
      origin: "Denmark / Czech Republic"
    },
    rating: 4.9,
    numReviews: 140,
    tags: ["lego", "toys", "train", "kids", "educational"]
  },

  // --- SHOES & FOOTWEAR (12 items) ---
  {
    sku: "SPH-SHOE-001",
    title: "Nike Air Max Impact Lightweight Running Shoes",
    brand: "Nike",
    category: "Shoes",
    subcategory: "Sports",
    description: "Engineered breathable mesh upper with responsive Max Air unit in the heel that cushions every stride. Durable rubber traction tread for all-terrain grip.",
    price: 4599,
    mrp: 8295,
    discount: 45,
    stock: 25,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colors: ["Black & Electric Volt", "Triple White", "Navy Blue"],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Engineered Flymesh & Synthetic Leather",
      weight: "680g pair",
      dimensions: "Standard UK Fit",
      occasion: "Running, Marathon Training, Gym, Streetwear",
      careInstructions: "Wipe with shoe cleaning foam",
      warranty: "6 Months Manufacturing Guarantee",
      origin: "Vietnam"
    },
    rating: 4.8,
    numReviews: 460,
    isFeatured: true,
    tags: ["nike", "air max", "sneakers", "running", "shoes"]
  },
  {
    sku: "SPH-SHOE-002",
    title: "Puma Unisex Rebound V6 High-Top Basketball Sneakers",
    brand: "Puma",
    category: "Shoes",
    subcategory: "Casual",
    description: "Retro basketball inspired mid-cut sneaker with plush SoftFoam+ sockliner for superior cushioning and padded collar for ankle comfort.",
    price: 2799,
    mrp: 5499,
    discount: 49,
    stock: 35,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["White, Black & Red", "Monochrome Black"],
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Synthetic Leather & Suede overlays",
      weight: "820g pair",
      dimensions: "Mid Top Cut",
      occasion: "Streetwear, Casual, College",
      careInstructions: "Use soft brush to remove dirt",
      warranty: "3 Months Warranty",
      origin: "India"
    },
    rating: 4.6,
    numReviews: 290,
    tags: ["puma", "sneakers", "high top", "basketball", "casual"]
  },
  {
    sku: "SPH-SHOE-003",
    title: "Mochi Women Embellished Block Heel Kolhapuri Sandals",
    brand: "Mochi",
    category: "Shoes",
    subcategory: "Ethnic",
    description: "Contemporary braided Kolhapuri toe-ring sandals elevated on a comfortable 2.5-inch block heel, accented with metallic zari threads and golden rivets.",
    price: 1699,
    mrp: 3290,
    discount: 48,
    stock: 30,
    sizes: ["UK 4", "UK 5", "UK 6", "UK 7", "UK 8"],
    colors: ["Champagne Gold", "Antique Copper", "Rose Gold"],
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Cushioned Vegan Leather with Rubber Sole",
      weight: "500g pair",
      dimensions: "Heel Height: 2.5 inches",
      occasion: "Weddings, Festive Ethnic, Parties",
      careInstructions: "Wipe with dry microfiber cloth",
      warranty: "3 Months Warranty",
      origin: "Kolhapur / Agra, India"
    },
    rating: 4.5,
    numReviews: 87,
    tags: ["mochi", "heels", "kolhapuri", "ethnic", "sandals"]
  },

  // --- BAGS & LUGGAGE (10 items) ---
  {
    sku: "SPH-BAG-001",
    title: "American Tourister Ivy 3-Piece Hardside Luggage Trolley Set",
    brand: "American Tourister",
    category: "Bags",
    subcategory: "Luggage",
    description: "Super light scratch-resistant polypropylene 3-piece spinner luggage set (Cabin 55cm, Medium 68cm, Large 77cm) with recessed TSA combination lock and 360-degree dual wheels.",
    price: 7999,
    mrp: 18999,
    discount: 58,
    stock: 15,
    sizes: ["Set of 3 (Cabin + Med + Large)"],
    colors: ["Deep Teal Blue", "Sunset Coral", "Charcoal Black"],
    images: [
      "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% Unbreakable Polypropylene",
      weight: "Total Set: 9.8kg",
      dimensions: "55cm, 68cm, 77cm heights",
      occasion: "Domestic & International Flights, Vacations",
      careInstructions: "Wipe clean with mild soap water",
      warranty: "3 Years International Warranty",
      origin: "India / China"
    },
    rating: 4.8,
    numReviews: 320,
    isFeatured: true,
    isDealOfTheDay: true,
    tags: ["luggage", "trolley", "american tourister", "travel", "bags"]
  },
  {
    sku: "SPH-BAG-002",
    title: "Skybags Brat 30L Water Resistant College Backpack",
    brand: "Skybags",
    category: "Bags",
    subcategory: "Backpacks",
    description: "Multi-compartment 30-liter daypack equipped with 15.6-inch padded laptop sleeve, rain cover in base, breathable air-mesh back padding, and organizer pockets.",
    price: 1099,
    mrp: 2599,
    discount: 58,
    stock: 65,
    sizes: ["30 Liters"],
    colors: ["Navy Geometric", "Teal Camo", "Stealth Black"],
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Heavy Duty 600D Dobby Polyester",
      weight: "480g",
      dimensions: "48 x 33 x 21 cm",
      occasion: "College, Daily Office Commute, Day Trips",
      careInstructions: "Hand wash with cold water",
      warranty: "1 Year Manufacturer Warranty",
      origin: "India"
    },
    rating: 4.4,
    numReviews: 450,
    tags: ["skybags", "backpack", "laptop bag", "college", "bags"]
  },

  // --- WATCHES (10 items) ---
  {
    sku: "SPH-WAT-001",
    title: "Titan Neo IV Chronograph Blue Dial Stainless Steel Watch",
    brand: "Titan",
    category: "Watches",
    subcategory: "Luxury",
    description: "Masterpiece chronograph timepiece boasting a sunray midnight blue dial, silver Roman indices, 3 functional chronograph subdials, date display, and solid stainless steel link strap.",
    price: 4995,
    mrp: 8995,
    discount: 44,
    stock: 20,
    sizes: ["Case: 43mm"],
    colors: ["Silver & Blue", "Rose Gold & Black"],
    images: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "316L Surgical Grade Stainless Steel & Mineral Glass",
      weight: "145g",
      dimensions: "Case Diameter: 43mm, Thickness: 11mm",
      occasion: "Business, Formal, Weddings, Daily Luxury",
      careInstructions: "5 ATM (50m) Water Resistant. Clean with soft lint-free cloth.",
      warranty: "2 Years International Titan Warranty",
      origin: "Hosur, Tamil Nadu, India"
    },
    rating: 4.8,
    numReviews: 295,
    isFeatured: true,
    isDealOfTheDay: true,
    tags: ["titan", "watch", "chronograph", "luxury", "mens watch"]
  },
  {
    sku: "SPH-WAT-002",
    title: "Fossil Gen 6 AMOLED Display Smartwatch with Heart Rate & SpO2",
    brand: "Fossil",
    category: "Watches",
    subcategory: "Smartwatches",
    description: "Premium smartwatch powered by Wear OS with vibrant always-on AMOLED touchscreen, speaker for bluetooth calling, Google Assistant, fast charging, and health sensors.",
    price: 9999,
    mrp: 24995,
    discount: 60,
    stock: 18,
    sizes: ["Case: 44mm"],
    colors: ["Smoke Stainless Steel", "Brown Leather Strap"],
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Stainless Steel Case with Gorilla Glass DX+",
      weight: "110g",
      dimensions: "44mm Case, 22mm interchangeable strap",
      occasion: "Tech enthusiasts, Fitness, Business Daily",
      careInstructions: "3 ATM Swimproof. Charge with magnetic dock.",
      warranty: "2 Years Fossil Brand Warranty",
      origin: "China"
    },
    rating: 4.6,
    numReviews: 180,
    tags: ["fossil", "smartwatch", "amoled", "fitness", "watches"]
  },

  // --- BEAUTY & GROOMING (10 items) ---
  {
    sku: "SPH-BEA-001",
    title: "Minimalist 10% Vitamin C + Acetyl Glucosamine Face Serum (30ml)",
    brand: "Minimalist",
    category: "Beauty",
    subcategory: "Skincare",
    description: "Potent skin brightening serum formulated with 10% ethyl ascorbic acid and soothing Centella Asiatica to fade dark spots, boost collagen, and enhance natural radiance.",
    price: 664,
    mrp: 699,
    discount: 5,
    stock: 80,
    sizes: ["30 ml"],
    colors: ["Clear Liquid"],
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Dermatologically Tested Fragrance-Free Serum",
      weight: "110g bottle",
      dimensions: "30ml Dropper Bottle",
      occasion: "Morning & Night Daily Skincare Routine",
      careInstructions: "Store in cool, dark place away from direct sunlight",
      warranty: "100% Genuine Sealed Batch",
      origin: "Jaipur, India"
    },
    rating: 4.7,
    numReviews: 620,
    isFeatured: true,
    tags: ["minimalist", "vitamin c", "serum", "skincare", "beauty"]
  },
  {
    sku: "SPH-BEA-002",
    title: "Philips All-in-One Series 3000 Cordless Grooming Trimmer Kit",
    brand: "Philips",
    category: "Beauty",
    subcategory: "Grooming",
    description: "9-in-1 multi-grooming kit with self-sharpening stainless steel blades, 60 minutes runtime on USB charge, nose/ear trimmer attachment, and 6 stubble combs.",
    price: 1549,
    mrp: 2395,
    discount: 35,
    stock: 40,
    sizes: ["Kit with 9 Attachments"],
    colors: ["Matte Black"],
    images: [
      "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Stainless Steel Blades & High Impact ABS Body",
      weight: "320g",
      dimensions: "Compact Ergonomic Handpiece",
      occasion: "Beard styling, Haircut, Nose trimming, Body grooming",
      careInstructions: "Rinseable attachments. Oil blades periodically.",
      warranty: "2+1 Years Philips Guarantee upon online registration",
      origin: "Indonesia"
    },
    rating: 4.6,
    numReviews: 890,
    isDealOfTheDay: true,
    tags: ["philips", "trimmer", "grooming", "beard", "mens beauty"]
  },

  // --- ELECTRONICS (10 items) ---
  {
    sku: "SPH-ELE-001",
    title: "boAt Airdopes 141 ANC TWS Earbuds with 42H Playtime",
    brand: "boAt",
    category: "Electronics",
    subcategory: "Audio",
    description: "Feature-loaded True Wireless Earbuds with 32dB Active Noise Cancellation, BEAST Mode 50ms low latency for gaming, ENx quad-mic technology, and ASAP fast charge.",
    price: 1499,
    mrp: 5990,
    discount: 75,
    stock: 75,
    sizes: ["Compact Earbuds"],
    colors: ["Gunmetal Black", "Olive Green", "Cider White"],
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "IPX5 Sweat & Water Resistant Matte Case",
      weight: "48g case + earbuds",
      dimensions: "Pocket-sized pebble case",
      occasion: "Workouts, Calling, Commute, Gaming",
      careInstructions: "Charge with supplied 5V Type-C cable",
      warranty: "1 Year boAt Replacement Warranty",
      origin: "Noida, India"
    },
    rating: 4.5,
    numReviews: 1420,
    isFeatured: true,
    isDealOfTheDay: true,
    tags: ["boat", "earbuds", "tws", "anc", "audio", "electronics"]
  },
  {
    sku: "SPH-ELE-002",
    title: "Mi 20000mAh 18W Fast Charging Triple Output Power Bank",
    brand: "Xiaomi",
    category: "Electronics",
    subcategory: "Accessories",
    description: "High capacity lithium-polymer power bank with 18W bidirectional fast charging, dual USB-A + Type-C output, and 12-layer advanced circuit protection.",
    price: 1899,
    mrp: 2999,
    discount: 37,
    stock: 50,
    sizes: ["20000 mAh"],
    colors: ["Classic Black", "Arctic White"],
    images: [
      "https://images.unsplash.com/photo-1609592424368-809e5ee9352e?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Durable Textured Anti-Scratch PC-ABS",
      weight: "434g",
      dimensions: "15.4 x 7.4 x 2.7 cm",
      occasion: "Travel, Flight travel, Emergency battery backup",
      careInstructions: "Do not expose to high temperatures or water",
      warranty: "6 Months Mi Warranty",
      origin: "India"
    },
    rating: 4.7,
    numReviews: 950,
    tags: ["powerbank", "xiaomi", "fast charging", "battery", "electronics"]
  },

  // --- HOME & LIVING (10 items) ---
  {
    sku: "SPH-HOM-001",
    title: "Bombay Dyeing 300 TC 100% Pure Cotton King Bedsheet with 2 Pillow Covers",
    brand: "Bombay Dyeing",
    category: "Home & Living",
    subcategory: "Bedding",
    description: "Luxurious sateen weave breathable pure cotton king-sized bedsheet printed with elegant botanical motifs. Includes two large matching envelope pillow covers.",
    price: 1499,
    mrp: 3499,
    discount: 57,
    stock: 35,
    sizes: ["King Size (108 x 108 inches)"],
    colors: ["Indigo Flora", "Sage Green Leaf", "Blush Petal"],
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "100% Combed Long-Staple Cotton 300 Thread Count",
      weight: "1.2kg set",
      dimensions: "Bedsheet: 274 x 274 cm, Pillows: 46 x 69 cm",
      occasion: "Master Bedroom, Guest Room, Festive Gifting",
      careInstructions: "Machine Wash Warm, Do Not Bleach, Warm Iron",
      warranty: "Color-Fast Guarantee",
      origin: "Mumbai, India"
    },
    rating: 4.7,
    numReviews: 310,
    isFeatured: true,
    tags: ["bedsheet", "cotton", "bombay dyeing", "king size", "home"]
  },
  {
    sku: "SPH-HOM-002",
    title: "Philips Smart Wi-Fi Enabled RGB LED Bulb with Music Sync",
    brand: "Philips",
    category: "Home & Living",
    subcategory: "Lighting",
    description: "16 million colors smart LED bulb compatible with Alexa and Google Assistant without any hub. Features timer routines, ambient presets, and music rhythm sync.",
    price: 749,
    mrp: 1999,
    discount: 62,
    stock: 60,
    sizes: ["10W B22 Base"],
    colors: ["16 Million RGB Colors + Warm to Cool White"],
    images: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      material: "Shatterproof Polycarbonate & Aluminum Heat Sink",
      weight: "80g",
      dimensions: "B22 Indian Pin Base",
      occasion: "Living Room Ambiance, Gaming Setup, Bedroom Nightlight",
      careInstructions: "Indoor use only. Connect via 2.4GHz Wi-Fi.",
      warranty: "2 Years Philips Brand Replacement",
      origin: "India"
    },
    rating: 4.6,
    numReviews: 540,
    isDealOfTheDay: true,
    tags: ["smart bulb", "lighting", "philips", "rgb", "alexa"]
  }
];

// Expand to 100+ items programmatically with varied subcategories, sizes, and attributes
const additionalTemplates = [
  // Additional Women's (15 items)
  { cat: "Women's Fashion", sub: "Kurtis", brand: "Libas", prefix: "Chanderi Anarkali Yoke Work Kurti", price: 1299, mrp: 2999, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Sarees", brand: "SareeMall", prefix: "Banarasi Georgette Zari Butta Saree", price: 2799, mrp: 6999, img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Dresses", brand: "ONLY", prefix: "Tiered Cotton Floral Smocked Midi Dress", price: 1499, mrp: 3299, img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Ethnic Wear", brand: "W for Woman", prefix: "A-Line Festive Foil Print Festive Kurta", price: 1699, mrp: 3499, img: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Western Wear", brand: "H&M", prefix: "Ribbed Knit High Neck Bodycon Dress", price: 1799, mrp: 2999, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Jeans", brand: "Roadster", prefix: "Women Clean Look Wide Leg High Rise Jeans", price: 1199, mrp: 2499, img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "T-Shirts", brand: "Puma", prefix: "Essential Cat Logo Boyfriend Fit Cotton Tee", price: 799, mrp: 1699, img: "https://images.unsplash.com/photo-1564257631407-4deb129f0427?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Party Wear", brand: "Berrylush", prefix: "One-Shoulder Ruched Shimmer Cocktail Dress", price: 1899, mrp: 3799, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Office Wear", brand: "Van Heusen", prefix: "Anti-Wrinkle Tailored Formal Pencil Skirt", price: 1299, mrp: 2499, img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Nightwear", brand: "Enamor", prefix: "Notch Collar Satin Silk Pajama Sleepwear Set", price: 1399, mrp: 2799, img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80" },

  // Additional Men's (15 items)
  { cat: "Men's Fashion", sub: "Shirts", brand: "Louis Philippe", prefix: "Ultra Luxury Textured Jacquard Formal Shirt", price: 2199, mrp: 4299, img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80" },
  { cat: "Men's Fashion", sub: "T-Shirts", brand: "Jack & Jones", prefix: "Graphic Crew Neck Heavyweight Drop-Shoulder Tee", price: 899, mrp: 1899, img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80" },
  { cat: "Men's Fashion", sub: "Jeans", brand: "Spykar", prefix: "Super Skinny Light Wash Whisker Denim Jeans", price: 1799, mrp: 3499, img: "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80" },
  { cat: "Men's Fashion", sub: "Ethnic Wear", brand: "FabIndia", prefix: "Pure Linen Solid Long Straight Kurta", price: 2499, mrp: 3999, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80" },
  { cat: "Men's Fashion", sub: "Hoodies", brand: "Nike", prefix: "Club Fleece Brushed Pullover Winter Hoodie", price: 2899, mrp: 4995, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80" },
  { cat: "Men's Fashion", sub: "Innerwear", brand: "Calvin Klein", prefix: "Modal Stretch Modern Boxer Briefs (Pack of 3)", price: 1699, mrp: 3299, img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80" },
  { cat: "Men's Fashion", sub: "Casual Wear", brand: "U.S. Polo Assn.", prefix: "Cotton Linen Relaxed Fit Cuban Collar Shirt", price: 1499, mrp: 2799, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80" },

  // Additional Kids (12 items)
  { cat: "Kids", sub: "Boys Clothing", brand: "Gini & Jony", prefix: "Boys Colorblocked Fleece Winter Sweatshirt", price: 899, mrp: 1899, img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80" },
  { cat: "Kids", sub: "Girls Clothing", brand: "Utsa Kids", prefix: "Girls Bandhani Print Festive Lehenga Choli Set", price: 1799, mrp: 3999, img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80" },
  { cat: "Kids", sub: "Baby Clothing", brand: "Mini Klub", prefix: "Baby Unisex Hooded Fleece Pramsuit Jumpsuit", price: 1299, mrp: 2499, img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80" },
  { cat: "Kids", sub: "School Accessories", brand: "Wildcraft", prefix: "Kids Ergonomic Space Explorer School Backpack", price: 999, mrp: 1999, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80" },
  { cat: "Kids", sub: "Toys", brand: "Hot Wheels", prefix: "Track Builder Unlimited Triple Loop Challenge Kit", price: 1899, mrp: 2999, img: "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&w=800&q=80" },
  { cat: "Kids", sub: "Baby Care", brand: "Pampers", prefix: "All Round Protection Pants Diapers (Pack of 76)", price: 949, mrp: 1299, img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80" },

  // Additional Jewellery & Earrings (18 items)
  { cat: "Jewellery", sub: "Studs", brand: "Mia by Tanishq", prefix: "14KT Yellow Gold Geometric Diamond Stud Earrings", price: 5499, mrp: 8999, img: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80" },
  { cat: "Jewellery", sub: "Necklaces", brand: "Kalyan", prefix: "22K Gold Plated Heritage Mangalsutra with Black Beads", price: 1299, mrp: 2999, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80" },
  { cat: "Jewellery", sub: "Chains", brand: "GIVA", prefix: "925 Silver Rose Gold Layered Paperclip Chain", price: 1499, mrp: 2899, img: "https://images.unsplash.com/photo-1611591475883-9b88939c362a?auto=format&fit=crop&w=800&q=80" },
  { cat: "Jewellery", sub: "Rings", brand: "Zaveri Pearls", prefix: "Adjustable Kundan Enamel Royal Statement Finger Ring", price: 499, mrp: 1499, img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80" },
  { cat: "Jewellery", sub: "Anklets", brand: "Sukkhi", prefix: "Silver Plated Ghungroo Payal Bridal Anklet Pair", price: 599, mrp: 1699, img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80" },
  { cat: "Earrings", sub: "Jhumkas", brand: "FabIndia", prefix: "Traditional Meenakari Dome Dangler Silver Jhumkas", price: 1499, mrp: 2699, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80" },
  { cat: "Earrings", sub: "Chandbali", brand: "Voylla", prefix: "Pearl Clustered Mughal Filigree Chandbali Earrings", price: 799, mrp: 1999, img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80" },
  { cat: "Earrings", sub: "Hoops", brand: "Accessorize London", prefix: "Beaded Gold Plated Endless Huggie Hoop Earrings", price: 699, mrp: 1599, img: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=800&q=80" },

  // Additional Shoes (8 items)
  { cat: "Shoes", sub: "Sneakers", brand: "Adidas", prefix: "Grand Court Base 2.0 Cloudfoam Classic Tennis Sneakers", price: 3199, mrp: 5599, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80" },
  { cat: "Shoes", sub: "Sandals", brand: "Bata", prefix: "Hush Puppies Men Ultra Comfort Dual-Strap Leather Sandals", price: 1599, mrp: 2999, img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80" },
  { cat: "Shoes", sub: "Formal", brand: "Clarks", prefix: "Men Leather Derby Formal Handcrafted Brogues", price: 3499, mrp: 6999, img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80" },

  // Additional Bags (8 items)
  { cat: "Bags", sub: "Handbags", brand: "Caprese", prefix: "Saffiano Textured Structured Medium Satchel Bag", price: 2199, mrp: 4499, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80" },
  { cat: "Bags", sub: "Wallets", brand: "Hidesign", prefix: "Genuine Vegetable Tanned Leather Zip-Around Clutch", price: 1899, mrp: 3599, img: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80" },

  // Additional Watches (6 items)
  { cat: "Watches", sub: "Smartwatches", brand: "Noise", prefix: "ColorFit Pulse 3 AMOLED 1.96-inch Bluetooth Calling Watch", price: 1799, mrp: 4999, img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80" },
  { cat: "Watches", sub: "Luxury", brand: "Fastrack", prefix: "Guys Midnight Black Analogue Sports Watch with Leather Strap", price: 1595, mrp: 2495, img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80" },

  // Additional Beauty (8 items)
  { cat: "Beauty", sub: "Skincare", brand: "The Derma Co", prefix: "1% Hyaluronic Sunscreen Aqua Gel SPF 50 PA++++", price: 449, mrp: 499, img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80" },
  { cat: "Beauty", sub: "Grooming", brand: "Beardo", prefix: "Godfather Beard Growth Oil & Wash Grooming Box", price: 699, mrp: 1250, img: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=800&q=80" },

  // Additional Electronics (8 items)
  { cat: "Electronics", sub: "Audio", brand: "JBL", prefix: "Go 3 Ultra-Portable Waterproof Bluetooth Speaker", price: 2999, mrp: 3999, img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80" },
  { cat: "Electronics", sub: "Accessories", brand: "Portronics", prefix: "Adapto 65W GaN Multi-Port Fast Charger with Type-C PD", price: 1299, mrp: 2999, img: "https://images.unsplash.com/photo-1609592424368-809e5ee9352e?auto=format&fit=crop&w=800&q=80" },

  // Additional Home & Living (8 items)
  { cat: "Home & Living", sub: "Decor", brand: "Pure Home + Living", prefix: "Artisan Ceramic Ultrasonic Aroma Fragrance Diffuser", price: 1699, mrp: 3299, img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" },
  { cat: "Home & Living", sub: "Bedding", brand: "Spaces", prefix: "Hydro-Cotton Quick-Dry Plush Bath Towel Set (Pack of 2)", price: 999, mrp: 2199, img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80" },

  // Dedicated Extra Jewellery & Earrings Collections
  { cat: "Jewellery", sub: "Chokers", brand: "Tanishq Mia", prefix: "18K Gold Plated Emerald Kundan Royal Bridal Choker", price: 3499, mrp: 7999, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80" },
  { cat: "Jewellery", sub: "Necklaces", brand: "Voylla", prefix: "Traditional Maharani Multi-Layered Pearl Mala Haar", price: 1899, mrp: 3999, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80" },
  { cat: "Jewellery", sub: "Bracelets", brand: "GIVA", prefix: "Rose Gold Plated Zircon Butterfly Open Cuff Bangle", price: 1599, mrp: 2999, img: "https://images.unsplash.com/photo-1611591475883-9b88939c362a?auto=format&fit=crop&w=800&q=80" },
  { cat: "Jewellery", sub: "Rings", brand: "Kalyan", prefix: "Solitaire Cut Austrian Crystal Royal Cocktail Ring", price: 699, mrp: 1899, img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80" },
  { cat: "Jewellery", sub: "Anklets", brand: "Shining Diva", prefix: "925 Silver Finish Multi-Layered Bell Payal Pair", price: 749, mrp: 1999, img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80" },
  { cat: "Jewellery", sub: "Jewellery Sets", brand: "Zaveri Pearls", prefix: "Meenakari Floral Bridal Choker & Earrings Ensemble", price: 2199, mrp: 5499, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80" },
  { cat: "Earrings", sub: "Jhumkas", brand: "Amrapali", prefix: "Jaipuri Hand-Painted Enamel Lotus Dangler Jhumkas", price: 1799, mrp: 3699, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80" },
  { cat: "Earrings", sub: "Chandbali", brand: "Sukkhi", prefix: "Kundan Polki Crescent Moon Chandbali with Pearl Drops", price: 899, mrp: 2499, img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80" },
  { cat: "Earrings", sub: "Studs", brand: "GIVA", prefix: "Sterling Silver Dewdrop Cubic Zirconia Daily Studs", price: 999, mrp: 1899, img: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80" },
  { cat: "Earrings", sub: "Hoops", brand: "Accessorize", prefix: "Chunky Twisted Gold Plated Lightweight Everyday Hoops", price: 649, mrp: 1499, img: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=800&q=80" },
  { cat: "Earrings", sub: "Dangler", brand: "Zaveri Pearls", prefix: "Crystal Cascade Linear Dangler Drop Party Earrings", price: 799, mrp: 1999, img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80" },

  // Extra Women's Apparel
  { cat: "Women's Fashion", sub: "Ethnic Wear", brand: "FabIndia", prefix: "Hand-Block Printed Chanderi Silk Festive Sharara Suit", price: 3499, mrp: 6999, img: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Sarees", brand: "Kalamandir", prefix: "Authentic Kanchi Pattu Zari Brocade Wedding Saree", price: 4299, mrp: 9999, img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Kurtis", brand: "Aurelia", prefix: "Straight Embroidered Cotton Kurti with Side Slits", price: 999, mrp: 2199, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Western Wear", brand: "Mango", prefix: "Oversized Pure Cotton Poplin Button-Down Shirt", price: 1999, mrp: 3590, img: "https://images.unsplash.com/photo-1564257631407-4deb129f0427?auto=format&fit=crop&w=800&q=80" },
  { cat: "Women's Fashion", sub: "Dresses", brand: "Zara", prefix: "Sleeveless Floral A-Line Summer Sundress", price: 2490, mrp: 4490, img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80" },

  // Extra Men's Apparel
  { cat: "Men's Fashion", sub: "Ethnic Wear", brand: "Manyavar", prefix: "Brocade Silk Embroidered Festive Nehru Bundi Jacket", price: 2699, mrp: 4999, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80" },
  { cat: "Men's Fashion", sub: "Shirts", brand: "Blackberrys", prefix: "Textured Pure Irish Linen Slim Fit Casual Shirt", price: 2299, mrp: 4595, img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80" },
  { cat: "Men's Fashion", sub: "Casual Wear", brand: "Mufti", prefix: "Stretch Cotton Cargo Joggers with Utility Pockets", price: 1799, mrp: 3299, img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80" },

  // Extra Kids
  { cat: "Kids", sub: "Boys Clothing", brand: "Allen Solly Junior", prefix: "Boys Smart Oxford Casual Shirt with Detachable Bowtie", price: 999, mrp: 1999, img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80" },
  { cat: "Kids", sub: "Girls Clothing", brand: "Global Desi Girl", prefix: "Girls Jaipuri Print Flared Peplum Kurta Sharara Set", price: 1499, mrp: 2999, img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80" },
  { cat: "Kids", sub: "Toys", brand: "Nerf", prefix: "Elite 2.0 Commander Motorized Blaster with 24 Darts", price: 1299, mrp: 2499, img: "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&w=800&q=80" }
];

// Generate total 105+ products by combining base items with patterned items
const allProducts = [...rawProducts];

let count = allProducts.length + 1;
for (const item of additionalTemplates) {
  const discountVal = Math.round(((item.mrp - item.price) / item.mrp) * 100);
  allProducts.push({
    sku: `SPH-${item.cat.substring(0, 3).toUpperCase()}-${String(count).padStart(3, '0')}`,
    title: `${item.brand} ${item.prefix}`,
    brand: item.brand,
    category: item.cat,
    subcategory: item.sub,
    description: `Official ${item.brand} original collection product with verified manufacturer warranty, premium grade craftsmanship, and 7 days easy return support.`,
    price: item.price,
    mrp: item.mrp,
    discount: discountVal,
    stock: Math.floor(Math.random() * 40) + 12,
    sizes: item.cat.includes("Shoes") ? ["UK 7", "UK 8", "UK 9", "UK 10"] : 
           item.cat.includes("Kids") ? ["2-3 Y", "4-5 Y", "6-7 Y", "8-9 Y"] : 
           item.cat.includes("Jewellery") || item.cat.includes("Bags") || item.cat.includes("Watches") || item.cat.includes("Electronics") || item.cat.includes("Beauty") || item.cat.includes("Home") ? ["Standard"] : ["S", "M", "L", "XL"],
    colors: ["Classic Black", "Royal Navy", "Rich Maroon", "Silver / Grey"],
    images: [item.img],
    specifications: {
      material: "Premium Quality Certified Fabric / Composite",
      weight: "450g",
      dimensions: "Standard Marketplace Specifications",
      occasion: "All Season Casual / Professional / Festive",
      careInstructions: "Refer to care label on packaging",
      warranty: "1 Year Brand Warranty",
      origin: "India"
    },
    rating: Number((4.1 + Math.random() * 0.8).toFixed(1)),
    numReviews: Math.floor(Math.random() * 250) + 30,
    isFeatured: Math.random() > 0.65,
    isDealOfTheDay: Math.random() > 0.8,
    tags: [item.sub.toLowerCase(), item.brand.toLowerCase(), item.cat.toLowerCase()]
  });
  count++;
}

// Coupons seed data
const couponsList = [
  {
    code: "WELCOME10",
    description: "Flat 10% discount on your first order",
    discountType: "percentage",
    discountValue: 10,
    minOrderValue: 499,
    maxDiscount: 500,
    usageLimit: 10000,
    usedCount: 142,
    isActive: true
  },
  {
    code: "FASHION15",
    description: "15% off on all Fashion, Apparel & Jewellery collections",
    discountType: "percentage",
    discountValue: 15,
    minOrderValue: 999,
    maxDiscount: 750,
    usageLimit: 5000,
    usedCount: 289,
    isActive: true
  },
  {
    code: "SAVE20",
    description: "Mega 20% discount on festive shopping over ₹1,999",
    discountType: "percentage",
    discountValue: 20,
    minOrderValue: 1999,
    maxDiscount: 1000,
    usageLimit: 2000,
    usedCount: 420,
    isActive: true
  },
  {
    code: "FREESHIP",
    description: "Free express shipping on orders over ₹499",
    discountType: "flat",
    discountValue: 99,
    minOrderValue: 499,
    maxDiscount: 99,
    usageLimit: 50000,
    usedCount: 1205,
    isActive: true
  }
];

module.exports = {
  categoriesList,
  allProducts,
  couponsList
};

export interface Artisan {
  id: string;
  name: string;
  age: number;
  craft: string;
  category: "weaving" | "pottery" | "metal" | "wood" | "painting";
  cluster: string;
  state: string;
  generation: string;
  phone: string;
  whatsapp: string;
  avatar: string;
  bannerImage: string;
  storyQuote: string;
  fullStory: string;
  giTag: string;
  rating: number;
  totalSales: number;
  fairPriceMultiplier: number; // e.g. 2.4x vs middleman price
  coopMember: string;
  voiceNoteUrl?: string;
  awards: string[];
}

export interface CraftProduct {
  id: string;
  artisanId: string;
  artisanName: string;
  cluster: string;
  title: string;
  category: "weaving" | "pottery" | "metal" | "wood" | "painting";
  craftTechnique: string;
  price: number;
  traderMarketPrice: number; // What middlemen sell it for
  costBreakdown: {
    rawMaterials: number;
    laborHours: number;
    hourlyWage: number;
    culturalHeritageMargin: number;
    packagingAndTransport: number;
  };
  minWholesalePrice: number;
  productionDays: number;
  maxMonthlyCapacity: number;
  images: string[];
  description: string;
  dimensions: string;
  materials: string[];
  careInstructions: string;
  inStock: number;
  provenanceHash: string;
  verifiedGi: boolean;
  craftPointsAwarded: number;
  storySnippet: string;
  approvalStatus: "approved" | "pending_whatsapp" | "draft";
}

export const ARTISANS: Artisan[] = [
  {
    id: "art-001",
    name: "Devji Kaka Vankar",
    age: 58,
    craft: "Kutch Bhujodi Weaving",
    category: "weaving",
    cluster: "Bhujodi Village, Kutch",
    state: "Gujarat",
    generation: "7th Generation Weaver",
    phone: "+91 98250 41239",
    whatsapp: "+91 98250 41239",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "Every warp thread is a prayer for rain; every weft is the rhythm of our ancestors' songs.",
    fullStory: "Devji learned pit-loom weaving at age twelve under his grandfather's watchful eyes. Using organic desi Kala cotton and indigenous sheep wool dyed with natural indigo and madder root, he weaves intricate extra-weft geometric motifs that depict desert wildlife and water reservoirs.",
    giTag: "GI-GUJ-2013-KUTCH-WEAVING",
    rating: 4.9,
    totalSales: 342,
    fairPriceMultiplier: 2.8,
    coopMember: "Khamir Artisan Collective",
    awards: ["National Handicrafts Master Award 2018", "UNESCO Craft Seal 2021"]
  },
  {
    id: "art-002",
    name: "Leela Bai Kumhar",
    age: 49,
    craft: "Jaipur Traditional Blue Pottery",
    category: "pottery",
    cluster: "Kot Jewar, Jaipur",
    state: "Rajasthan",
    generation: "4th Generation Ceramist",
    phone: "+91 94140 88214",
    whatsapp: "+91 94140 88214",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "We don't use clay from the river. Our body is ground quartz, glass, fuller's earth and gum.",
    fullStory: "Unlike conventional terracotta, Jaipur Blue Pottery uses an Egyptian faience dough composed of quartz powder, recycled scrap glass, Multani mitti, and natural Katira gum. Fired once at precise low temperatures, Leela hand-brushes cobalt blue and turquoise motifs inspired by Persian garden birds and Persian lotus petals.",
    giTag: "GI-RAJ-2008-BLUE-POTTERY",
    rating: 4.8,
    totalSales: 512,
    fairPriceMultiplier: 2.5,
    coopMember: "Rajasthan Hastshilp Samiti",
    awards: ["State Craft Excellence Trophy 2019"]
  },
  {
    id: "art-003",
    name: "Budhram Muria",
    age: 52,
    craft: "Bastar Dhokra Bell-Metal Casting",
    category: "metal",
    cluster: "Kondagaon, Bastar",
    state: "Chhattisgarh",
    generation: "Ancient Lost-Wax Tribal Lineage",
    phone: "+91 91790 33810",
    whatsapp: "+91 91790 33810",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1569074187119-c87815b476da?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "No two Dhokra figures can ever be identical. When the bronze pours in, the beeswax wax model perishes forever.",
    fullStory: "Employing the 4,000-year-old lost-wax technique dating back to the Dancing Girl of Mohenjo-Daro, Budhram builds clay cores enveloped in fine beeswax filaments before encasing them in river mud and pouring molten bell-metal over a subterranean coal pit.",
    giTag: "GI-CHH-2008-BASTAR-DHOKRA",
    rating: 4.95,
    totalSales: 219,
    fairPriceMultiplier: 3.1,
    coopMember: "Bastar Tribal Crafts Federation",
    awards: ["Shilp Guru Nominee 2024", "National Merit Certificate 2015"]
  },
  {
    id: "art-004",
    name: "Syed Nooruddin",
    age: 44,
    craft: "Channapatna Lacquer Woodcraft",
    category: "wood",
    cluster: "Toy Town, Ramanagara",
    state: "Karnataka",
    generation: "5th Generation Lathe Master",
    phone: "+91 98450 67312",
    whatsapp: "+91 98450 67312",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "We color with natural turmeric, kumkum and acacia gum while the wood spins hot on the lathe.",
    fullStory: "Tracing its origin to Tipu Sultan's invite to Persian artisans, Channapatna toycraft uses seasoned Ivory Wood (Wrightia tinctoria). Syed shapes each curved bead on high-speed foot-powered and electric lathes, sealing the surfaces with non-toxic vegetal vegetable dyes mixed with melted shellac.",
    giTag: "GI-KAR-2006-CHANNAPATNA-TOYS",
    rating: 4.85,
    totalSales: 680,
    fairPriceMultiplier: 2.3,
    coopMember: "Channapatna Handicrafts Cooperative Society",
    awards: ["Export Excellence Council 2022"]
  },
  {
    id: "art-005",
    name: "Mahasundari Devi Jha",
    age: 63,
    craft: "Madhubani Kachni & Bharni Painting",
    category: "painting",
    cluster: "Ranti, Madhubani",
    state: "Bihar",
    generation: "Generational Mithila Matriarch",
    phone: "+91 94310 55198",
    whatsapp: "+91 94310 55198",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "The bamboo nib and cotton swab remember stories when human tongues forget them.",
    fullStory: "Inherited from courtyard ritual traditions on handmade cow-dung washed paper, Mahasundari paints mythic epics, Kohbar wedding emblems, and sacred flora. Colors are extracted from crushed aparajita petals, turmeric, soot, and peepal bark without chemical binders.",
    giTag: "GI-BIH-2007-MADHUBANI-PAINTING",
    rating: 4.98,
    totalSales: 184,
    fairPriceMultiplier: 3.4,
    coopMember: "Mithila Gramin Vikas Mandal",
    awards: ["Padma Shri Nominee", "State Merit Award 2012"]
  },
  {
    id: "art-006",
    name: "Ghulam Hassan Mir",
    age: 62,
    craft: "Kashmiri Pashmina Kani Weaving",
    category: "weaving",
    cluster: "Kanihama, Budgam",
    state: "Jammu & Kashmir",
    generation: "6th Generation Kani Master",
    phone: "+91 94190 28172",
    whatsapp: "+91 94190 28172",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "Kani weaving is visual poetry written with wooden needles instead of ink.",
    fullStory: "Ghulam Hassan learned Kani weaving from his father in Kanihama. Using eyeless wooden tujis shuttles, he works line by line decoding musical weaver chants that specify every color change in fine cashmere.",
    giTag: "GI-J&K-2008-KASHMIR-PASHMINA",
    rating: 4.95,
    totalSales: 210,
    fairPriceMultiplier: 3.2,
    coopMember: "Kanihama Kani Shawl Bunkar Samiti",
    awards: ["National Master Craftsperson Award 2016", "Sant Kabir Award 2020"]
  },
  {
    id: "art-007",
    name: "Meenakshi Sundaram Sthapathi",
    age: 55,
    craft: "Thanjavur Sacred Gold Foil Painting",
    category: "painting",
    cluster: "Thanjavur, Tamil Nadu",
    state: "Tamil Nadu",
    generation: "5th Generation Temple Artist",
    phone: "+91 98424 11290",
    whatsapp: "+91 98424 11290",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "Gold doesn't age; sacred art keeps temple sanctity alive in every home.",
    fullStory: "Meenakshi shapes limestone gesso paste into high-relief icons on seasoned country teak planks before layering pure 22-carat gold leaf and Jaipur uncut gems.",
    giTag: "GI-TN-2007-THANJAVUR-PAINTINGS",
    rating: 4.92,
    totalSales: 340,
    fairPriceMultiplier: 2.9,
    coopMember: "Thanjavur Traditional Arts Guild",
    awards: ["Tamil Nadu State Lalit Kala Akademi Honoree 2019"]
  },
  {
    id: "art-008",
    name: "Chintala Narasimha",
    age: 51,
    craft: "Pochampally Double-Ikat Silk Weaving",
    category: "weaving",
    cluster: "Bhoodan Pochampally, Telangana",
    state: "Telangana",
    generation: "4th Generation Ikat Weaver",
    phone: "+91 99890 33412",
    whatsapp: "+91 99890 33412",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "In double-ikat, every yarn is counted and tied before the loom even starts.",
    fullStory: "Narasimha is a mathematical weaver. His loom translates intricate geometric tie-dye grids into seamless silk sarees where warp and weft meet at zero deviation.",
    giTag: "GI-TS-2005-POCHAMPALLY-IKAT",
    rating: 4.88,
    totalSales: 480,
    fairPriceMultiplier: 2.7,
    coopMember: "Pochampally Handloom Weavers Cooperative",
    awards: ["National Merit Certificate 2017"]
  },
  {
    id: "art-009",
    name: "Mohammed Rauf",
    age: 56,
    craft: "Bidriware Silver Inlay Metalcraft",
    category: "metal",
    cluster: "Old City, Bidar, Karnataka",
    state: "Karnataka",
    generation: "5th Generation Bidri Ustād",
    phone: "+91 98860 77192",
    whatsapp: "+91 98860 77192",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "Bidar fort clay has memory; it turns dark like twilight while silver shines like the morning star.",
    fullStory: "Practicing the 500-year-old royal metal craft, Rauf chisels floral vine groves into zinc-copper vessels, hammers in pure silver wire, and oxidizes the body using aged fortress soil.",
    giTag: "GI-KAR-2006-BIDRIWARE",
    rating: 4.93,
    totalSales: 290,
    fairPriceMultiplier: 3.0,
    coopMember: "Bidar Craft Artisans Welfare Society",
    awards: ["Shilp Guru Nominee", "State Master Craftsman Award"]
  },
  {
    id: "art-010",
    name: "Shivarajappa Badiger",
    age: 59,
    craft: "Mysore Rosewood Inlay & Marquetry",
    category: "wood",
    cluster: "Mandi Mohalla, Mysore, Karnataka",
    state: "Karnataka",
    generation: "6th Generation Wood Inlayer",
    phone: "+91 94480 55120",
    whatsapp: "+91 94480 55120",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "No paints or stains—the colors you see are the natural shades of Indian timber.",
    fullStory: "Shivarajappa cuts intricate historical landscapes using tiny fret-saws and chisels, inlaying over 50 varieties of seasoned woods into dark Indian rosewood.",
    giTag: "GI-KAR-2005-MYSORE-ROSEWOOD-INLAY",
    rating: 4.87,
    totalSales: 410,
    fairPriceMultiplier: 2.6,
    coopMember: "Mysore District Handicrafts Association",
    awards: ["Kamaladevi Chattopadhyay Award 2015"]
  },
  {
    id: "art-011",
    name: "Janardhanan Achari",
    age: 67,
    craft: "Aranmula Metallurgical Metal Mirror",
    category: "metal",
    cluster: "Aranmula, Pathanamthitta, Kerala",
    state: "Kerala",
    generation: "Hereditary Temple Metallurgist",
    phone: "+91 94470 66109",
    whatsapp: "+91 94470 66109",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "A glass mirror reflects an illusion; our metal mirror reflects truth without refraction.",
    fullStory: "One of only a handful of master metallurgists alive with the secret copper-tin alloy formulation that creates front-surface reflection without glass.",
    giTag: "GI-KER-2005-ARANMULA-KANNADI",
    rating: 4.99,
    totalSales: 160,
    fairPriceMultiplier: 3.5,
    coopMember: "Viswabrahmana Metal Mirror Trust",
    awards: ["National Master Craftsman Award", "Kerala State Folklore Fellowship"]
  },
  {
    id: "art-012",
    name: "Harpreet Kaur",
    age: 44,
    craft: "Patiala Phulkari Silk Embroidery",
    category: "weaving",
    cluster: "Patiala & Nabha, Punjab",
    state: "Punjab",
    generation: "3rd Generation Needlework Artist",
    phone: "+91 98150 77411",
    whatsapp: "+91 98150 77411",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "Phulkari is embroidered from behind—you trust your fingers and your heart without seeing the front until it's done.",
    fullStory: "Harpreet leads a self-help cooperative of 65 rural women in Nabha, embroidering untwisted mulberry floss silk (pat) into heirloom geometric Bagh shawls.",
    giTag: "GI-PB-2010-PHULKARI",
    rating: 4.89,
    totalSales: 520,
    fairPriceMultiplier: 2.8,
    coopMember: "Punjab Rural Women Crafts Cooperative",
    awards: ["State Handicrafts Excellence 2021"]
  },
  {
    id: "art-013",
    name: "Bipul Kumbhakar",
    age: 52,
    craft: "Bankura Terracotta Sacred Horse Craft",
    category: "pottery",
    cluster: "Panchmura, Bankura, West Bengal",
    state: "West Bengal",
    generation: "5th Generation Potter",
    phone: "+91 94340 88201",
    whatsapp: "+91 94340 88201",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "Clay from the Gandheswari riverbed breathes inside the open kiln.",
    fullStory: "Bipul turns hollow clay segments on hand-turned wheels, assembling iconic elongated-neck Bankura horses offered to rural forest deities.",
    giTag: "GI-WB-2018-BANKURA-PANCHMURA-TERRACOTTA",
    rating: 4.86,
    totalSales: 630,
    fairPriceMultiplier: 2.4,
    coopMember: "Panchmura Mritshilpi Samiti",
    awards: ["West Bengal Banga Bhushan Craft Honoree"]
  },
  {
    id: "art-014",
    name: "Ramavatar Prajapati",
    age: 48,
    craft: "Khurja Stoneware & High-Fire Ceramics",
    category: "pottery",
    cluster: "Khurja Ceramic Hub, Uttar Pradesh",
    state: "Uttar Pradesh",
    generation: "4th Generation Ceramist",
    phone: "+91 94120 44109",
    whatsapp: "+91 94120 44109",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "Stoneware at 1200 degrees vitrifies into stone; our glazes never leach or peel.",
    fullStory: "Ramavatar hand-punctures floral motifs into leather-hard stoneware planters and fires them in solar-assisted gas kilns with lead-free earth glazes.",
    giTag: "GI-UP-2014-KHURJA-POTTERY",
    rating: 4.82,
    totalSales: 710,
    fairPriceMultiplier: 2.3,
    coopMember: "Khurja Ceramic Manufacturers Guild",
    awards: ["UP Export Promotion Council Merit Award"]
  },
  {
    id: "art-015",
    name: "Rabinarayan Sahu",
    age: 57,
    craft: "Raghurajpur Palm Leaf Tala Pattachitra",
    category: "painting",
    cluster: "Heritage Village Raghurajpur, Odisha",
    state: "Odisha",
    generation: "Generational Chitrakar",
    phone: "+91 94370 55192",
    whatsapp: "+91 94370 55192",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "One slip of the iron stylus ruins two months of curing; patience is our only color.",
    fullStory: "In the artisan heritage village of Raghurajpur, Rabinarayan cures palm leaves for ninety days before engraving epic mythology with needle-sharp iron lekhani styluses.",
    giTag: "GI-OD-2008-ODISHA-PATTACHITRA",
    rating: 4.96,
    totalSales: 380,
    fairPriceMultiplier: 3.1,
    coopMember: "Raghurajpur Heritage Chitrakar Samiti",
    awards: ["National Award for Master Craftsperson 2014"]
  },
  {
    id: "art-016",
    name: "Kanti Mistri",
    age: 53,
    craft: "Sankheda Tin-Foil Lacquered Teakwood",
    category: "wood",
    cluster: "Sankheda, Chhota Udaipur, Gujarat",
    state: "Gujarat",
    generation: "4th Generation Woodturner",
    phone: "+91 98250 99182",
    whatsapp: "+91 98250 99182",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    bannerImage: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
    storyQuote: "Tin leaf and agate stone give our furniture a glow that lasts for fifty years.",
    fullStory: "Kanti shapes teakwood on lathes and presses thin tin-foil leaves with agate stones, finishing with clear lacquer scented with herbal kewda water.",
    giTag: "GI-GUJ-2007-SANKHEDA-FURNITURE",
    rating: 4.85,
    totalSales: 440,
    fairPriceMultiplier: 2.5,
    coopMember: "Sankheda Kharadi Kamgar Mandal",
    awards: ["Gujarat State Handicrafts Award"]
  }
];

export const PRODUCTS: CraftProduct[] = [
  {
    id: "prod-001",
    artisanId: "art-001",
    artisanName: "Devji Kaka Vankar",
    cluster: "Bhujodi Village, Kutch",
    title: "Hand-Spun Kala Cotton Bhujodi Stole with Indigo Extra-Weft",
    category: "weaving",
    craftTechnique: "Pit-Loom Extra-Weft Motif Interlocking",
    price: 3450,
    traderMarketPrice: 7800,
    costBreakdown: {
      rawMaterials: 950,
      laborHours: 28,
      hourlyWage: 65,
      culturalHeritageMargin: 400,
      packagingAndTransport: 280
    },
    minWholesalePrice: 2400,
    productionDays: 4,
    maxMonthlyCapacity: 18,
    images: [
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Woven entirely on traditional wooden pit-looms using rainwater-fed indigenous Kala Cotton from Kutch. Dyed with genuine cold-vat natural Indigo and lac. The geometric motifs symbolize the water canals of the Rann.",
    dimensions: "200 cm x 70 cm",
    materials: ["100% Indigenous Kala Cotton", "Natural Indigo Plant Extract", "Alum Mordant"],
    careInstructions: "Gentle hand wash in cold water with mild reetha (soapnut) liquid. Dry in shade.",
    inStock: 6,
    provenanceHash: "SPIRIT-BHUJ-KALA-88392-A1",
    verifiedGi: true,
    craftPointsAwarded: 340,
    storySnippet: "Each tassel is rolled and knotted by hand by Devji's daughter-in-law, keeping three generations sustained at one loom.",
    approvalStatus: "approved"
  },
  {
    id: "prod-002",
    artisanId: "art-002",
    artisanName: "Leela Bai Kumhar",
    cluster: "Kot Jewar, Jaipur",
    title: "Hand-Painted Turquoise & Cobalt Faience Vase (12-inch)",
    category: "pottery",
    craftTechnique: "Egyptian Faience Hand-Molding & Glazing",
    price: 1850,
    traderMarketPrice: 4200,
    costBreakdown: {
      rawMaterials: 420,
      laborHours: 14,
      hourlyWage: 65,
      culturalHeritageMargin: 350,
      packagingAndTransport: 170
    },
    minWholesalePrice: 1300,
    productionDays: 3,
    maxMonthlyCapacity: 45,
    images: [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Authentic Jaipur Blue Pottery vase shaped from ground quartz stone without clay. Hand-painted using squirrel hair brushes with cobalt oxide and copper oxide glazes.",
    dimensions: "Height: 30 cm | Diameter: 14 cm | Weight: 1.2 kg",
    materials: ["Quartz Powder", "Scrap Glass Cullet", "Fuller's Earth", "Cobalt & Copper Glaze"],
    careInstructions: "Wipe with damp cloth. Decorative interior use; not suitable for holding hot standing liquids.",
    inStock: 12,
    provenanceHash: "SPIRIT-JAIP-BLUE-44102-L2",
    verifiedGi: true,
    craftPointsAwarded: 180,
    storySnippet: "Crafted in Leela's sunlit courtyard where quartz powder is sifted three times through muslin cloth.",
    approvalStatus: "approved"
  },
  {
    id: "prod-003",
    artisanId: "art-003",
    artisanName: "Budhram Muria",
    cluster: "Kondagaon, Bastar",
    title: "Ancestral Bison Horn Dancer - Bastar Lost-Wax Bronze Figurine",
    category: "metal",
    craftTechnique: "Cire Perdue (Lost-Wax) Non-Ferrous Metal Casting",
    price: 4200,
    traderMarketPrice: 9500,
    costBreakdown: {
      rawMaterials: 1100,
      laborHours: 36,
      hourlyWage: 70,
      culturalHeritageMargin: 500,
      packagingAndTransport: 250
    },
    minWholesalePrice: 3100,
    productionDays: 7,
    maxMonthlyCapacity: 8,
    images: [
      "https://images.unsplash.com/photo-1569074187119-c87815b476da?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Solid bell-metal cast sculpture depicting the ceremonial Maria Gond Bison Horn dancer. The spiral details and crown are threaded with hand-spun wax filaments before fiery mold destruction.",
    dimensions: "Height: 28 cm | Width: 12 cm | Weight: 2.1 kg",
    materials: ["Recycled Brass & Copper Alloy", "Pure Wild Beeswax", "Bastar Red Anthill Clay"],
    careInstructions: "Dust regularly with soft dry brush. Apply a drop of mustard oil twice a year to preserve antique patina.",
    inStock: 4,
    provenanceHash: "SPIRIT-BAST-DHOK-77192-B3",
    verifiedGi: true,
    craftPointsAwarded: 420,
    storySnippet: "Budhram conducts an earth-blessing ceremony before cracking open each clay mold, freeing the trapped bronze spirit.",
    approvalStatus: "approved"
  },
  {
    id: "prod-004",
    artisanId: "art-004",
    artisanName: "Syed Nooruddin",
    cluster: "Toy Town, Ramanagara",
    title: "Lacquer Hand-Turned Balancing Acrobat Toy Set (Non-Toxic)",
    category: "wood",
    craftTechnique: "Lathe Woodturning & Heat-Friction Lac Coloring",
    price: 980,
    traderMarketPrice: 2200,
    costBreakdown: {
      rawMaterials: 220,
      laborHours: 6,
      hourlyWage: 65,
      culturalHeritageMargin: 200,
      packagingAndTransport: 170
    },
    minWholesalePrice: 650,
    productionDays: 1,
    maxMonthlyCapacity: 120,
    images: [
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Child-safe kinetic acrobat balancing set. Made from lightweight seasoned Hale wood (Wrightia tinctoria), colored using natural turmeric and indigo lac sticks polished with agave cactus leaves.",
    dimensions: "Base: 18 cm x 6 cm | Acrobat: 12 cm tall",
    materials: ["Seasoned Hale Wood", "Natural Shellac", "Vegetable Turmeric & Lac Dye"],
    careInstructions: "Do not soak in water. Wipe with dry soft cloth. Keep away from direct heaters.",
    inStock: 24,
    provenanceHash: "SPIRIT-CHAN-WOOD-22910-S4",
    verifiedGi: true,
    craftPointsAwarded: 100,
    storySnippet: "Syed's family has practiced woodturning since Tipu Sultan established the Channapatna guild over 200 years ago.",
    approvalStatus: "approved"
  },
  {
    id: "prod-005",
    artisanId: "art-005",
    artisanName: "Mahasundari Devi Jha",
    cluster: "Ranti, Madhubani",
    title: "Tree of Life & Birds of Mithila - Fine Kachni Pen Painting",
    category: "painting",
    craftTechnique: "Freehand Fine-Line Kachni Technique on Handmade Paper",
    price: 5200,
    traderMarketPrice: 12500,
    costBreakdown: {
      rawMaterials: 600,
      laborHours: 42,
      hourlyWage: 80,
      culturalHeritageMargin: 1100,
      packagingAndTransport: 300
    },
    minWholesalePrice: 3800,
    productionDays: 8,
    maxMonthlyCapacity: 6,
    images: [
      "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Original fine-line monochrome Kachni artwork celebrating the sacred Kadamba tree and peacocks. Rendered entirely with hand-whittled bamboo twigs and organic soot black ink on archival cotton rag paper.",
    dimensions: "56 cm x 76 cm (Unframed Sheet)",
    materials: ["Handmade Rag Paper", "Lamp Soot Carbon Pigment", "Bamboo Twig Pens"],
    careInstructions: "Frame under anti-reflective UV glass. Keep away from humid bathrooms or direct sunlight.",
    inStock: 3,
    provenanceHash: "SPIRIT-MADH-KACH-99120-M5",
    verifiedGi: true,
    craftPointsAwarded: 520,
    storySnippet: "Painted during the auspicious dawn hours while Mahasundari recites Maithili marriage chants.",
    approvalStatus: "approved"
  },
  {
    id: "prod-006",
    artisanId: "art-006",
    artisanName: "Ghulam Hassan Mir",
    cluster: "Kanihama, Budgam",
    title: "Pashmina Kani Hand-Woven Needlework Stole with Chinar Motifs",
    category: "weaving",
    craftTechnique: "Traditional Kani Twig Shuttle Weaving (Tujis)",
    price: 12500,
    traderMarketPrice: 28000,
    costBreakdown: {
      rawMaterials: 3800,
      laborHours: 72,
      hourlyWage: 95,
      culturalHeritageMargin: 1200,
      packagingAndTransport: 660
    },
    minWholesalePrice: 9500,
    productionDays: 14,
    maxMonthlyCapacity: 4,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Pure Changthangi cashmere hand-spun into yarn so delicate it floats. Handwoven on wood looms using 'tujis' (eyeless wooden shuttles) following coded weave talim scripts preserved over 600 years in Kashmir.",
    dimensions: "200 cm x 75 cm | 165 grams",
    materials: ["100% Grade-A Ladakhi Pashmina Cashmere", "Natural Saffron & Walnut Husk Dyes"],
    careInstructions: "Strictly dry clean only. Store wrapped in pure unbleached muslin with cedar chips.",
    inStock: 3,
    provenanceHash: "SPIRIT-KASH-KANI-77491-G6",
    verifiedGi: true,
    craftPointsAwarded: 950,
    storySnippet: "Ghulam Hassan's loom sits overlooking snowcapped Pir Panjal peaks where each motif line is sung from memory.",
    approvalStatus: "approved"
  },
  {
    id: "prod-007",
    artisanId: "art-007",
    artisanName: "Meenakshi Sundaram Sthapathi",
    cluster: "Thanjavur, Tamil Nadu",
    title: "Tanjore 22K Gold Foil Sacred Kamadhenu Icon on Teak Plank",
    category: "painting",
    craftTechnique: "Gesso Relief Work with 22K Gold Leaf Gilding",
    price: 8400,
    traderMarketPrice: 19500,
    costBreakdown: {
      rawMaterials: 2800,
      laborHours: 48,
      hourlyWage: 85,
      culturalHeritageMargin: 1100,
      packagingAndTransport: 420
    },
    minWholesalePrice: 6200,
    productionDays: 10,
    maxMonthlyCapacity: 5,
    images: [
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Handcrafted sacred art created on unblemished seasoned country teakwood. Limestone gesso paste creates three-dimensional relief, overlaid with pure 22-carat gold foil and semi-precious Jaipur uncut stones.",
    dimensions: "38 cm x 30 cm x 4 cm | 2.4 kg",
    materials: ["22-Carat Certified Gold Foil Leaf", "Uncut Semi-Precious Stones", "Teak Wood Board", "Tamarind Seed Gum"],
    careInstructions: "Dust gently with dry microfiber cloth. Avoid exposure to smoke or direct moisture.",
    inStock: 5,
    provenanceHash: "SPIRIT-THAN-GOLD-55319-M7",
    verifiedGi: true,
    craftPointsAwarded: 740,
    storySnippet: "Meenakshi applies the delicate gold leaves with natural gum distilled from boiled tamarind seeds.",
    approvalStatus: "approved"
  },
  {
    id: "prod-008",
    artisanId: "art-008",
    artisanName: "Chintala Narasimha",
    cluster: "Bhoodan Pochampally, Telangana",
    title: "Pochampally Ikat Double-Weave Mulberry Silk Saree",
    category: "weaving",
    craftTechnique: "Pagdu Bandhu Tie-and-Dye Geometric Interlock",
    price: 7600,
    traderMarketPrice: 16800,
    costBreakdown: {
      rawMaterials: 2600,
      laborHours: 54,
      hourlyWage: 70,
      culturalHeritageMargin: 850,
      packagingAndTransport: 370
    },
    minWholesalePrice: 5800,
    productionDays: 7,
    maxMonthlyCapacity: 10,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "World-renowned double-ikat where both warp and weft silk yarns are mathematically calculated, tied, and dyed prior to weaving. Features razor-sharp chevron motifs that align precisely with zero bleeding.",
    dimensions: "6.2 meters with running blouse piece | 580 grams",
    materials: ["Pure Bangalore Mulberry Silk (100% Silk Mark)", "Eco-friendly Azo-Free Dyes"],
    careInstructions: "Dry clean recommended for first two washes to maintain lustrous silk sheen.",
    inStock: 7,
    provenanceHash: "SPIRIT-POCH-IKAT-33108-C8",
    verifiedGi: true,
    craftPointsAwarded: 620,
    storySnippet: "Narasimha’s family counts 12,000 tie-points per saree on wooden frames in Pochampally.",
    approvalStatus: "approved"
  },
  {
    id: "prod-009",
    artisanId: "art-009",
    artisanName: "Mohammed Rauf",
    cluster: "Old City, Bidar, Karnataka",
    title: "Bidriware Pure Silver-Inlaid Aftaba & Floral Surahi",
    category: "metal",
    craftTechnique: "Tarkashi Pure Silver Wire Inlay & Soil Oxidation",
    price: 5800,
    traderMarketPrice: 13200,
    costBreakdown: {
      rawMaterials: 1750,
      laborHours: 38,
      hourlyWage: 75,
      culturalHeritageMargin: 800,
      packagingAndTransport: 400
    },
    minWholesalePrice: 4400,
    productionDays: 6,
    maxMonthlyCapacity: 12,
    images: [
      "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A 500-year-old royal metallurgic alchemy. Zinc and copper cast base etched with fine chisels, embedded with pure 99.9% silver wire in arabesque paisley motifs, then blackened using aged Bidar Fort soil.",
    dimensions: "Height: 26 cm | Diameter: 12 cm | Weight: 980 grams",
    materials: ["Zinc-Copper Alloy (16:1 ratio)", "99.9% Pure Silver Wire", "Bidar Fort Soil Clay"],
    careInstructions: "Wipe with soft cloth. Occasionally polish silver inlay with a drop of coconut oil.",
    inStock: 8,
    provenanceHash: "SPIRIT-BIDR-SLVR-12093-R9",
    verifiedGi: true,
    craftPointsAwarded: 580,
    storySnippet: "Bidar soil contains unique nitrates from centuries past that turns zinc matte black while silver shines.",
    approvalStatus: "approved"
  },
  {
    id: "prod-010",
    artisanId: "art-010",
    artisanName: "Shivarajappa Badiger",
    cluster: "Mandi Mohalla, Mysore, Karnataka",
    title: "Mysore Rosewood & Sandalwood Marquetry Jewel Chest",
    category: "wood",
    craftTechnique: "Micro-Chisel Geometric Wood Inlay (Pachikari)",
    price: 4650,
    traderMarketPrice: 10400,
    costBreakdown: {
      rawMaterials: 1300,
      laborHours: 32,
      hourlyWage: 75,
      culturalHeritageMargin: 700,
      packagingAndTransport: 250
    },
    minWholesalePrice: 3500,
    productionDays: 5,
    maxMonthlyCapacity: 15,
    images: [
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Fine keepsake casket hand-carved from seasoned Dalbergia latifolia (Indian Rosewood). The lid features an inlaid tableau of an elephant royal procession constructed from naturally hued woods with velvet interior.",
    dimensions: "24 cm x 16 cm x 10 cm | Weight: 1.1 kg",
    materials: ["Aged Indian Rosewood", "Fragrant Sandalwood Inserts", "Brass Hinges & Felt Lining"],
    careInstructions: "Keep in dry atmosphere. Polish lightly with beeswax once a year.",
    inStock: 11,
    provenanceHash: "SPIRIT-MYSO-ROSE-66291-S10",
    verifiedGi: true,
    craftPointsAwarded: 460,
    storySnippet: "Shivarajappa fits 64 individual pieces of wood into the lid without a single drop of synthetic adhesive.",
    approvalStatus: "approved"
  },
  {
    id: "prod-011",
    artisanId: "art-011",
    artisanName: "Janardhanan Achari",
    cluster: "Aranmula, Pathanamthitta, Kerala",
    title: "Aranmula Kannadi Hand-Cast Front-Surface Metal Mirror (Oval)",
    category: "metal",
    craftTechnique: "Secret Metallurgical Speculum Alloy Hand-Polishing",
    price: 9200,
    traderMarketPrice: 21000,
    costBreakdown: {
      rawMaterials: 2400,
      laborHours: 64,
      hourlyWage: 85,
      culturalHeritageMargin: 1400,
      packagingAndTransport: 560
    },
    minWholesalePrice: 7100,
    productionDays: 12,
    maxMonthlyCapacity: 6,
    images: [
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1569074187119-c87815b476da?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A wonder of metallurgy made nowhere else on Earth. Unlike glass mirrors that create secondary refraction, Aranmula Kannadi reflects light directly off its polished copper-tin speculum surface with zero distortion.",
    dimensions: "Overall: 24 cm x 14 cm | Mirror Disk: 9 cm diameter | 820g",
    materials: ["Copper-Tin Speculum Alloy", "Hand-Cast Brass Frame", "Velvet Protective Case"],
    careInstructions: "Wipe with special velvet cloth provided. Never touch the reflective metal surface with bare fingers.",
    inStock: 4,
    provenanceHash: "SPIRIT-ARAN-MIRR-88401-J11",
    verifiedGi: true,
    craftPointsAwarded: 880,
    storySnippet: "Only six Vishwakarma families know the secret metal ratio handed down by temple decree in the 18th century.",
    approvalStatus: "approved"
  },
  {
    id: "prod-012",
    artisanId: "art-012",
    artisanName: "Harpreet Kaur",
    cluster: "Patiala & Nabha, Punjab",
    title: "Phulkari Hand-Embroidered 'Resham Bagh' Chanderi Dupatta",
    category: "weaving",
    craftTechnique: "Counted Thread Darning Stitch with Untwisted Floss Silk",
    price: 4800,
    traderMarketPrice: 11000,
    costBreakdown: {
      rawMaterials: 1200,
      laborHours: 44,
      hourlyWage: 65,
      culturalHeritageMargin: 800,
      packagingAndTransport: 340
    },
    minWholesalePrice: 3600,
    productionDays: 9,
    maxMonthlyCapacity: 8,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An authentic 'Bagh' (flower garden) where every millimeter of cloth is embroidered with untwisted pat (floss silk). Woven entirely from the wrong side of the fabric by counting individual weave threads without drawing.",
    dimensions: "2.4 meters x 1.05 meters | 390 grams",
    materials: ["Pure Chanderi Silk-Cotton Base", "Untwisted Mulberry Floss Silk Yarn"],
    careInstructions: "Dry clean only. Iron on reverse using low temperature silk setting.",
    inStock: 6,
    provenanceHash: "SPIRIT-PUNJ-PHUL-39104-H12",
    verifiedGi: true,
    craftPointsAwarded: 480,
    storySnippet: "Embroidered during afternoon gatherings where village women sing Punjabi Heer verses between stitches.",
    approvalStatus: "approved"
  },
  {
    id: "prod-013",
    artisanId: "art-013",
    artisanName: "Bipul Kumbhakar",
    cluster: "Panchmura, Bankura, West Bengal",
    title: "Sacred Bankura Terracotta Votive Horses of Panchmura (Pair)",
    category: "pottery",
    craftTechnique: "Wheel-Thrown Segment Assembly & Open Wood-Fired Kiln",
    price: 2450,
    traderMarketPrice: 5600,
    costBreakdown: {
      rawMaterials: 450,
      laborHours: 20,
      hourlyWage: 65,
      culturalHeritageMargin: 450,
      packagingAndTransport: 250
    },
    minWholesalePrice: 1750,
    productionDays: 4,
    maxMonthlyCapacity: 20,
    images: [
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The iconic tall-eared votive terracotta horse pair of Panchmura. Each horse is hand-turned on wheels in separate hollow parts—neck, face, body, four legs—and joined seamlessly before being fired in open kilns.",
    dimensions: "Height: 38 cm each | Width: 14 cm | Pair Weight: 3.2 kg",
    materials: ["Alluvial Silt Clay from Dhaldanga", "Wild Straw & Rice Husk Temper", "Wood Ash"],
    careInstructions: "Indoor display. Dust with a soft bristled brush. Do not submerge in water.",
    inStock: 14,
    provenanceHash: "SPIRIT-BANK-TERR-77209-B13",
    verifiedGi: true,
    craftPointsAwarded: 240,
    storySnippet: "Bipul turns hollow clay cylinders on the hand-wheel and shapes the sharp ears that ward off bad spirits.",
    approvalStatus: "approved"
  },
  {
    id: "prod-014",
    artisanId: "art-014",
    artisanName: "Ramavatar Prajapati",
    cluster: "Khurja Ceramic Hub, Uttar Pradesh",
    title: "Khurja Hand-Pierced Ceramic Pierced Lantern & Studio Planter",
    category: "pottery",
    craftTechnique: "High-Fire Stoneware Piercing & Crackle Glaze",
    price: 1650,
    traderMarketPrice: 3800,
    costBreakdown: {
      rawMaterials: 340,
      laborHours: 12,
      hourlyWage: 65,
      culturalHeritageMargin: 300,
      packagingAndTransport: 230
    },
    minWholesalePrice: 1150,
    productionDays: 3,
    maxMonthlyCapacity: 40,
    images: [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Handcrafted stoneware lantern featuring 400+ hand-punched micro-apertures that project starlight shadow patterns when lit with a tea-light. High-fired to 1,220°C with lead-free olive and amber crackle glaze.",
    dimensions: "Height: 22 cm | Diameter: 16 cm | Weight: 1.4 kg",
    materials: ["Natural Khurja Fire Clay & Feldspar", "Lead-Free Food Safe Glaze"],
    careInstructions: "Wash with mild soapy water. Suitable for both indoor and balcony use.",
    inStock: 18,
    provenanceHash: "SPIRIT-KHUR-CERA-44182-R14",
    verifiedGi: true,
    craftPointsAwarded: 160,
    storySnippet: "Ramavatar punctures each geometric star by hand while the clay is leather-hard at 3 AM.",
    approvalStatus: "approved"
  },
  {
    id: "prod-015",
    artisanId: "art-015",
    artisanName: "Rabinarayan Sahu",
    cluster: "Heritage Village Raghurajpur, Odisha",
    title: "Pattachitra Palm Leaf Etched Scroll of Dashavatara (Tala Pattachitra)",
    category: "painting",
    craftTechnique: "Iron Stylus Etching on Cured Palm Fronds & Lampblack Rub",
    price: 3850,
    traderMarketPrice: 8900,
    costBreakdown: {
      rawMaterials: 550,
      laborHours: 32,
      hourlyWage: 75,
      culturalHeritageMargin: 700,
      packagingAndTransport: 200
    },
    minWholesalePrice: 2800,
    productionDays: 6,
    maxMonthlyCapacity: 12,
    images: [
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Seasoned Palmyra palm leaves stitched with thread, etched with razor-sharp iron styluses (lekhani) with sub-millimeter precision. Rubbed with soot from castor oil lamps to reveal the intricate Dashavatara panels.",
    dimensions: "Unfolded: 78 cm x 28 cm | Folds into compact palm manuscript",
    materials: ["Cured Seasoned Tala Palm Leaves", "Pure Vegetable Soot Carbon", "Cotton Cord Thread"],
    careInstructions: "Keep in dry parchment sleeve. Never expose to continuous humidity.",
    inStock: 9,
    provenanceHash: "SPIRIT-ODIS-PATT-66219-R15",
    verifiedGi: true,
    craftPointsAwarded: 380,
    storySnippet: "Rabinarayan boils palm leaves with turmeric for three months in Raghurajpur before engraving begins.",
    approvalStatus: "approved"
  },
  {
    id: "prod-016",
    artisanId: "art-016",
    artisanName: "Kanti Mistri",
    cluster: "Sankheda, Chhota Udaipur, Gujarat",
    title: "Sankheda Hand-Turned Teak Low Accent Stool with Tin-Foil Lacquer",
    category: "wood",
    craftTechnique: "Lathe Hand-Turning with Kalapatri Tin-Foil Leaf Polish",
    price: 2950,
    traderMarketPrice: 6800,
    costBreakdown: {
      rawMaterials: 750,
      laborHours: 22,
      hourlyWage: 70,
      culturalHeritageMargin: 500,
      packagingAndTransport: 360
    },
    minWholesalePrice: 2150,
    productionDays: 4,
    maxMonthlyCapacity: 16,
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Authentic royal Sankheda low stool constructed from seasoned teak wood. Decorated with kaleidoscopic floral rosettes made by rubbing tin-foil leaves with agate stones followed by transparent tinted lacquer coats.",
    dimensions: "Height: 32 cm | Seat Diameter: 36 cm | Weight: 2.8 kg",
    materials: ["Seasoned Gujarat Teak Wood", "Pure Kalapatri Tin Leaf", "Natural Lac Resin with Kewda Scent"],
    careInstructions: "Wipe with dry microfiber cloth. Avoid spirit or chemical cleaners.",
    inStock: 8,
    provenanceHash: "SPIRIT-SANK-WOOD-99182-K16",
    verifiedGi: true,
    craftPointsAwarded: 290,
    storySnippet: "Kanti rubs pure tin foil over the turned teak legs while the wood spins fast on the lathe.",
    approvalStatus: "approved"
  }
];

export const CRAFT_CLUSTERS = [
  {
    name: "Kutch Craft Corridor",
    state: "Gujarat",
    mainCraft: "Bhujodi Shawls, Ajrakh Blockprint, Rogan Art",
    activeArtisans: 1420,
    avgDirectMarginIncrease: "+185%",
    trendScore: 94,
    status: "Thriving",
    giProtected: true,
    urgentNeed: "Natural Indigo Supply Stabilization"
  },
  {
    name: "Jaipur Blue Pottery Guild",
    state: "Rajasthan",
    mainCraft: "Quartz Faience Ceramics & Architectural Tiles",
    activeArtisans: 680,
    avgDirectMarginIncrease: "+140%",
    trendScore: 89,
    status: "High Demand",
    giProtected: true,
    urgentNeed: "Low-carbon electric kiln co-op upgrades"
  },
  {
    name: "Bastar Tribal Bell-Metal",
    state: "Chhattisgarh",
    mainCraft: "Dhokra Lost-Wax Bronze Sculptures",
    activeArtisans: 490,
    avgDirectMarginIncrease: "+220%",
    trendScore: 91,
    status: "Vulnerable to Middlemen",
    giProtected: true,
    urgentNeed: "Fair scrap bronze pricing & direct export certification"
  },
  {
    name: "Channapatna Toy Cluster",
    state: "Karnataka",
    mainCraft: "Non-Toxic Lacquer Ivory Wood Turning",
    activeArtisans: 1150,
    avgDirectMarginIncrease: "+130%",
    trendScore: 86,
    status: "Expanding Retail",
    giProtected: true,
    urgentNeed: "Sustainable Wrightia tinctoria reforestation"
  },
  {
    name: "Mithila Painting Belt",
    state: "Bihar",
    mainCraft: "Madhubani Kachni, Bharni & Godna Paintings",
    activeArtisans: 2300,
    avgDirectMarginIncrease: "+260%",
    trendScore: 96,
    status: "Surging Global Interest",
    giProtected: true,
    urgentNeed: "Copyright protection & anti-counterfeiting seals"
  }
];

import category1 from "../assets/images/category/category_1.avif";
import category2 from "../assets/images/category/category_2.avif";
import category3 from "../assets/images/category/category_3.avif";
import category4 from "../assets/images/category/category_4.avif";
import category5 from "../assets/images/category/category_5.avif";
import category6 from "../assets/images/category/category_6.avif";
import category7 from "../assets/images/category/category_7.avif";
import category8 from "../assets/images/category/category_8.avif";
import category9 from "../assets/images/category/category_9.avif";
import category10 from "../assets/images/category/category_10.avif";
import category11 from "../assets/images/category/category_11.avif";
import category12 from "../assets/images/category/category_12.avif";




// ====== product images 
import phone1 from "../assets/images/product/phone1.avif";
import phone2 from "../assets/images/product/phone2.avif";
import phone3 from "../assets/images/product/phone3.avif";
import phone4 from "../assets/images/product/phone4.avif";
import laptop1 from "../assets/images/product/laptop1.avif";
import laptop2 from "../assets/images/product/laptop2.avif";
import laptop3 from "../assets/images/product/laptop3.avif";
import tablet1 from "../assets/images/product/tablet1.avif";
import tablet2 from "../assets/images/product/tablet2.avif";
import tv1 from "../assets/images/product/tv1.avif";
import tv2 from "../assets/images/product/tv2.avif";
import headphone1 from "../assets/images/product/headphone1.avif";
import headphone2 from "../assets/images/product/headphone2.avif";
import headphone3 from "../assets/images/product/headphone3.avif";
import earbud1 from "../assets/images/product/earbud1.avif";
import earbud2 from "../assets/images/product/earbud2.avif";
import watch1 from "../assets/images/product/watch1.avif";
import watch2 from "../assets/images/product/watch2.avif";
import watch3 from "../assets/images/product/watch3.avif";
import console1 from "../assets/images/product/console1.avif";
import console2 from "../assets/images/product/console2.avif";
import gaming1 from "../assets/images/product/gaming1.avif";
import gaming2 from "../assets/images/product/gaming2.avif";
import gaming3 from "../assets/images/product/gaming3.avif"; 
import camera1 from "../assets/images/product/camera1.avif";
import camera2 from "../assets/images/product/camera2.avif";
import speaker1 from "../assets/images/product/speaker1.avif";
import speaker2 from "../assets/images/product/speaker2.avif";
import acc1 from "../assets/images/product/acc1.avif";
import acc2 from "../assets/images/product/acc2.avif";



export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&auto=format&fit=crop&q=80";

export const categories = [
  {
    id: 1,
    name: "Smartphones",
    slug: "smartphones",
    description: "5G flagships & camera phones",
    count: 4,
    image: category1,
  },
  {
    id: 2,
    name: "Laptops",
    slug: "laptops",
    description: "Ultrabooks & pro workstations",
    count: 3,
    image:
      category2,
  },
  {
    id: 3,
    name: "Tablets",
    slug: "tablets",
    description: "Work & creative slates",
    count: 2,
    image:
      category3,
  },
  {
    id: 4,
    name: "Smart TVs",
    slug: "smart-tvs",
    description: "4K OLED & QLED displays",
    count: 2,
    image:
     category4,
  },
  {
    id: 5,
    name: "Headphones",
    slug: "headphones",
    description: "Active noise cancelling audio",
    count: 3,
    image: category5  },
  {
    id: 6,
    name: "Earbuds",
    slug: "earbuds",
    description: "True wireless everyday sound",
    count: 2,
    image:category6  },
  {
    id: 7,
    name: "Smartwatches",
    slug: "smartwatches",
    description: "AMOLED fitness & health trackers",
    count: 3,
    image:category7  },
  {
    id: 8,
    name: "Gaming Consoles",
    slug: "gaming-consoles",
    description: "Next-gen 4K gaming systems",
    count: 2,
    image:category8  },
  {
    id: 9,
    name: "Gaming Accessories",
    slug: "gaming-accessories",
    description: "Controllers, keyboards & gear",
    count: 3,
    image:category9  },
  {
    id: 10,
    name: "Cameras",
    slug: "cameras",
    description: "Mirrorless & creator kits",
    count: 2,
    image:category10  },
  {
    id: 11,
    name: "Speakers",
    slug: "speakers",
    description: "Portable & home wireless audio",
    count: 2,
    image:category11  },
  {
    id: 12,
    name: "Computer Accessories",
    slug: "computer-accessories",
    description: "Hubs, mice, docks & essentials",
    count: 2,
    image:category12  },
];

import appleLogo from "../assets/images/features/apple-logo.jpg";
import samsung from "../assets/images/features/samsung-logo.jpg";
import sony from "../assets/images/features/Sony-logo.png";
import dell from "../assets/images/features/Dell_Logo.png";
import Bose from "../assets/images/features/Bose-logo.png";
import Logitech from "../assets/images/features/Logitech-logo.png";
import Canon from "../assets/images/features/canon-logo.png";
import Nintendo from "../assets/images/features/Nintendo-Logo-1983.png";



export const featuredBrands = [
  { name: "Apple", tagline: "Ecosystem & Silicon", logo: appleLogo },
  { name: "Samsung", logo: samsung},
  { name: "Sony", logo: sony },
  { name: "Dell", logo: dell },
  { name: "Bose", logo: Bose },
  { name: "Logitech", logo: Logitech },
  { name: "Canon", logo: Canon },
  { name: "Nintendo", logo: Nintendo },
];




const IMG = {
  phone1,
  phone2,
  phone3,
  phone4,
  laptop1,
  laptop2,
  laptop3,
  tablet1,
  tablet2,
  tv1,
  tv2,
   headphone1,
  headphone2,
  headphone3,
  earbud1,
  earbud2,
  watch1,
  watch2,
  watch3,
  console1,
  console2,
  gaming1,
  gaming2,
  gaming3,
  camera1,
  camera2,
  speaker1,
  speaker2,
  acc1,
  acc2,
};

const rawProducts = [
  {
    id: 1,
    name: "Sony WH-1000XM5 Wireless ANC Headphones",
    brand: "Sony",
    category: "headphones",
    price: 24990,
    originalPrice: 34990,
    rating: 4.9,
    reviews: 342,
    image: IMG.headphone1,
    gallery: [IMG.headphone1, IMG.headphone2, IMG.headphone3],
    description:
      "Industry-leading active noise cancellation powered by dual processors and eight microphones for crystal-clear calls and studio-grade wireless audio.",
    specifications: {
      Driver: "30mm Precision Carbon Fiber",
      "Battery Life": "Up to 30 Hours (ANC On)",
      Connectivity: "Bluetooth 5.2, Multipoint, 3.5mm",
      Weight: "250g",
    },
    features: [
      "Dual-chip multi-microphone active noise cancellation",
      "3-minute quick charge delivers 3 hours of playback",
      "Speak-to-Chat auto pause and wear detection",
    ],
    colors: [
      { name: "Midnight Black", hex: "#111827" },
      { name: "Platinum Silver", hex: "#d1d5db" },
      { name: "Midnight Blue", hex: "#1e3a8a" },
    ],
    stock: 18,
    badge: "Bestseller",
    featured: true,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 2,
    name: "Apple Watch Series 10 GPS 45mm",
    brand: "Apple",
    category: "smartwatches",
    price: 41900,
    originalPrice: 46900,
    rating: 4.8,
    reviews: 215,
    image: IMG.watch1,
    gallery: [IMG.watch1, IMG.watch2, IMG.watch3],
    description:
      "Ultra-thin wide-angle OLED display with advanced health tracking, ECG, sleep apnea insights, and fast 30-minute charging.",
    specifications: {
      Display: "45mm Always-On Retina OLED",
      "Water Resistance": "50m Swimproof (WR50)",
      Sensors: "ECG, Heart Rate, Blood Oxygen, Temp",
      Battery: "Up to 36 Hours (Low Power Mode)",
    },
    features: [
      "Precision dual-frequency GPS for outdoor workouts",
      "Crash Detection and Emergency SOS",
      "Seamless iPhone notification and Apple Pay support",
    ],
    colors: [
      { name: "Jet Black", hex: "#0f172a" },
      { name: "Starlight", hex: "#e2e8f0" },
    ],
    stock: 14,
    badge: "New",
    featured: true,
    bestseller: true,
    newArrival: true,
  },
  {
    id: 3,
    name: "Canon EOS R50 Mirrorless 4K Camera Kit",
    brand: "Canon",
    category: "cameras",
    price: 64990,
    originalPrice: 75990,
    rating: 4.9,
    reviews: 128,
    image: IMG.camera1,
    gallery: [IMG.camera1, IMG.camera2, IMG.acc2],
    description:
      "Compact 24.2MP APS-C mirrorless camera built for creators, delivering oversampled 4K video and lightning-fast Dual Pixel CMOS AF II.",
    specifications: {
      Sensor: "24.2MP APS-C CMOS",
      Video: "4K UHD 30p (6K Oversampled)",
      Lens: "RF-S 18-45mm f/4.5-6.3 IS STM",
      Weight: "375g (Body with Battery)",
    },
    features: [
      "Subject-tracking autofocus for people, animals, and vehicles",
      "Vari-angle touchscreen LCD for vlogging",
      "Built-in Wi-Fi and Bluetooth instant transfer",
    ],
    colors: [{ name: "Graphite Black", hex: "#1e293b" }],
    stock: 7,
    badge: "Popular",
    featured: true,
    bestseller: false,
    newArrival: true,
  },
  {
    id: 4,
    name: "MacBook Pro 14 M4 Pro (16GB / 512GB)",
    brand: "Apple",
    category: "laptops",
    price: 159900,
    originalPrice: 174900,
    rating: 4.9,
    reviews: 194,
    image: IMG.laptop2,
    gallery: [IMG.laptop2, IMG.laptop1, IMG.laptop3],
    description:
      "Pro-level performance with Liquid Retina XDR display, 18-hour battery life, and whisper-quiet thermal architecture for creators and engineers.",
    specifications: {
      Processor: "Apple M4 Pro 12-Core CPU",
      Memory: "16GB Unified Memory",
      Storage: "512GB NVMe SSD",
      Display: "14.2-inch Liquid Retina XDR 120Hz",
    },
    features: [
      "Up to 1600 nits peak HDR brightness",
      "Three Thunderbolt 5 ports, HDMI, SDXC, MagSafe 3",
      "Studio-quality three-mic array and 6-speaker sound",
    ],
    colors: [
      { name: "Space Black", hex: "#0f172a" },
      { name: "Silver", hex: "#cbd5e1" },
    ],
    stock: 9,
    badge: "Bestseller",
    featured: true,
    bestseller: true,
    newArrival: true,
  },
  {
    id: 5,
    name: "iPhone 16 Pro 256GB Titanium",
    brand: "Apple",
    category: "smartphones",
    price: 119900,
    originalPrice: 129900,
    rating: 4.9,
    reviews: 412,
    image: IMG.phone2,
    gallery: [IMG.phone2, IMG.phone1, IMG.phone4],
    description:
      "Grade 5 titanium design with A18 Pro silicon, 48MP Fusion camera, Camera Control button, and 4K 120fps Dolby Vision video recording.",
    specifications: {
      Display: "6.3-inch Super Retina XDR 120Hz",
      Chipset: "A18 Pro 6-core GPU",
      Camera: "48MP Main + 48MP Ultra Wide + 5x Telephoto",
      Storage: "256GB",
    },
    features: [
      "Aerospace-grade titanium frame with Ceramic Shield",
      "USB-C with USB 3 10Gb/s pro transfer speeds",
      "All-day battery with MagSafe 25W wireless charging",
    ],
    colors: [
      { name: "Desert Titanium", hex: "#b48a64" },
      { name: "Black Titanium", hex: "#1e293b" },
      { name: "Natural Titanium", hex: "#94a3b8" },
    ],
    stock: 15,
    badge: "Bestseller",
    featured: true,
    bestseller: true,
    newArrival: true,
  },
  {
    id: 6,
    name: "Samsung Galaxy S25 Ultra 5G (256GB)",
    brand: "Samsung",
    category: "smartphones",
    price: 114999,
    originalPrice: 129999,
    rating: 4.8,
    reviews: 289,
    image: IMG.phone3,
    gallery: [IMG.phone3, IMG.phone1, IMG.phone2],
    description:
      "Flagship AI smartphone with built-in S Pen, 200MP pro-grade quad camera system, and anti-reflective Dynamic AMOLED 2X display.",
    specifications: {
      Display: "6.9-inch QHD+ Dynamic AMOLED 2X",
      Processor: "Snapdragon 8 Elite for Galaxy",
      Camera: "200MP Wide + 50MP Ultra Wide + 5x/3x Tele",
      Battery: "5000mAh with 45W Super Fast Charging",
    },
    features: [
      "Integrated S Pen with live translation and note assist",
      "Corning Gorilla Armor 2 anti-glare protection",
      "7 years of OS and security updates",
    ],
    colors: [
      { name: "Titanium Silverblue", hex: "#64748b" },
      { name: "Titanium Black", hex: "#0f172a" },
    ],
    stock: 11,
    badge: "Sale",
    featured: true,
    bestseller: true,
    newArrival: true,
  },
  {
    id: 7,
    name: "Dell XPS 15 OLED Creator Laptop",
    brand: "Dell",
    category: "laptops",
    price: 134990,
    originalPrice: 154990,
    rating: 4.7,
    reviews: 118,
    image: IMG.laptop1,
    gallery: [IMG.laptop1, IMG.laptop3, IMG.laptop2],
    description:
      "CNC-machined aluminum ultrabook featuring a 3.5K InfinityEdge OLED touchscreen and discrete RTX graphics for seamless editing.",
    specifications: {
      Processor: "Intel Core Ultra 7 155H",
      Graphics: "NVIDIA GeForce RTX 4060 8GB",
      Memory: "16GB DDR5 / 1TB NVMe SSD",
      Display: "15.6-inch 3.5K OLED Touch 100% DCI-P3",
    },
    features: [
      "Virtually borderless 4-sided InfinityEdge display",
      "Quad-speaker Waves Nx 3D audio",
      "Dual Thunderbolt 4 ports & full-size SD card reader",
    ],
    colors: [{ name: "Platinum Silver", hex: "#cbd5e1" }],
    stock: 6,
    badge: "Sale",
    featured: true,
    bestseller: false,
    newArrival: false,
  },
  {
    id: 8,
    name: "Sony WF-1000XM5 True Wireless Earbuds",
    brand: "Sony",
    category: "earbuds",
    price: 16990,
    originalPrice: 24990,
    rating: 4.7,
    reviews: 204,
    image: IMG.earbud1,
    gallery: [IMG.earbud1, IMG.earbud2, IMG.headphone1],
    description:
      "Compact flagship earbuds with Dynamic Driver X, LDAC hi-res wireless audio, and bone-conduction voice pickup.",
    specifications: {
      "Noise Control": "Integrated Processor V2 ANC",
      Battery: "8 Hours + 16 Hours Case",
      Waterproof: "IPX4 Sweat & Splash Resistant",
      Charging: "USB-C & Qi Wireless",
    },
    features: [
      "25% smaller and 20% lighter ergonomic shell",
      "AI-based noise reduction for outdoor calls",
      "Multipoint Bluetooth 5.3 connection",
    ],
    colors: [
      { name: "Black", hex: "#111827" },
      { name: "Smoky Pink", hex: "#d6b4b4" },
    ],
    stock: 22,
    badge: "Sale",
    featured: true,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 9,
    name: "Apple iPad Air M2 11-inch Wi-Fi (128GB)",
    brand: "Apple",
    category: "tablets",
    price: 56900,
    originalPrice: 59900,
    rating: 4.8,
    reviews: 162,
    image: IMG.tablet1,
    gallery: [IMG.tablet1, IMG.tablet2, IMG.acc2],
    description:
      "Featherlight powerhouse with M2 chip, landscape 12MP Center Stage camera, and Apple Pencil Pro support for notes and illustration.",
    specifications: {
      Display: "11-inch Liquid Retina P3 True Tone",
      Chip: "Apple M2 8-Core CPU / 9-Core GPU",
      Storage: "128GB",
      Connectivity: "Wi-Fi 6E, USB-C",
    },
    features: [
      "Compatible with Apple Pencil Pro & Magic Keyboard",
      "Touch ID integrated into top power button",
      "All-day 10-hour battery life",
    ],
    colors: [
      { name: "Space Gray", hex: "#475569" },
      { name: "Blue", hex: "#60a5fa" },
    ],
    stock: 13,
    badge: "New",
    featured: false,
    bestseller: true,
    newArrival: true,
  },
  {
    id: 10,
    name: "Samsung Galaxy Tab S9 FE+ 12.4-inch",
    brand: "Samsung",
    category: "tablets",
    price: 39999,
    originalPrice: 49999,
    rating: 4.6,
    reviews: 94,
    image: IMG.tablet2,
    gallery: [IMG.tablet2, IMG.tablet1, IMG.acc2],
    description:
      "Expansive 90Hz display tablet bundled with an IP68 water-resistant S Pen, dual AKG speakers, and expandable microSD storage.",
    specifications: {
      Display: "12.4-inch WQXGA 90Hz TFT",
      Memory: "8GB RAM / 128GB (Expandable 1TB)",
      Battery: "10,090mAh with 45W Fast Charge",
      Included: "In-box S Pen",
    },
    features: [
      "IP68 dust and water resistance for tablet and S Pen",
      "Samsung DeX desktop multitasking mode",
      "Vision Booster outdoor screen brightness",
    ],
    colors: [
      { name: "Mint", hex: "#6ee7b7" },
      { name: "Gray", hex: "#64748b" },
    ],
    stock: 10,
    badge: "Sale",
    featured: false,
    bestseller: false,
    newArrival: false,
  },
  {
    id: 11,
    name: "Samsung 55-inch QLED 4K Smart TV (Q70D)",
    brand: "Samsung",
    category: "smart-tvs",
    price: 68990,
    originalPrice: 89990,
    rating: 4.8,
    reviews: 137,
    image: IMG.tv1,
    gallery: [IMG.tv1, IMG.tv2, IMG.console1],
    description:
      "Quantum Processor 4K upscaling with 120Hz Motion Xcelerator, 100% Color Volume, and four HDMI 2.1 ports for next-gen console gaming.",
    specifications: {
      "Screen Size": "55 Inches (3840 x 2160)",
      "Refresh Rate": "120Hz Native QLED",
      Audio: "20W Q-Symphony Object Tracking",
      "Smart OS": "Tizen Smart Hub with AirPlay 2",
    },
    features: [
      "AirSlim ultra-thin profile blends into the wall",
      "FreeSync Premium Pro & 4x HDMI 2.1 (4K 120Hz)",
      "SolarCell eco-friendly remote control",
    ],
    colors: [{ name: "Titan Gray", hex: "#334155" }],
    stock: 5,
    badge: "Sale",
    featured: true,
    bestseller: false,
    newArrival: false,
  },
  {
    id: 12,
    name: "Sony Bravia 65-inch XR OLED 4K Google TV",
    brand: "Sony",
    category: "smart-tvs",
    price: 164990,
    originalPrice: 199990,
    rating: 4.9,
    reviews: 82,
    image: IMG.tv2,
    gallery: [IMG.tv2, IMG.tv1, IMG.speaker2],
    description:
      "Pure OLED contrast driven by the Cognitive Processor XR with Acoustic Surface Audio+ turning the entire screen into a cinema speaker.",
    specifications: {
      Panel: "65-inch XR OLED 4K HDR Dolby Vision",
      "Refresh Rate": "120Hz VRR / ALLM",
      Audio: "Acoustic Surface Audio+ 50W",
      OS: "Google TV with Hands-Free Voice",
    },
    features: [
      "Perfect blacks and infinite cinema contrast",
      "Perfect for PlayStation 5 Auto HDR Tone Mapping",
      "BRAVIA CORE calibrated cinema streaming",
    ],
    colors: [{ name: "Black Titanium", hex: "#0f172a" }],
    stock: 4,
    badge: "New",
    featured: false,
    bestseller: false,
    newArrival: true,
  },
  {
    id: 13,
    name: "Bose QuietComfort Ultra Wireless Headphones",
    brand: "Bose",
    category: "headphones",
    price: 29900,
    originalPrice: 35900,
    rating: 4.8,
    reviews: 176,
    image: IMG.headphone2,
    gallery: [IMG.headphone2, IMG.headphone1, IMG.headphone3],
    description:
      "Breakthrough spatialized Immersive Audio combined with world-class Bose noise cancellation and plush protein-leather ear cushions.",
    specifications: {
      Audio: "Bose Immersive Spatial Audio",
      "Battery Life": "Up to 24 Hours",
      Charging: "USB-C (15 min = 2.5 hrs)",
      Microphones: "4-Mic Beamforming Array",
    },
    features: [
      "CustomTune sound calibration for your ear shape",
      "Quiet, Aware, and Immersion listening modes",
      "Fold-flat design with hard travel case",
    ],
    colors: [
      { name: "Black", hex: "#111827" },
      { name: "White Smoke", hex: "#e5e7eb" },
    ],
    stock: 12,
    badge: "Popular",
    featured: false,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 14,
    name: "Bose QuietComfort Studio Over-Ear Edition",
    brand: "Bose",
    category: "headphones",
    price: 19990,
    originalPrice: 25990,
    rating: 4.6,
    reviews: 109,
    image: IMG.headphone3,
    gallery: [IMG.headphone3, IMG.headphone1, IMG.headphone2],
    description:
      "Iconic all-day comfort and balanced acoustic tuning with adjustable EQ and reliable multipoint wireless switching.",
    specifications: {
      Connectivity: "Bluetooth 5.1 & 2.5mm Audio Cable",
      "Battery Life": "24 Hours Continuous Playback",
      Weight: "240g",
      Controls: "Tactile Physical Buttons",
    },
    features: [
      "Adjustable bass, mid, and treble via Bose App",
      "Wind-block mode for outdoor commutes",
      "Lightweight nylon-filled headband",
    ],
    colors: [{ name: "Cypress Green", hex: "#334155" }],
    stock: 16,
    badge: "Sale",
    featured: false,
    bestseller: false,
    newArrival: false,
  },
  {
    id: 15,
    name: "Apple AirPods Pro (2nd Gen) USB-C",
    brand: "Apple",
    category: "earbuds",
    price: 21900,
    originalPrice: 24900,
    rating: 4.9,
    reviews: 510,
    image: IMG.earbud2,
    gallery: [IMG.earbud2, IMG.earbud1, IMG.headphone1],
    description:
      "H2 chip delivers up to 2x more active noise cancellation, Adaptive Audio, Conversation Awareness, and Precision Finding MagSafe case.",
    specifications: {
      Chip: "Apple H2 Headphone Chip",
      Battery: "6 Hrs Buds / 30 Hrs Total with Case",
      Protection: "IP54 Dust, Sweat & Water Resistant",
      Case: "MagSafe Charging Case (USB-C) with Speaker",
    },
    features: [
      "Personalized Spatial Audio with dynamic head tracking",
      "Touch swipe volume control directly on stems",
      "Seamless automatic switching across Apple devices",
    ],
    colors: [{ name: "White", hex: "#f8fafc" }],
    stock: 25,
    badge: "Bestseller",
    featured: true,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 16,
    name: "Samsung Galaxy Watch 7 Bluetooth 44mm",
    brand: "Samsung",
    category: "smartwatches",
    price: 26999,
    originalPrice: 32999,
    rating: 4.7,
    reviews: 143,
    image: IMG.watch2,
    gallery: [IMG.watch2, IMG.watch1, IMG.watch3],
    description:
      "3nm flagship wearable processor with dual-frequency GPS, BioActive Sensor for Energy Score, and Sapphire Crystal durability.",
    specifications: {
      Display: "1.5-inch Super AMOLED Sapphire Crystal",
      Processor: "Exynos W1000 (3nm Penta-Core)",
      Storage: "32GB",
      Durability: "5ATM + IP68 + MIL-STD-810H",
    },
    features: [
      "AI-powered daily Energy Score & sleep coaching",
      "Body composition analysis (BIA) in 15 seconds",
      "Wear OS powered by Samsung",
    ],
    colors: [
      { name: "Green", hex: "#3f6212" },
      { name: "Silver", hex: "#cbd5e1" },
    ],
    stock: 19,
    badge: "New",
    featured: false,
    bestseller: false,
    newArrival: true,
  },
  {
    id: 17,
    name: "Apple Watch Ultra 2 Titanium 49mm",
    brand: "Apple",
    category: "smartwatches",
    price: 82900,
    originalPrice: 89900,
    rating: 4.9,
    reviews: 97,
    image: IMG.watch3,
    gallery: [IMG.watch3, IMG.watch1, IMG.watch2],
    description:
      "Rugged aerospace titanium smartwatch featuring a 3000-nit display, 100m water resistance, depth gauge, and 72-hour expedition battery.",
    specifications: {
      Case: "49mm Aerospace Titanium",
      Brightness: "3000 Nits Always-On Retina",
      Battery: "36 Hrs Normal / 72 Hrs Low Power",
      Certification: "EN13319 Recreational Diving to 40m",
    },
    features: [
      "Customizable Action Button & 86-decibel Siren",
      "Dual-frequency L1 + L5 precision GPS",
      "Cellular & offline topographic maps ready",
    ],
    colors: [
      { name: "Natural Titanium", hex: "#94a3b8" },
      { name: "Black Titanium", hex: "#0f172a" },
    ],
    stock: 6,
    badge: "Popular",
    featured: false,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 18,
    name: "Sony PlayStation 5 Slim Disc Edition 1TB",
    brand: "Sony",
    category: "gaming-consoles",
    price: 49990,
    originalPrice: 54990,
    rating: 4.9,
    reviews: 380,
    image: IMG.console1,
    gallery: [IMG.console1, IMG.gaming1, IMG.console2],
    description:
      "Lightning-fast custom 1TB SSD, ray tracing, up to 120fps 4K output, and DualSense adaptive trigger immersion in a sleeker chassis.",
    specifications: {
      Storage: "1TB Custom Ultra-High-Speed SSD",
      Output: "Up to 4K 120Hz HDR / 8K Support",
      Drive: "Ultra HD Blu-ray Disc Drive",
      Audio: "Tempest 3D AudioTech",
    },
    features: [
      "Includes DualSense wireless controller with haptic feedback",
      "Near-instant loading for PS5 & backwards-compatible PS4 titles",
      "30% reduced volume slim form factor",
    ],
    colors: [{ name: "Glacier White", hex: "#f8fafc" }],
    stock: 9,
    badge: "Bestseller",
    featured: true,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 19,
    name: "Nintendo Switch OLED Model 64GB",
    brand: "Nintendo",
    category: "gaming-consoles",
    price: 31990,
    originalPrice: 36990,
    rating: 4.8,
    reviews: 210,
    image: IMG.console2,
    gallery: [IMG.console2, IMG.console1, IMG.gaming1],
    description:
      "Vibrant 7-inch OLED screen with wide adjustable stand, wired LAN dock port, enhanced handheld speakers, and 64GB internal storage.",
    specifications: {
      Screen: "7.0-inch Multi-touch OLED (1280x720)",
      Storage: "64GB (microSDXC expandable)",
      Modes: "TV, Tabletop, and Handheld",
      Battery: "4.5 to 9 Hours",
    },
    features: [
      "Detachable Joy-Con controllers for instant two-player fun",
      "Dock includes built-in wired LAN port for online play",
      "Crisp OLED colors on the go",
    ],
    colors: [
      { name: "White", hex: "#f1f5f9" },
      { name: "Neon Red/Blue", hex: "#ef4444" },
    ],
    stock: 14,
    badge: "Popular",
    featured: false,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 20,
    name: "Sony DualSense Edge Pro Wireless Controller",
    brand: "Sony",
    category: "gaming-accessories",
    price: 16990,
    originalPrice: 18990,
    rating: 4.7,
    reviews: 88,
    image: IMG.gaming1,
    gallery: [IMG.gaming1, IMG.console1, IMG.gaming3],
    description:
      "Customizable tournament controller featuring swappable stick modules, back paddles, adjustable trigger stops, and onboard profiles.",
    specifications: {
      Compatibility: "PS5, PC, Mac",
      Customization: "Remappable Buttons & Trigger Stops",
      "Stick Modules": "Replaceable Magnetic Caps",
      Included: "Braided USB-C Cable & Carrying Case",
    },
    features: [
      "On-controller Fn buttons switch sensitivity profiles live",
      "Includes half-dome and lever back buttons",
      "Slip-resistant inner grips for long sessions",
    ],
    colors: [{ name: "Midnight & White", hex: "#1e293b" }],
    stock: 11,
    badge: "New",
    featured: false,
    bestseller: false,
    newArrival: true,
  },
  {
    id: 21,
    name: "Logitech G Pro X TKL Wireless Gaming Keyboard",
    brand: "Logitech",
    category: "gaming-accessories",
    price: 14995,
    originalPrice: 18995,
    rating: 4.8,
    reviews: 124,
    image: IMG.gaming2,
    gallery: [IMG.gaming2, IMG.gaming3, IMG.acc1],
    description:
      "Esports-grade tenkeyless mechanical keyboard with LIGHTSPEED low-latency wireless, PBT keycaps, and programmable LIGHTSYNC RGB.",
    specifications: {
      Switches: "GX Tactile Mechanical",
      Connectivity: "LIGHTSPEED Wireless, Bluetooth, USB-C",
      Keycaps: "Dual-Shot PBT",
      Battery: "Up to 50 Hours",
    },
    features: [
      "Tournament-ready compact tenkeyless footprint",
      "Dedicated media controls and volume roller",
      "Includes hard-shell tournament carrying case",
    ],
    colors: [
      { name: "Black", hex: "#0f172a" },
      { name: "White", hex: "#f1f5f9" },
    ],
    stock: 15,
    badge: "Sale",
    featured: false,
    bestseller: false,
    newArrival: true,
  },
  {
    id: 22,
    name: "Logitech G Pro X Superlight 2 Wireless Mouse",
    brand: "Logitech",
    category: "gaming-accessories",
    price: 12995,
    originalPrice: 15995,
    rating: 4.9,
    reviews: 196,
    image: IMG.gaming3,
    gallery: [IMG.gaming3, IMG.gaming2, IMG.acc1],
    description:
      "60g ultra-lightweight esports mouse powered by HERO 2 32K optical sensor and Lightforce hybrid optical-mechanical switches.",
    specifications: {
      Weight: "60 Grams",
      Sensor: "HERO 2 (100 – 32,000 DPI)",
      "Polling Rate": "Up to 4000Hz Wireless",
      Battery: "95 Hours Continuous Motion",
    },
    features: [
      "Zero-additive PTFE feet for effortless glide",
      "USB-C charging and PowerPlay compatible",
      "Co-engineered with pro esports athletes",
    ],
    colors: [
      { name: "Black", hex: "#0f172a" },
      { name: "White", hex: "#f8fafc" },
    ],
    stock: 20,
    badge: "Bestseller",
    featured: false,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 23,
    name: "Canon PowerShot G7 X Mark III Creator Camera",
    brand: "Canon",
    category: "cameras",
    price: 58990,
    originalPrice: 64990,
    rating: 4.7,
    reviews: 74,
    image: IMG.camera2,
    gallery: [IMG.camera2, IMG.camera1, IMG.acc2],
    description:
      "Pocket-sized 1.0-inch stacked CMOS sensor camera with bright f/1.8–2.8 lens, uncropped 4K video, and external mic input.",
    specifications: {
      Sensor: "20.1MP 1.0-inch Stacked CMOS",
      Lens: "24-100mm f/1.8-2.8 Optical 4.2x Zoom",
      Video: "4K 30p + Full HD 120p Slow Motion",
      "Mic Input": "3.5mm External Stereo Jack",
    },
    features: [
      "180-degree flip-up touchscreen for solo creators",
      "Direct YouTube live streaming over Wi-Fi",
      "USB-C in-camera charging",
    ],
    colors: [{ name: "Black", hex: "#111827" }],
    stock: 8,
    badge: "New",
    featured: false,
    bestseller: false,
    newArrival: true,
  },
  {
    id: 24,
    name: "Bose SoundLink Flex (2nd Gen) Portable Speaker",
    brand: "Bose",
    category: "speakers",
    price: 13900,
    originalPrice: 16900,
    rating: 4.8,
    reviews: 158,
    image: IMG.speaker1,
    gallery: [IMG.speaker1, IMG.speaker2, IMG.headphone1],
    description:
      "Rugged IP67 waterproof and floating Bluetooth speaker with PositionIQ auto-tuning that optimizes sound whether upright or lying flat.",
    specifications: {
      Protection: "IP67 Waterproof & Dustproof (Floats)",
      Battery: "Up to 12 Hours per Charge",
      Bluetooth: "5.3 with Multipoint & Stereo Pair",
      Port: "USB-C Charging",
    },
    features: [
      "Powder-coated steel grille resists dents and UV light",
      "PositionIQ automatically adapts EQ to orientation",
      "Built-in speakerphone for clear calls",
    ],
    colors: [
      { name: "Black", hex: "#0f172a" },
      { name: "Alpine Sage", hex: "#6b7280" },
      { name: "Blue Dusk", hex: "#3b82f6" },
    ],
    stock: 21,
    badge: "Bestseller",
    featured: false,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 25,
    name: "Sony SRS-XG300 Portable Party Speaker",
    brand: "Sony",
    category: "speakers",
    price: 18990,
    originalPrice: 24990,
    rating: 4.6,
    reviews: 83,
    image: IMG.speaker2,
    gallery: [IMG.speaker2, IMG.speaker1, IMG.headphone2],
    description:
      "X-Balanced speaker units deliver deep punchy bass with retractable handle, ambient LED ring lights, and 25-hour battery stamina.",
    specifications: {
      "Battery Life": "25 Hours + Quick Charge (10m = 70m)",
      Rating: "IP67 Water & Dust Resistant",
      Codecs: "SBC, AAC, LDAC",
      Extras: "USB Smartphone Power Bank Port",
    },
    features: [
      "MEGA BASS mode boosts low-end energy",
      "Retractable carry handle tucks flush into chassis",
      "Party Connect links up to 100 compatible speakers",
    ],
    colors: [{ name: "Light Gray", hex: "#94a3b8" }],
    stock: 10,
    badge: "Sale",
    featured: false,
    bestseller: false,
    newArrival: false,
  },
  {
    id: 26,
    name: "Logitech MX Master 3S Wireless Performance Mouse",
    brand: "Logitech",
    category: "computer-accessories",
    price: 8995,
    originalPrice: 10995,
    rating: 4.9,
    reviews: 430,
    image: IMG.acc1,
    gallery: [IMG.acc1, IMG.gaming3, IMG.acc2],
    description:
      "Iconic sculpted ergonomic productivity mouse with MagSpeed electromagnetic scrolling, 8K DPI glass-tracking sensor, and quiet clicks.",
    specifications: {
      Sensor: "Darkfield 8000 DPI (Tracks on Glass)",
      Scroll: "MagSpeed 1,000 Lines/Sec Wheel",
      Pairing: "Up to 3 Devices (Logi Bolt + Bluetooth)",
      Battery: "70 Days on Full USB-C Charge",
    },
    features: [
      "90% quieter tactile clicks for shared workspaces",
      "Side thumb wheel for horizontal timeline scrolling",
      "Flow cross-computer copy and paste",
    ],
    colors: [
      { name: "Graphite", hex: "#1e293b" },
      { name: "Pale Gray", hex: "#cbd5e1" },
    ],
    stock: 28,
    badge: "Bestseller",
    featured: true,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 27,
    name: "Dell UltraSharp USB-C 7-in-1 Multiport Dock Hub",
    brand: "Dell",
    category: "computer-accessories",
    price: 5499,
    originalPrice: 7499,
    rating: 4.6,
    reviews: 92,
    image: IMG.acc2,
    gallery: [IMG.acc2, IMG.acc1, IMG.laptop1],
    description:
      "Pocket-sized anodized aluminum USB-C adapter featuring 4K 60Hz HDMI, Gigabit Ethernet, 90W power pass-through, and SD/USB-A ports.",
    specifications: {
      Video: "HDMI 2.0 (4K @ 60Hz)",
      "Power Delivery": "Up to 90W USB-C Pass-Through",
      Ports: "2x USB-A 10Gbps, RJ45 Ethernet, SD/microSD",
      Cable: "Retractable Concealed USB-C",
    },
    features: [
      "Plug-and-play across Windows, macOS, and iPadOS",
      "Fast Role Swap prevents video drop if charger unplugs",
      "Durable anodized travel enclosure",
    ],
    colors: [{ name: "Silver", hex: "#94a3b8" }],
    stock: 30,
    badge: "Sale",
    featured: false,
    bestseller: false,
    newArrival: false,
  },
  {
    id: 28,
    name: "Samsung Galaxy S24 FE 5G (128GB)",
    brand: "Samsung",
    category: "smartphones",
    price: 44999,
    originalPrice: 59999,
    rating: 4.6,
    reviews: 175,
    image: IMG.phone4,
    gallery: [IMG.phone4, IMG.phone3, IMG.phone1],
    description:
      "Flagship Galaxy AI features, 6.7-inch Dynamic AMOLED 2X display, 50MP OIS triple camera, and IP68 armor aluminum durability.",
    specifications: {
      Display: "6.7-inch FHD+ 120Hz AMOLED 2X",
      Camera: "50MP Main + 12MP UW + 8MP 3x Optical",
      Battery: "4700mAh Wireless PowerShare",
      Protection: "IP68 + Gorilla Glass Victus+",
    },
    features: [
      "Circle to Search and Photo Assist AI tools",
      "Nightography engine for low-light portraits",
      "Wireless charging & 25W fast charge",
    ],
    colors: [
      { name: "Blue", hex: "#3b82f6" },
      { name: "Graphite", hex: "#334155" },
    ],
    stock: 17,
    badge: "Sale",
    featured: false,
    bestseller: false,
    newArrival: true,
  },
  {
    id: 29,
    name: "iPhone 15 128GB Dynamic Island",
    brand: "Apple",
    category: "smartphones",
    price: 59900,
    originalPrice: 69900,
    rating: 4.8,
    reviews: 340,
    image: IMG.phone1,
    gallery: [IMG.phone1, IMG.phone2, IMG.phone4],
    description:
      "48MP Main camera with 2x optical-quality Telephoto, Dynamic Island live alerts, USB-C convenience, and color-infused glass back.",
    specifications: {
      Display: "6.1-inch Super Retina XDR OLED",
      Chip: "A16 Bionic",
      Camera: "48MP Main + 12MP Ultra Wide",
      Port: "USB-C",
    },
    features: [
      "Dynamic Island surfaces music, calls, and deliveries",
      "Next-generation portraits with focus & depth control",
      "IP68 splash, water, and dust resistance",
    ],
    colors: [
      { name: "Blue", hex: "#93c5fd" },
      { name: "Black", hex: "#1e293b" },
    ],
    stock: 20,
    badge: "Bestseller",
    featured: false,
    bestseller: true,
    newArrival: false,
  },
  {
    id: 30,
    name: "Dell Inspiron 16 Plus Intel Evo Laptop",
    brand: "Dell",
    category: "laptops",
    price: 84990,
    originalPrice: 98990,
    rating: 4.6,
    reviews: 86,
    image: IMG.laptop3,
    gallery: [IMG.laptop3, IMG.laptop1, IMG.laptop2],
    description:
      "16:10 2.5K ComfortView Plus workstation laptop with 16GB LPDDR5x memory, 1TB SSD, and dual-fan whisper-quiet thermal cooling.",
    specifications: {
      Processor: "Intel Core Ultra 7 155H",
      Memory: "16GB LPDDR5x / 1TB SSD",
      Display: "16.0-inch 2.5K 120Hz Anti-Glare",
      Battery: "86Whr ExpressCharge",
    },
    features: [
      "Hardware low-blue-light ComfortView Plus display",
      "Full HD webcam with mechanical privacy shutter",
      "Backlit keyboard with dedicated Copilot key",
    ],
    colors: [{ name: "Ice Blue", hex: "#64748b" }],
    stock: 11,
    badge: "New",
    featured: false,
    bestseller: false,
    newArrival: true,
  },
];

export const products = rawProducts.map((item) => {
  const discount =
    item.originalPrice > item.price
      ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
      : 0;
  return {
    ...item,
    oldPrice: item.originalPrice,
    discount,
  };
});

export function normalizeCategorySlug(slug) {
  if (!slug) return "";
  const map = {
    televisions: "smart-tvs",
    gaming: "gaming-accessories",
    accessories: "computer-accessories",
    electronics: "",
  };
  return slug in map ? map[slug] : slug;
}

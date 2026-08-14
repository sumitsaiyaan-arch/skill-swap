export interface VehicleModel {
  id: string
  name: string
  subtitle: string
  tagline: string
  basePrice: number
  hp: number
  acceleration: string // e.g. "1.89s"
  topSpeed: string
  epaRange: number // in miles
  chargingRate: string // e.g. "300 miles in 20 min"
  drivetrain: string
  image: string
  description: string
  exteriorPaints: Array<{
    id: string
    name: string
    colorHex: string
    priceDelta: number
    image: string
  }>
  wheels: Array<{
    id: string
    name: string
    size: string
    priceDelta: number
    rangeImpact: number
  }>
  interiors: Array<{
    id: string
    name: string
    description: string
    colorHex: string
    priceDelta: number
  }>
  features: string[]
}

export const LUCID_MODELS: VehicleModel[] = [
  {
    id: "air-sapphire",
    name: "Lucid Air Sapphire",
    subtitle: "The World's First Luxury Electric Super-Sedan",
    tagline: "Unmatched performance. Uncompromising luxury.",
    basePrice: 249000,
    hp: 1230,
    acceleration: "1.89s",
    topSpeed: "205 mph",
    epaRange: 427,
    chargingRate: "200 miles in 12 min",
    drivetrain: "Twin Rear + Single Front Tri-Motor AWD",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=85",
    description: "Engineering without compromise. Featuring three proprietary electric motors producing 1,230 hp, carbon-ceramic brakes, and track-tuned suspension.",
    exteriorPaints: [
      {
        id: "sapphire-blue",
        name: "Sapphire Blue Metallic",
        colorHex: "#0c4a6e",
        priceDelta: 0,
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=85"
      },
      {
        id: "stellar-white",
        name: "Stellar White Metallic",
        colorHex: "#f8fafc",
        priceDelta: 1000,
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=85"
      },
      {
        id: "infinite-black",
        name: "Infinite Black Metallic",
        colorHex: "#09090b",
        priceDelta: 1000,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85"
      },
      {
        id: "quantum-grey",
        name: "Quantum Grey Stealth",
        colorHex: "#475569",
        priceDelta: 1500,
        image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1600&q=85"
      }
    ],
    wheels: [
      {
        id: "aero-sapphire-20",
        name: "20\"/21\" Sapphire Track Package",
        size: "20/21 inch",
        priceDelta: 0,
        rangeImpact: 0
      },
      {
        id: "stealth-blade-21",
        name: "21\" Stealth Blade Carbon",
        size: "21 inch",
        priceDelta: 2500,
        rangeImpact: -12
      }
    ],
    interiors: [
      {
        id: "sapphire-alcantara",
        name: "Sapphire Midnight Alcantara",
        description: "Dark Baltic leather with Sapphire blue contrast stitching and heated 18-way massage seats.",
        colorHex: "#1e293b",
        priceDelta: 0
      },
      {
        id: "tahoe-mojave",
        name: "Mojave Full-Grain Leather",
        description: "Sustainably sourced full-grain Nappa leather with natural walnut wood accents.",
        colorHex: "#78350f",
        priceDelta: 2000
      }
    ],
    features: [
      "Tri-motor all-wheel drive with vector torque control",
      "Carbon ceramic brake discs with 10-piston front calipers",
      "DreamDrive Pro ADAS with LiDAR & 32 sensors",
      "Surround sound 21-speaker Surreal Sound Pro System"
    ]
  },
  {
    id: "air-grand-touring",
    name: "Lucid Air Grand Touring",
    subtitle: "The Longest Range Electric Vehicle Ever Built",
    tagline: "Range anxiety is officially a thing of the past.",
    basePrice: 109900,
    hp: 819,
    acceleration: "3.0s",
    topSpeed: "168 mph",
    epaRange: 516,
    chargingRate: "300 miles in 21 min",
    drivetrain: "Dual-Motor Ultra-Efficient AWD",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=85",
    description: "An unprecedented 516 miles of EPA-estimated range powered by Lucid's ultra-efficient 900V+ architecture.",
    exteriorPaints: [
      {
        id: "stellar-white",
        name: "Stellar White",
        colorHex: "#f8fafc",
        priceDelta: 0,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=85"
      },
      {
        id: "cosmos-silver",
        name: "Cosmos Silver",
        colorHex: "#94a3b8",
        priceDelta: 800,
        image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1600&q=85"
      },
      {
        id: "fathom-blue",
        name: "Fathom Blue Metallic",
        colorHex: "#1e3a8a",
        priceDelta: 800,
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=85"
      }
    ],
    wheels: [
      {
        id: "aero-range-19",
        name: "19\" Aero Range Ultra",
        size: "19 inch",
        priceDelta: 0,
        rangeImpact: 0
      },
      {
        id: "aero-lite-20",
        name: "20\" Aero Lite Bicolor",
        size: "20 inch",
        priceDelta: 1500,
        rangeImpact: -18
      }
    ],
    interiors: [
      {
        id: "santa-cruz",
        name: "Santa Cruz Silk Beige",
        description: "Light silk beige Nappa leather with Eucalyptus wood inlay.",
        colorHex: "#fef3c7",
        priceDelta: 0
      }
    ],
    features: [
      "900V+ ultra-fast charging capability",
      "Glass Canopy panoramic roof",
      "34-inch 5K Curved Glass Cockpit display",
      "Lucid UX voice-assisted infotainment"
    ]
  },
  {
    id: "air-pure",
    name: "Lucid Air Pure",
    subtitle: "Purity of Performance & Design",
    tagline: "Essential luxury redefined.",
    basePrice: 69900,
    hp: 430,
    acceleration: "4.5s",
    topSpeed: "124 mph",
    epaRange: 420,
    chargingRate: "200 miles in 17 min",
    drivetrain: "Single Rear-Motor RWD",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85",
    description: "Pure performance, remarkable efficiency, and intuitive space optimization starting under $70k.",
    exteriorPaints: [
      {
        id: "infinite-black",
        name: "Infinite Black",
        colorHex: "#09090b",
        priceDelta: 0,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85"
      }
    ],
    wheels: [
      {
        id: "pure-19",
        name: "19\" Pure Aero Alloy",
        size: "19 inch",
        priceDelta: 0,
        rangeImpact: 0
      }
    ],
    interiors: [
      {
        id: "mojave-purluxe",
        name: "Mojave PurLuxe Leatherette",
        description: "100% animal-free premium PurLuxe leatherette with high-durability finish.",
        colorHex: "#451a03",
        priceDelta: 0
      }
    ],
    features: [
      "Best-in-class aerodynamics (0.197 Cd)",
      "Space-optimized 5-passenger luxury cabin",
      "Wireless Apple CarPlay & Android Auto",
      "OTA software upgrades included"
    ]
  },
  {
    id: "lucid-gravity",
    name: "Lucid Gravity SUV",
    subtitle: "The Luxury SUV Reimagined",
    tagline: "Space for seven. Speed of a supercar.",
    basePrice: 79900,
    hp: 800,
    acceleration: "3.4s",
    topSpeed: "155 mph",
    epaRange: 440,
    chargingRate: "200 miles in 15 min",
    drivetrain: "Dual-Motor All-Wheel Drive",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=85",
    description: "Seating for seven adults, 112 cubic feet of cargo capacity, and over 440 miles of range in a sleek aerodynamic SUV form factor.",
    exteriorPaints: [
      {
        id: "lunar-titanium",
        name: "Lunar Titanium Satin",
        colorHex: "#64748b",
        priceDelta: 1200,
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=85"
      }
    ],
    wheels: [
      {
        id: "gravity-21",
        name: "21\" Gravity All-Terrain Aero",
        size: "21 inch",
        priceDelta: 0,
        rangeImpact: 0
      }
    ],
    interiors: [
      {
        id: "yosemite-walnut",
        name: "Yosemite Natural Walnut",
        description: "7-seat lounge interior with fold-flat second and third-row seats.",
        colorHex: "#7c2d12",
        priceDelta: 0
      }
    ],
    features: [
      "7-passenger 3-row configuration",
      "Air Glide active air suspension",
      "Frunk seating capability (Lucid Spaces)",
      "Zero-gravity front massage lounge seats"
    ]
  }
]

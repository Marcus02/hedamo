export interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  price: number;
  description: string;
  shortDescription: string;
  features: string[];
  nutrition: {
    calories: number;
    sugar: string;
    carbs: string;
    protein: string;
    fat: string;
    fiber: string;
    sodium: string;
  };
  traceability: {
    origin: string;
    harvestDate: string;
    beekeeper: string;
    certifications: string[];
    sustainabilityScore: number;
  };
  reviews: Array<{
    id: number;
    name: string;
    rating: number;
    comment: string;
    date: string;
    verified: boolean;
  }>;
  specifications: {
    weight: string;
    shelf_life: string;
    storage: string;
    packaging: string;
  };
}

export const products: Product[] = [
  {
    id: 1,
    name: "Hedamo Organic Wildflower Honey",
    image: "/honey-1.jpg",
    category: "Organic Honey",
    price: 24.99,
    description: "Pure wildflower honey harvested from organic farms in the pristine valleys of New Zealand. Our bees forage on diverse wildflowers, creating a complex, floral flavor profile that captures the essence of untouched nature.",
    shortDescription: "Pure wildflower honey from organic New Zealand farms",
    features: [
      "100% Unprocessed & Raw",
      "Nutrient-Rich & Antioxidant Packed",
      "Eco-Friendly Sustainable Harvesting",
      "No Artificial Additives",
      "Single-Origin Wildflower",
      "Cold-Extracted for Maximum Nutrition"
    ],
    nutrition: {
      calories: 70,
      sugar: "17g",
      carbs: "17g",
      protein: "0.1g",
      fat: "0g",
      fiber: "0g",
      sodium: "1mg"
    },
    traceability: {
      origin: "Canterbury Plains, New Zealand",
      harvestDate: "March 2024",
      beekeeper: "Thomas Anderson, 3rd Generation",
      certifications: ["Organic NZ", "BioGro Certified", "Carbon Neutral"],
      sustainabilityScore: 95
    },
    reviews: [
      {
        id: 1,
        name: "Sarah Mitchell",
        rating: 5,
        comment: "The most delicious honey I've ever tasted! You can really taste the difference quality makes.",
        date: "2024-03-15",
        verified: true
      },
      {
        id: 2,
        name: "James Chen",
        rating: 5,
        comment: "Love knowing exactly where my food comes from. The traceability is impressive.",
        date: "2024-03-12",
        verified: true
      },
      {
        id: 3,
        name: "Emily Rodriguez",
        rating: 4,
        comment: "Great honey, though a bit pricey. The quality justifies the cost.",
        date: "2024-03-10",
        verified: true
      }
    ],
    specifications: {
      weight: "500g (17.6 oz)",
      shelf_life: "2 years from harvest date",
      storage: "Store in a cool, dry place",
      packaging: "Glass jar with wooden lid"
    }
  },
  {
    id: 2,
    name: "Hedamo Manuka Honey Gold",
    image: "/honey-2.jpg",
    category: "Premium Honey",
    price: 89.99,
    description: "Premium Manuka honey with UMF 15+ rating, sourced from remote Manuka forests. Known for its exceptional antibacterial properties and rich, earthy flavor.",
    shortDescription: "Premium UMF 15+ Manuka honey with exceptional health benefits",
    features: [
      "UMF 15+ Certified",
      "Medical Grade Quality",
      "Antibacterial Properties",
      "Raw & Unfiltered",
      "Limited Harvest",
      "Third-Party Tested"
    ],
    nutrition: {
      calories: 75,
      sugar: "18g",
      carbs: "18g",
      protein: "0.2g",
      fat: "0g",
      fiber: "0g",
      sodium: "2mg"
    },
    traceability: {
      origin: "Remote Manuka Forests, North Island NZ",
      harvestDate: "February 2024",
      beekeeper: "Maria Thompson, Certified Manuka Specialist",
      certifications: ["UMF License", "Organic NZ", "Medical Grade"],
      sustainabilityScore: 98
    },
    reviews: [
      {
        id: 1,
        name: "Dr. Michael Stevens",
        rating: 5,
        comment: "As a physician, I recommend this to patients. The quality is exceptional.",
        date: "2024-03-20",
        verified: true
      },
      {
        id: 2,
        name: "Lisa Wang",
        rating: 5,
        comment: "Worth every penny! I can feel the difference in my overall wellness.",
        date: "2024-03-18",
        verified: true
      }
    ],
    specifications: {
      weight: "250g (8.8 oz)",
      shelf_life: "3 years from harvest date",
      storage: "Store below 25°C, away from direct sunlight",
      packaging: "Medical-grade amber glass jar"
    }
  },
  {
    id: 3,
    name: "Hedamo Clover Honey Pure",
    image: "/honey-3.jpg",
    category: "Classic Honey",
    price: 18.99,
    description: "Light, sweet clover honey with a delicate flavor profile. Perfect for everyday use, from tea sweetening to baking. Sourced from certified organic clover fields.",
    shortDescription: "Light, sweet clover honey perfect for everyday use",
    features: [
      "Mild & Sweet Flavor",
      "Perfect for Baking",
      "Organic Certified",
      "Light Golden Color",
      "Versatile Use",
      "Family Favorite"
    ],
    nutrition: {
      calories: 68,
      sugar: "16g",
      carbs: "16g",
      protein: "0.1g",
      fat: "0g",
      fiber: "0g",
      sodium: "1mg"
    },
    traceability: {
      origin: "Organic Clover Fields, South Island NZ",
      harvestDate: "January 2024",
      beekeeper: "Robert Kim, Organic Specialist",
      certifications: ["Organic NZ", "Fair Trade", "Sustainable"],
      sustainabilityScore: 92
    },
    reviews: [
      {
        id: 1,
        name: "Anna Johnson",
        rating: 4,
        comment: "Great everyday honey. My kids love it on their toast!",
        date: "2024-03-14",
        verified: true
      },
      {
        id: 2,
        name: "Mark Davis",
        rating: 5,
        comment: "Perfect for my morning tea. Consistent quality every time.",
        date: "2024-03-11",
        verified: true
      }
    ],
    specifications: {
      weight: "750g (26.5 oz)",
      shelf_life: "2 years from harvest date",
      storage: "Store at room temperature",
      packaging: "Recyclable plastic squeeze bottle"
    }
  }
];
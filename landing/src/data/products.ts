export interface Product {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  images: string[];
  badge: string;
  ingredients: string[];
  benefits: string[];
  howToUse: string;
  skinType: string[];
  size: string;
  category: string;
  inStock: boolean;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Hyaluronic Acid Serum",
    description: "Intensive hydrating serum with 2% hyaluronic acid for plump, dewy skin.",
    longDescription: "Our premium Hyaluronic Acid Serum is formulated with 2% pure hyaluronic acid to deliver intense hydration deep into your skin. This lightweight, fast-absorbing serum helps to plump and smooth fine lines while maintaining your skin's natural moisture barrier. Perfect for all skin types, especially those seeking deep hydration and anti-aging benefits.",
    price: 89,
    originalPrice: 120,
    rating: 4.9,
    reviews: 124,
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=800&fit=crop&crop=center&auto=format&q=80"
    ],
    badge: "Best Seller",
    ingredients: ["Hyaluronic Acid", "Vitamin B5", "Niacinamide", "Aloe Vera", "Green Tea Extract"],
    benefits: [
      "Intense hydration for up to 24 hours",
      "Reduces appearance of fine lines and wrinkles",
      "Improves skin elasticity and firmness",
      "Suitable for all skin types",
      "Non-comedogenic and fragrance-free"
    ],
    howToUse: "Apply 2-3 drops to clean skin morning and evening. Gently pat into face and neck until fully absorbed. Follow with your regular moisturizer.",
    skinType: ["All Skin Types", "Dry", "Mature", "Sensitive"],
    size: "30ml",
    category: "Serums",
    inStock: true,
    featured: true
  },
  {
    id: 2,
    name: "Vitamin C Brightening Cream",
    description: "Luxurious anti-aging cream with 20% vitamin C and botanical extracts.",
    longDescription: "Transform your skin with our Vitamin C Brightening Cream, featuring 20% stabilized vitamin C for maximum effectiveness. This luxurious cream helps to brighten dull skin, reduce dark spots, and protect against environmental damage. Enriched with botanical extracts and antioxidants, it provides comprehensive anti-aging benefits while leaving your skin radiant and youthful.",
    price: 145,
    originalPrice: 180,
    rating: 4.8,
    reviews: 89,
    images: [
      "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=800&fit=crop&crop=center&auto=format&q=80"
    ],
    badge: "New",
    ingredients: ["Vitamin C", "Rosehip Oil", "Shea Butter", "Jojoba Oil", "Vitamin E"],
    benefits: [
      "Brightens and evens skin tone",
      "Reduces appearance of dark spots",
      "Protects against free radical damage",
      "Boosts collagen production",
      "Provides antioxidant protection"
    ],
    howToUse: "Apply a small amount to clean skin in the morning. Gently massage in upward motions until fully absorbed. Always follow with SPF during the day.",
    skinType: ["All Skin Types", "Dull", "Aging", "Uneven Tone"],
    size: "50ml",
    category: "Moisturizers",
    inStock: true,
    featured: true
  },
  {
    id: 3,
    name: "Gentle Cleansing Oil",
    description: "Silky cleansing oil that removes makeup while nourishing your skin.",
    longDescription: "Our Gentle Cleansing Oil is a luxurious, silky formula that effectively removes all traces of makeup, dirt, and impurities while nourishing your skin. Formulated with natural oils and botanical extracts, it transforms from oil to milk when mixed with water, leaving your skin clean, soft, and hydrated. Perfect for all skin types, including sensitive skin.",
    price: 65,
    originalPrice: 85,
    rating: 4.7,
    reviews: 156,
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&h=800&fit=crop&crop=center&auto=format&q=80"
    ],
    badge: "Organic",
    ingredients: ["Jojoba Oil", "Chamomile", "Vitamin E", "Rosehip Oil", "Lavender Extract"],
    benefits: [
      "Removes all makeup including waterproof",
      "Nourishes and hydrates skin",
      "Gentle on sensitive skin",
      "Maintains skin's natural moisture barrier",
      "Leaves skin soft and smooth"
    ],
    howToUse: "Apply 2-3 pumps to dry skin and massage gently. Add water to emulsify and continue massaging. Rinse thoroughly with warm water.",
    skinType: ["All Skin Types", "Sensitive", "Dry", "Mature"],
    size: "200ml",
    category: "Cleansers",
    inStock: true,
    featured: false
  },
  {
    id: 4,
    name: "Retinol Night Serum",
    description: "Powerful anti-aging serum with 1% retinol for smoother, firmer skin.",
    longDescription: "Our Retinol Night Serum features 1% pure retinol to deliver powerful anti-aging benefits while you sleep. This advanced formula helps to reduce fine lines, improve skin texture, and boost cell turnover for a more youthful appearance. Enhanced with soothing ingredients to minimize irritation, it's perfect for those looking to combat signs of aging effectively.",
    price: 95,
    originalPrice: 125,
    rating: 4.9,
    reviews: 203,
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&h=800&fit=crop&crop=center&auto=format&q=80"
    ],
    badge: "Limited",
    ingredients: ["Retinol", "Peptides", "Ceramides", "Niacinamide", "Hyaluronic Acid"],
    benefits: [
      "Reduces fine lines and wrinkles",
      "Improves skin texture and tone",
      "Boosts collagen production",
      "Minimizes pores",
      "Suitable for sensitive skin"
    ],
    howToUse: "Apply 2-3 drops to clean skin in the evening. Start with 2-3 times per week and gradually increase to nightly use. Always use SPF during the day.",
    skinType: ["Mature", "Aging", "Acne-Prone", "All Skin Types"],
    size: "30ml",
    category: "Serums",
    inStock: true,
    featured: true
  },
  {
    id: 5,
    name: "Niacinamide Face Toner",
    description: "Refreshing toner with 5% niacinamide to minimize pores and control oil.",
    longDescription: "Our Niacinamide Face Toner is formulated with 5% niacinamide to help minimize pores, control excess oil, and improve skin texture. This refreshing toner also contains soothing botanical extracts to calm and balance your skin. Perfect for oily and combination skin types, it helps to create a smooth, matte finish while maintaining your skin's natural balance.",
    price: 45,
    originalPrice: 60,
    rating: 4.6,
    reviews: 178,
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&h=800&fit=crop&crop=center&auto=format&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=800&fit=crop&crop=center&auto=format&q=80"
    ],
    badge: "Popular",
    ingredients: ["Niacinamide", "Witch Hazel", "Aloe Vera", "Green Tea", "Hyaluronic Acid"],
    benefits: [
      "Minimizes pores",
      "Controls excess oil production",
      "Improves skin texture",
      "Reduces redness and inflammation",
      "Balances skin pH"
    ],
    howToUse: "Apply to clean skin using a cotton pad or spray directly onto face. Gently pat in and allow to dry before applying other products.",
    skinType: ["Oily", "Combination", "Acne-Prone", "All Skin Types"],
    size: "150ml",
    category: "Toners",
    inStock: true,
    featured: false
  }
];

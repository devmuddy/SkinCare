'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ShoppingBag, 
  Star, 
  Heart, 
  Leaf, 
  Sparkles, 
  ArrowRight, 
  Plus, 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useEmblaCarousel from 'embla-carousel-react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 1,
    name: "Hyaluronic Acid Serum",
    description: "Intensive hydrating serum with 2% hyaluronic acid for plump, dewy skin.",
    price: 89,
    originalPrice: 120,
    rating: 4.9,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "Best Seller",
    ingredients: ["Hyaluronic Acid", "Vitamin B5", "Niacinamide"]
  },
  {
    id: 2,
    name: "Vitamin C Brightening Cream",
    description: "Luxurious anti-aging cream with 20% vitamin C and botanical extracts.",
    price: 145,
    originalPrice: 180,
    rating: 4.8,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "New",
    ingredients: ["Vitamin C", "Rosehip Oil", "Shea Butter"]
  },
  {
    id: 3,
    name: "Gentle Cleansing Oil",
    description: "Silky cleansing oil that removes makeup while nourishing your skin.",
    price: 65,
    originalPrice: 85,
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "Organic",
    ingredients: ["Jojoba Oil", "Chamomile", "Vitamin E"]
  },
  {
    id: 4,
    name: "Retinol Night Serum",
    description: "Powerful anti-aging serum with 1% retinol for smoother, firmer skin.",
    price: 95,
    originalPrice: 125,
    rating: 4.9,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "Limited",
    ingredients: ["Retinol", "Peptides", "Ceramides"]
  },
  {
    id: 5,
    name: "Niacinamide Face Toner",
    description: "Refreshing toner with 5% niacinamide to minimize pores and control oil.",
    price: 45,
    originalPrice: 60,
    rating: 4.6,
    reviews: 178,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "Popular",
    ingredients: ["Niacinamide", "Witch Hazel", "Aloe Vera"]
  },
  {
    id: 6,
    name: "Peptide Eye Cream",
    description: "Luxurious eye cream with peptides to reduce fine lines and dark circles.",
    price: 78,
    originalPrice: 98,
    rating: 4.8,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "Premium",
    ingredients: ["Peptides", "Caffeine", "Hyaluronic Acid"]
  },
  {
    id: 7,
    name: "AHA Exfoliating Mask",
    description: "Weekly exfoliating mask with 10% AHA to reveal brighter, smoother skin.",
    price: 55,
    originalPrice: 75,
    rating: 4.7,
    reviews: 167,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "Exfoliating",
    ingredients: ["Glycolic Acid", "Lactic Acid", "Green Tea"]
  },
  {
    id: 8,
    name: "Ceramide Moisturizer",
    description: "Rich moisturizer with ceramides to restore skin barrier and lock in moisture.",
    price: 68,
    originalPrice: 88,
    rating: 4.9,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "Hydrating",
    ingredients: ["Ceramides", "Hyaluronic Acid", "Squalane"]
  },
  {
    id: 9,
    name: "Salicylic Acid Cleanser",
    description: "Deep cleansing gel with 2% salicylic acid for acne-prone and oily skin.",
    price: 42,
    originalPrice: 58,
    rating: 4.5,
    reviews: 134,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "Acne Care",
    ingredients: ["Salicylic Acid", "Tea Tree Oil", "Aloe Vera"]
  },
  {
    id: 10,
    name: "Collagen Boosting Serum",
    description: "Advanced serum with marine collagen to improve skin elasticity and firmness.",
    price: 125,
    originalPrice: 155,
    rating: 4.8,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=500&h=500&fit=crop&crop=center&auto=format&q=80",
    badge: "Anti-Aging",
    ingredients: ["Marine Collagen", "Peptides", "Vitamin C"]
  }
];

export default function ProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    dragFree: true,
    containScroll: 'trimSnaps'
  });
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  useEffect(() => {
    if (emblaApi) {
      const onSelect = () => {
        setPrevBtnDisabled(!emblaApi.canScrollPrev());
        setNextBtnDisabled(!emblaApi.canScrollNext());
      };

      emblaApi.on('select', onSelect);
      onSelect();
    }
  }, [emblaApi]);

  const scrollPrev = () => {
    if (emblaApi) emblaApi.scrollPrev();
  };

  const scrollNext = () => {
    if (emblaApi) emblaApi.scrollNext();
  };

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-primary-light text-primary-brand border-primary-brand/20 px-4 py-2 text-sm font-medium mb-4">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Our Products
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-text">Premium</span>{' '}
            <span className="text-accent-brand">Skincare</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover our carefully curated collection of natural, organic skincare products 
            designed to transform your daily routine.
          </p>
        </div>

        {/* Products Carousel */}
        <div className="relative">
          {/* Navigation Icons - Positioned on sides */}
          <button
            onClick={scrollPrev}
            disabled={prevBtnDisabled}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-primary-brand hover:bg-primary-light disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={scrollNext}
            disabled={nextBtnDisabled}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-primary-brand hover:bg-primary-light disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {products.map((product, index) => (
                <div key={product.id} className="flex-none w-full sm:w-1/2 lg:w-1/3 xl:w-1/5">
                  <Link href={`/products/${product.id}`}>
                    <Card className="group relative overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-white h-full flex flex-col cursor-pointer">
                      {/* Product Image */}
                      <div className="aspect-square relative overflow-hidden bg-gray-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `data:image/svg+xml,${encodeURIComponent(`
                            <svg width="500" height="500" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
                              <rect width="500" height="500" fill="#f3f4f6"/>
                              <circle cx="250" cy="200" r="60" fill="#e5e7eb"/>
                              <rect x="200" y="280" width="100" height="80" rx="10" fill="#e5e7eb"/>
                              <text x="250" y="400" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#9ca3af">Product Image</text>
                            </svg>
                          `)}`;
                        }}
                      />
                      
                      {/* Overlay badges and buttons */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300">
                        {/* Product Badge */}
                        <div className="absolute top-3 left-3">
                          <Badge className={`text-xs px-2 py-0.5 ${
                            product.badge === 'Best Seller' ? 'bg-primary-brand text-white' :
                            product.badge === 'New' ? 'bg-accent-brand text-white' :
                            product.badge === 'Organic' ? 'bg-green-500 text-white' :
                            product.badge === 'Premium' ? 'bg-purple-500 text-white' :
                            product.badge === 'Limited' ? 'bg-orange-500 text-white' :
                            'bg-blue-500 text-white'
                          }`}>
                            {product.badge}
                          </Badge>
                        </div>

                        {/* Favorite Button */}
                        <button
                          onClick={() => toggleFavorite(product.id)}
                          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white shadow-sm transition-colors"
                        >
                          <Heart 
                            className={`w-4 h-4 ${
                              favorites.includes(product.id) 
                                ? 'text-red-500 fill-current' 
                                : 'text-gray-400 hover:text-red-500'
                            }`} 
                          />
                        </button>
                      </div>
                    </div>

                    {/* Product Info */}
                    <CardContent className="p-4 flex flex-col flex-grow">
                      {/* Title */}
                      <h3 className="text-base font-bold text-text mb-1 line-clamp-1 group-hover:text-primary-brand transition-colors">
                        {product.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                        {product.description}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3 h-3 ${
                                i < Math.floor(product.rating) 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-300'
                              }`} 
                            />
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>

                      {/* Ingredients */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {product.ingredients.slice(0, 2).map((ingredient, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs px-2 py-0 border-gray-200">
                            {ingredient}
                          </Badge>
                        ))}
                      </div>

                      {/* Price and Button - pushed to bottom */}
                      <div className="mt-auto space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold text-primary-brand">
                            ${product.price}
                          </span>
                          {product.originalPrice > product.price && (
                            <span className="text-xs text-muted-foreground line-through">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>

                        {/* Add to Cart Button */}
                        <Button className="w-full bg-primary-brand hover:bg-primary-brand/90 text-white text-sm py-2">
                          <Plus className="w-4 h-4 mr-1" />
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                    </Card>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <Button 
            size="lg" 
            variant="outline"
            className="border-accent-brand text-accent-brand hover:bg-accent-light px-6 py-3 text-base font-semibold rounded-full"
          >
            View All Products
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}

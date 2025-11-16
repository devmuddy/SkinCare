'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  Star, 
  Heart, 
  ShoppingBag, 
  Plus, 
  Minus,
  Check,
  Leaf,
  Shield,
  Sparkles,
  Share2
} from 'lucide-react';
import { Product } from '@/data/products';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleAddToCart = () => {
    // Add to cart logic here
    console.log(`Added ${quantity} of ${product.name} to cart`);
  };

  const handleBuyNow = () => {
    // Buy now logic here
    console.log(`Buying ${quantity} of ${product.name}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-primary-light/5 to-accent-light/10">
      {/* Navigation */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-primary-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="flex items-center gap-2 text-text hover:text-primary-brand"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Products
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-text hover:text-primary-brand">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsFavorite(!isFavorite)}
                className={`${isFavorite ? 'text-red-500' : 'text-text hover:text-primary-brand'}`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-lg">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-3 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                    selectedImage === index 
                      ? 'border-primary-brand' 
                      : 'border-gray-200 hover:border-primary-light'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            {/* Badge and Rating */}
            <div className="flex items-center gap-4">
              <Badge className={`text-xs px-3 py-1 ${
                product.badge === 'Best Seller' ? 'bg-primary-brand text-white' :
                product.badge === 'New' ? 'bg-accent-brand text-white' :
                product.badge === 'Organic' ? 'bg-green-500 text-white' :
                product.badge === 'Limited' ? 'bg-orange-500 text-white' :
                'bg-blue-500 text-white'
              }`}>
                {product.badge}
              </Badge>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) 
                        ? 'text-yellow-400 fill-current' 
                        : 'text-gray-300'
                    }`} 
                  />
                ))}
                <span className="text-sm text-muted-foreground ml-2">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
            </div>

            {/* Product Name */}
            <h1 className="text-3xl md:text-4xl font-bold text-text">
              {product.name}
            </h1>

            {/* Description */}
            <p className="text-muted-foreground text-lg leading-relaxed">
              {product.longDescription}
            </p>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-primary-brand">
                ${product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              )}
              {product.originalPrice > product.price && (
                <Badge variant="outline" className="text-green-600 border-green-600">
                  Save ${product.originalPrice - product.price}
                </Badge>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-text">Quantity:</span>
                <div className="flex items-center border border-primary-light rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="px-4 py-2 text-sm font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  className="flex-1 bg-primary-brand hover:bg-primary-brand/90 text-white"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="flex-1 border-accent-brand text-accent-brand hover:bg-accent-light"
                  onClick={handleBuyNow}
                >
                  Buy Now
                </Button>
              </div>
            </div>

            {/* Product Details */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-text">Size:</span>
                <span className="text-muted-foreground ml-2">{product.size}</span>
              </div>
              <div>
                <span className="font-medium text-text">Category:</span>
                <span className="text-muted-foreground ml-2">{product.category}</span>
              </div>
              <div>
                <span className="font-medium text-text">Skin Type:</span>
                <span className="text-muted-foreground ml-2">{product.skinType.join(', ')}</span>
              </div>
              <div>
                <span className="font-medium text-text">Stock:</span>
                <span className={`ml-2 ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16 space-y-8">
          {/* Benefits */}
          <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-text mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary-brand" />
                Key Benefits
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Ingredients */}
          <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-text mb-6 flex items-center gap-2">
                <Leaf className="w-6 h-6 text-green-500" />
                Key Ingredients
              </h3>
              <div className="flex flex-wrap gap-3">
                {product.ingredients.map((ingredient, index) => (
                  <Badge key={index} variant="outline" className="text-sm px-3 py-1">
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* How to Use */}
          <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-text mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-blue-500" />
                How to Use
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.howToUse}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

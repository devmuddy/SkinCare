'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Sparkles, 
  Heart, 
  Shield, 
  Leaf, 
  Clock, 
  Star,
  ArrowRight 
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Sparkles,
    title: "Facial Treatments",
    description: "Rejuvenating facials tailored to your skin type with premium organic products.",
    features: ["Deep cleansing", "Hydration therapy", "Anti-aging treatment"],
    duration: "60-90 min",
    price: "From $120",
    popular: true
  },
  {
    icon: Heart,
    title: "Spa Packages",
    description: "Complete wellness experiences combining multiple treatments for ultimate relaxation.",
    features: ["Full body massage", "Aromatherapy", "Meditation session"],
    duration: "2-3 hours",
    price: "From $250",
    popular: false
  },
  {
    icon: Shield,
    title: "Skin Consultation",
    description: "Professional skin analysis and personalized skincare routine recommendations.",
    features: ["Skin analysis", "Custom routine", "Product recommendations"],
    duration: "45 min",
    price: "From $80",
    popular: false
  },
  {
    icon: Leaf,
    title: "Organic Products",
    description: "Premium skincare products made with natural, organic ingredients.",
    features: ["100% natural", "Cruelty-free", "Eco-friendly packaging"],
    duration: "Ongoing",
    price: "From $45",
    popular: true
  }
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate cards on scroll
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(card, 
            { 
              opacity: 0, 
              y: 100,
              scale: 0.9
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-[var(--color-bg)] to-[var(--color-primary-light)]/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-accent-light text-accent-brand border-accent-brand/20 px-4 py-2 text-sm font-medium mb-4">
            <Star className="w-4 h-4 mr-2" />
            Our Services
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-text">Premium</span>{' '}
            <span className="text-primary-brand">Wellness</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience the perfect blend of luxury and natural healing with our comprehensive 
            range of skincare and wellness services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.title}
                ref={el => cardsRef.current[index] = el}
                className={`relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group h-full ${
                  service.popular ? 'ring-2 ring-primary-brand/20 bg-gradient-to-br from-white to-primary-light/20' : 'bg-white'
                }`}
              >
                {service.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-primary-brand text-white text-xs">
                      Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className={`w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center ${
                    service.popular ? 'bg-primary-brand' : 'bg-accent-light'
                  }`}>
                    <IconComponent className={`w-7 h-7 ${
                      service.popular ? 'text-white' : 'text-accent-brand'
                    }`} />
                  </div>
                  <CardTitle className="text-lg font-bold text-text">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0 flex flex-col h-full">
                  <ul className="space-y-2 mb-4 flex-grow">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary-brand rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1" />
                      {service.duration}
                    </div>
                    <div className="font-bold text-primary-brand text-sm">
                      {service.price}
                    </div>
                  </div>

                  <Button 
                    size="sm"
                    className={`w-full text-sm mt-auto ${
                      service.popular 
                        ? 'bg-primary-brand hover:bg-primary-brand/90 text-white' 
                        : 'bg-accent-light hover:bg-accent-brand text-accent-brand hover:text-white'
                    } transition-all duration-300`}
                  >
                    Book Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button 
            size="lg" 
            variant="outline"
            className="border-primary-brand text-primary-brand hover:bg-primary-light px-6 py-3 text-base font-semibold rounded-full"
          >
            View All Services
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Heart, 
  Leaf, 
  Shield, 
  Award,
  Users,
  Star,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Clock,
  Globe
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Customers" },
  { icon: Award, value: "5+", label: "Years Experience" },
  { icon: Star, value: "4.9/5", label: "Average Rating" },
  { icon: Leaf, value: "100%", label: "Natural Ingredients" }
];

const values = [
  {
    icon: Leaf,
    title: "Natural & Organic",
    description: "We use only the finest natural and organic ingredients, sourced sustainably from trusted suppliers."
  },
  {
    icon: Shield,
    title: "Cruelty-Free",
    description: "All our products are cruelty-free and never tested on animals. We believe in ethical beauty."
  },
  {
    icon: Heart,
    title: "Personalized Care",
    description: "Every treatment and product recommendation is tailored to your unique skin type and concerns."
  }
];

const achievements = [
  { icon: Award, text: "Certified Organic Products" },
  { icon: Shield, text: "Cruelty-Free Certified" },
  { icon: Globe, text: "Sustainable Packaging" },
  { icon: Star, text: "Premium Quality Standards" }
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const valuesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    const ctx = gsap.context(() => {
      // Animate main content
      gsap.fromTo(contentRef.current, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate stats with stagger
      gsap.fromTo(statsRef.current, 
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: statsRef.current[0],
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate values with stagger
      gsap.fromTo(valuesRef.current, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: valuesRef.current[0],
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isMounted]);

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-brand/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-brand/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Content */}
        <div ref={contentRef} className="text-center mb-16">
          <Badge variant="secondary" className="bg-primary-light text-primary-brand border-0 px-4 py-2 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            About Us
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-text">Your Journey to Beautiful Skin</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At our premium skincare and spa, we believe that beautiful skin starts with natural, 
            nourishing ingredients and personalized care.
          </p>
        </div>

        {/* Stats Grid - Modern Minimal Design */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={stat.label}
                ref={el => statsRef.current[index] = el}
                className="group relative bg-gradient-to-br from-primary-light/30 to-accent-light/30 rounded-3xl p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-brand/0 to-accent-brand/0 group-hover:from-primary-brand/5 group-hover:to-accent-brand/5 rounded-3xl transition-all duration-300"></div>
                <div className="relative">
                  <IconComponent className="w-10 h-10 text-primary-brand mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-3xl font-bold text-text mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Two Column Layout - Story & Values */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Our Story */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-text mb-4">Our Story</h3>
              <div className="w-16 h-1 bg-gradient-to-r from-primary-brand to-accent-brand rounded-full mb-6"></div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Founded with a passion for natural beauty and holistic wellness, we've dedicated ourselves 
              to creating products that not only transform your skin but also nurture your well-being.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every formula is meticulously crafted with the finest organic ingredients, combining ancient 
              wisdom with modern science to deliver visible results you can trust.
            </p>
            
            {/* Achievements List */}
            <div className="space-y-3 pt-4">
              {achievements.map((achievement) => {
                const IconComponent = achievement.icon;
                return (
                  <div key={achievement.text} className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center group-hover:bg-primary-brand/10 transition-colors duration-300">
                      <IconComponent className="w-5 h-5 text-primary-brand" />
                    </div>
                    <span className="text-sm font-medium text-text">{achievement.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Values */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-text mb-4">Core Values</h3>
              <div className="w-16 h-1 bg-gradient-to-r from-primary-brand to-accent-brand rounded-full mb-6"></div>
            </div>
            
            <div className="space-y-4">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <div 
                    key={value.title}
                    ref={el => valuesRef.current[index] = el}
                    className="group bg-gradient-to-br from-primary-light/20 to-accent-light/20 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-brand to-accent-brand rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-text mb-2">{value.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-primary-light/40 via-accent-light/40 to-primary-light/40 rounded-3xl p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-text mb-4">Ready to Transform Your Skin?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have discovered their natural glow with our premium products and personalized treatments.
          </p>
          <Button 
            size="lg" 
            className="bg-primary-brand hover:bg-primary-brand/90 text-white px-6 py-3 text-base font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Start Your Journey
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}

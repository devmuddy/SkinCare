'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SpaImage from '@/components/ui/SpaImage';
import { Sparkles, ArrowRight, Star, Play, Calendar, Heart } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useBooking } from '@/contexts/BookingContext';

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const { openBookingModal } = useBooking();
  
  const [isMounted, setIsMounted] = useState(false);
  const isMobile = useMediaQuery('(max-width: 639px)');

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    const ctx = gsap.context(() => {
      // Check if elements exist before animating
      const elements = [
        leftContentRef.current,
        rightImageRef.current,
        titleRef.current,
        subtitleRef.current,
        buttonRef.current,
        statsRef.current
      ].filter(Boolean);

      if (elements.length === 0) return;

      // Initial state
      gsap.set(elements, { opacity: 0, y: 30 });

      // Animate sections
      gsap.timeline()
        .to(leftContentRef.current, { opacity: 1, duration: 0.5, ease: "power2.out" })
        .to(rightImageRef.current, { opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.3")
        .to(titleRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.4")
        .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.6")
        .to(buttonRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4")
        .to(statsRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4");
    }, heroRef);

    return () => ctx.revert();
  }, [isMounted]);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[var(--color-bg)] via-white to-[var(--color-primary-light)]/5"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
          
          {/* Left Content */}
          <div ref={leftContentRef} className="space-y-8">
            <h1 
              ref={titleRef}
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
            >
              <span className="text-text">Transform Your Skin,</span>
              <br />
              <span className="text-primary-brand">Elevate Your Beauty</span>
            </h1>

            <p 
              ref={subtitleRef}
              className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              Experience luxury skincare treatments and premium products at LuxeSkin. 
              Our expert team is dedicated to helping you achieve radiant, healthy skin 
              through personalized spa experiences.
            </p>

            <div ref={buttonRef} className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary-brand hover:bg-primary-brand/90 text-white px-6 py-3 text-base font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={openBookingModal}
              >
                Book Your Treatment
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary-brand text-primary-brand hover:bg-primary-light px-6 py-3 text-base font-semibold rounded-full"
              >
                Explore Services
              </Button>
            </div>

            {/* Brand Statistics */}
            <div ref={statsRef} className="pt-8">
              {!isMounted ? (
                // Server-side fallback - always show 3 in a row
                <div className="flex justify-center items-center gap-8 lg:gap-12">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-text">500+</div>
                    <div className="text-sm text-muted-foreground">Happy Clients</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-text">5+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-text">20+</div>
                    <div className="text-sm text-muted-foreground">Premium Treatments</div>
                  </div>
                </div>
              ) : isMobile ? (
                // Mobile layout - 2-1
                <>
                  <div className="flex justify-center gap-8 mb-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-text">500+</div>
                      <div className="text-sm text-muted-foreground">Happy Clients</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-text">5+</div>
                      <div className="text-sm text-muted-foreground">Years Experience</div>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-text">20+</div>
                      <div className="text-sm text-muted-foreground">Premium Treatments</div>
                    </div>
                  </div>
                </>
              ) : (
                // Desktop layout - 3 in a row
                <div className="flex justify-center items-center gap-8 lg:gap-12">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-text">500+</div>
                    <div className="text-sm text-muted-foreground">Happy Clients</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-text">5+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-text">20+</div>
                    <div className="text-sm text-muted-foreground">Premium Treatments</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Image/Visual */}
          <div ref={rightImageRef} className="relative">
            <div className="relative">
              {/* Main spa treatment image */}
              <div className="relative w-full h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                <SpaImage className="w-full h-full" alt="Luxury facial treatment" />
                
                {/* "Available Now" Badge */}
                <div className="absolute top-6 right-6 bg-white rounded-lg px-4 py-2 shadow-lg flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-text">Available Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

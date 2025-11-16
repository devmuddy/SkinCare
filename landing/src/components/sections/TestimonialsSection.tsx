'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote, MessageCircle, ThumbsUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useEmblaCarousel from 'embla-carousel-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Director",
    image: "/api/placeholder/80/80",
    rating: 5,
    text: "The facial treatment was absolutely incredible! My skin has never looked better. The products are so gentle yet effective, and the staff made me feel so comfortable throughout the entire experience.",
    treatment: "Luxury Facial Treatment"
  },
  {
    id: 2,
    name: "Emily Chen",
    role: "Fashion Designer",
    image: "/api/placeholder/80/80",
    rating: 5,
    text: "I've been using their skincare products for 6 months now and the transformation is amazing. My skin is brighter, smoother, and I get compliments all the time. Worth every penny!",
    treatment: "Premium Skincare Routine"
  },
  {
    id: 3,
    name: "Jessica Martinez",
    role: "Yoga Instructor",
    image: "/api/placeholder/80/80",
    rating: 5,
    text: "The spa experience here is like nothing else. The atmosphere is so calming and the treatments are pure luxury. I leave feeling completely rejuvenated every time.",
    treatment: "Full Spa Package"
  },
  {
    id: 4,
    name: "Amanda Wilson",
    role: "Entrepreneur",
    image: "/api/placeholder/80/80",
    rating: 5,
    text: "The skin consultation was incredibly thorough and helpful. They really listened to my concerns and created a personalized routine that works perfectly for my skin type.",
    treatment: "Skin Consultation"
  },
  {
    id: 5,
    name: "Rachel Thompson",
    role: "Art Director",
    image: "/api/placeholder/80/80",
    rating: 5,
    text: "I love that all their products are natural and organic. My sensitive skin has never been happier. The quality is outstanding and the results speak for themselves.",
    treatment: "Organic Product Line"
  },
  {
    id: 6,
    name: "Lisa Anderson",
    role: "Life Coach",
    image: "/api/placeholder/80/80",
    rating: 5,
    text: "This place is a hidden gem! The staff is knowledgeable, the products are amazing, and the results are visible from the first use. I can't recommend them enough.",
    treatment: "Anti-Aging Treatment"
  }
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isMounted, setIsMounted] = useState(false);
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
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    const ctx = gsap.context(() => {
      // Animate cards on scroll with stagger
      gsap.fromTo(cardsRef.current, 
        { 
          opacity: 0, 
          y: 60,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current[0],
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isMounted]);

  useEffect(() => {
    if (emblaApi) {
      const updateButtonStates = () => {
        setPrevBtnDisabled(!emblaApi.canScrollPrev());
        setNextBtnDisabled(!emblaApi.canScrollNext());
      };

      updateButtonStates();
      emblaApi.on('select', updateButtonStates);
      emblaApi.on('reInit', updateButtonStates);
    }
  }, [emblaApi]);

  const scrollPrev = () => {
    if (emblaApi) emblaApi.scrollPrev();
  };

  const scrollNext = () => {
    if (emblaApi) emblaApi.scrollNext();
  };

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-primary-light/10 via-white to-accent-light/10 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary-brand/5 to-accent-brand/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-primary-light text-primary-brand border-0 px-4 py-2 text-sm font-medium mb-6">
            <MessageCircle className="w-4 h-4 mr-2" />
            Testimonials
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-text">Loved by Thousands</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from real customers who transformed their skin with our premium products and treatments.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mb-16">
          <div className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-1 mb-2">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="text-2xl font-bold text-text">4.9</span>
            </div>
            <div className="text-xs text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-1 mb-2">
              <ThumbsUp className="w-5 h-5 text-primary-brand" />
              <span className="text-2xl font-bold text-text">98%</span>
            </div>
            <div className="text-xs text-muted-foreground">Satisfied</div>
          </div>
          <div className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-1 mb-2">
              <MessageCircle className="w-5 h-5 text-accent-brand" />
              <span className="text-2xl font-bold text-text">10K+</span>
            </div>
            <div className="text-xs text-muted-foreground">Reviews</div>
          </div>
        </div>

        {/* Testimonials Carousel */}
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
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="flex-none w-full sm:w-1/2 lg:w-1/3">
                  <div 
                    ref={el => cardsRef.current[index] = el}
                    className="group relative h-full"
                  >
                    <Card className="relative h-full overflow-hidden border-0 bg-white/80 backdrop-blur-sm hover:bg-white shadow-md hover:shadow-xl transition-all duration-300">
                      {/* Gradient Border Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-brand/10 to-accent-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                      
                      <CardContent className="relative p-6">
                        {/* Rating Stars */}
                        <div className="flex items-center gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star 
                              key={i} 
                              className="w-4 h-4 text-yellow-400 fill-current" 
                            />
                          ))}
                        </div>

                        {/* Testimonial Text */}
                        <p className="text-sm text-muted-foreground mb-6 leading-relaxed line-clamp-4">
                          "{testimonial.text}"
                        </p>

                        {/* Treatment Badge */}
                        <div className="mb-6">
                          <Badge variant="outline" className="text-xs bg-primary-light/30 border-primary-brand/20 text-primary-brand px-2 py-1">
                            {testimonial.treatment}
                          </Badge>
                        </div>

                        {/* Divider */}
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-brand/20 to-transparent mb-6"></div>

                        {/* Customer Info */}
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary-brand to-accent-brand rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                            <span className="text-white font-bold text-sm">
                              {testimonial.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-text text-sm truncate">{testimonial.name}</div>
                            <div className="text-xs text-muted-foreground truncate">{testimonial.role}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-primary-light/40 via-accent-light/40 to-primary-light/40 rounded-3xl p-8">
          <Quote className="w-12 h-12 text-primary-brand/30 mx-auto mb-4" />
          <h3 className="text-xl md:text-2xl font-bold text-text mb-2">Join Our Happy Customers</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-xl mx-auto">
            Experience the transformation that thousands of customers have already discovered. Your journey to radiant skin starts here.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm">
            <div className="flex items-center gap-1 text-primary-brand font-medium">
              <Star className="w-4 h-4 fill-current" />
              <span>4.9/5 Rating</span>
            </div>
            <span className="text-muted-foreground">•</span>
            <div className="flex items-center gap-1 text-accent-brand font-medium">
              <ThumbsUp className="w-4 h-4" />
              <span>10,000+ Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

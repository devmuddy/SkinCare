'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Menu, 
  X, 
  ShoppingBag, 
  Heart,
  Sparkles,
  Phone,
  User
} from 'lucide-react';
import { gsap } from 'gsap';
import { useBooking } from '@/contexts/BookingContext';

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Products', href: '#products' },
  { name: 'About', href: '#about' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' }
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { openBookingModal } = useBooking();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navigation.map(item => item.href.substring(1));
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-primary-light/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary-brand to-accent-brand rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-text">LuxeSkin</h1>
              <p className="text-xs text-muted-foreground -mt-1 hidden sm:block">Premium Skincare</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                    isActive 
                      ? 'text-primary-brand bg-primary-light/20' 
                      : 'text-text hover:text-primary-brand hover:bg-primary-light/10'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="text-text hover:text-primary-brand hover:bg-primary-light/10">
              <User className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-text hover:text-primary-brand hover:bg-primary-light/10">
              <Heart className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-text hover:text-primary-brand hover:bg-primary-light/10 relative">
              <ShoppingBag className="w-4 h-4" />
              <Badge className="absolute -top-1 -right-1 w-4 h-4 p-0 text-xs bg-accent-brand text-white rounded-full">
                2
              </Badge>
            </Button>
            <Button 
              size="sm" 
              className="bg-primary-brand hover:bg-primary-brand/90 text-white px-4 py-2 text-sm font-medium"
              onClick={openBookingModal}
            >
              <Phone className="w-4 h-4 mr-2" />
              Book Now
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center space-x-2 lg:hidden">
            <Button variant="ghost" size="sm" className="text-text hover:text-primary-brand p-2">
              <ShoppingBag className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-text hover:text-primary-brand p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="px-4 pt-4 pb-6 space-y-2 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl mt-2 mx-4 border border-primary-light/20">
              {navigation.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`block w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive 
                        ? 'text-primary-brand bg-primary-light/20' 
                        : 'text-text hover:text-primary-brand hover:bg-primary-light/10'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
              
              {/* Mobile Actions */}
              <div className="border-t border-primary-light/20 pt-4 mt-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-primary-light text-text hover:text-primary-brand hover:bg-primary-light/10"
                  >
                    <User className="w-4 h-4 mr-2" />
                    Account
                  </Button>
                  <Button 
                    size="sm" 
                    className="bg-primary-brand hover:bg-primary-brand/90 text-white"
                    onClick={openBookingModal}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  Mail, 
  Phone, 
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Heart,
  Leaf,
  Shield
} from 'lucide-react';

const footerLinks = {
  services: [
    { name: 'Facial Treatments', href: '#' },
    { name: 'Spa Packages', href: '#' },
    { name: 'Skin Consultation', href: '#' },
    { name: 'Anti-Aging Treatments', href: '#' }
  ],
  products: [
    { name: 'Skincare Products', href: '#' },
    { name: 'Organic Collection', href: '#' },
    { name: 'Gift Sets', href: '#' },
    { name: 'Limited Edition', href: '#' }
  ],
  company: [
    { name: 'About Us', href: '#' },
    { name: 'Our Story', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Press', href: '#' }
  ],
  support: [
    { name: 'Contact Us', href: '#' },
    { name: 'FAQ', href: '#' },
    { name: 'Shipping Info', href: '#' },
    { name: 'Returns', href: '#' }
  ]
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' }
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary-light/10 via-white to-accent-light/10 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-brand/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-brand/5 rounded-full blur-3xl"></div>
      
      {/* Main Footer Content */}
      <div className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-brand to-accent-brand rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-text">LuxeSkin</h2>
                  <p className="text-sm text-muted-foreground">Premium Skincare</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-8 leading-relaxed text-sm">
                Transform your skincare routine with our premium collection of natural, 
                organic products designed to nourish and rejuvenate your skin.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4 mr-3 text-primary-brand flex-shrink-0" />
                  <span>123 Beauty Lane, Wellness District, NY 10001</span>
                </div>
                <div className="flex items-center text-muted-foreground text-sm">
                  <Phone className="w-4 h-4 mr-3 text-primary-brand flex-shrink-0" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-muted-foreground text-sm">
                  <Mail className="w-4 h-4 mr-3 text-primary-brand flex-shrink-0" />
                  <span>hello@luxeskin.com</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-3">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <Button
                      key={social.name}
                      variant="ghost"
                      size="sm"
                      className="w-11 h-11 p-0 text-muted-foreground hover:text-primary-brand hover:bg-primary-light rounded-xl"
                    >
                      <IconComponent className="w-5 h-5" />
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-bold text-text mb-6 text-sm">Services</h3>
              <ul className="space-y-4">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="text-muted-foreground hover:text-primary-brand transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="font-bold text-text mb-6 text-sm">Products</h3>
              <ul className="space-y-4">
                {footerLinks.products.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="text-muted-foreground hover:text-primary-brand transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-bold text-text mb-6 text-sm">Company</h3>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="text-muted-foreground hover:text-primary-brand transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>


      {/* Bottom Bar */}
      <div className="border-t border-primary-light/20 py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-muted-foreground text-sm">
              © 2024 LuxeSkin. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary-brand transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary-brand transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary-brand transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

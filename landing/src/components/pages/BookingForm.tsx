'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowLeft,
  Check,
  Sparkles,
  Heart,
  Star
} from 'lucide-react';
import { format, addDays, isToday, isTomorrow, startOfDay, isAfter, isBefore } from 'date-fns';

interface TimeSlot {
  time: string;
  available: boolean;
}

interface Service {
  id: number;
  name: string;
  duration: number;
  price: number;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    id: 1,
    name: "Signature Facial",
    duration: 60,
    price: 120,
    description: "Deep cleansing, exfoliation, and hydrating mask treatment",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
  },
  {
    id: 2,
    name: "Anti-Aging Treatment",
    duration: 90,
    price: 180,
    description: "Advanced anti-aging facial with premium serums and massage",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
  },
  {
    id: 3,
    name: "Hydrating Facial",
    duration: 45,
    price: 95,
    description: "Intensive hydration treatment for dry and dehydrated skin",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
  },
  {
    id: 4,
    name: "Acne Treatment",
    duration: 75,
    price: 140,
    description: "Specialized treatment for acne-prone skin with deep cleansing",
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
  }
];

const timeSlots: TimeSlot[] = [
  { time: "09:00", available: true },
  { time: "10:00", available: true },
  { time: "11:00", available: false },
  { time: "12:00", available: true },
  { time: "13:00", available: true },
  { time: "14:00", available: false },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
  { time: "18:00", available: false }
];

export default function BookingForm() {
  const router = useRouter();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  const [availableDates, setAvailableDates] = useState<Date[]>([]);

  useEffect(() => {
    // Generate available dates for the next 30 days
    const dates: Date[] = [];
    const today = startOfDay(new Date());
    
    for (let i = 0; i < 30; i++) {
      const date = addDays(today, i);
      // Skip Sundays (assuming spa is closed on Sundays)
      if (date.getDay() !== 0) {
        dates.push(date);
      }
    }
    
    setAvailableDates(dates);
  }, []);

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setCurrentStep(2);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
    setCurrentStep(3);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setCurrentStep(4);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle booking submission
    console.log('Booking submitted:', {
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      customer: formData
    });
    
    // Show success message or redirect
    alert('Booking confirmed! We will contact you shortly.');
    router.push('/');
  };

  const getDateLabel = (date: Date) => {
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM d');
  };

  const getDayOfWeek = (date: Date) => {
    return format(date, 'EEEE');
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
              Back
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-brand to-accent-brand rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text">LuxeSkin</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step 
                    ? 'bg-primary-brand text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {currentStep > step ? <Check className="w-4 h-4" /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-16 h-0.5 ${
                    currentStep > step ? 'bg-primary-brand' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 space-x-16 text-sm">
            <span className={currentStep >= 1 ? 'text-primary-brand font-medium' : 'text-gray-500'}>
              Service
            </span>
            <span className={currentStep >= 2 ? 'text-primary-brand font-medium' : 'text-gray-500'}>
              Date
            </span>
            <span className={currentStep >= 3 ? 'text-primary-brand font-medium' : 'text-gray-500'}>
              Time
            </span>
            <span className={currentStep >= 4 ? 'text-primary-brand font-medium' : 'text-gray-500'}>
              Details
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-text flex items-center gap-2">
                    <Heart className="w-6 h-6 text-primary-brand" />
                    Choose Your Service
                  </CardTitle>
                  <CardDescription>
                    Select the perfect treatment for your skincare needs
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => handleServiceSelect(service)}
                      className="p-4 border border-primary-light/20 rounded-xl hover:border-primary-brand hover:bg-primary-light/5 transition-all duration-200 cursor-pointer group"
                    >
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={service.image}
                            alt={service.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-text group-hover:text-primary-brand transition-colors">
                            {service.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {service.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="w-4 h-4" />
                              {service.duration} min
                            </div>
                            <div className="text-primary-brand font-semibold">
                              ${service.price}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {currentStep === 2 && (
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-text flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-primary-brand" />
                    Select Date
                  </CardTitle>
                  <CardDescription>
                    Choose your preferred appointment date
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {availableDates.slice(0, 20).map((date) => (
                      <button
                        key={date.toISOString()}
                        onClick={() => handleDateSelect(date)}
                        className="p-3 border border-primary-light/20 rounded-lg hover:border-primary-brand hover:bg-primary-light/5 transition-all duration-200 text-center group"
                      >
                        <div className="text-sm font-medium text-text group-hover:text-primary-brand">
                          {getDateLabel(date)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {getDayOfWeek(date)}
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 3 && (
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-text flex items-center gap-2">
                    <Clock className="w-6 h-6 text-primary-brand" />
                    Select Time
                  </CardTitle>
                  <CardDescription>
                    Choose your preferred appointment time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.time}
                        onClick={() => slot.available && handleTimeSelect(slot.time)}
                        disabled={!slot.available}
                        className={`p-3 border rounded-lg transition-all duration-200 text-center ${
                          slot.available
                            ? 'border-primary-light/20 hover:border-primary-brand hover:bg-primary-light/5 text-text'
                            : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <div className="text-sm font-medium">{slot.time}</div>
                        {!slot.available && (
                          <div className="text-xs">Booked</div>
                        )}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 4 && (
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-text flex items-center gap-2">
                    <User className="w-6 h-6 text-primary-brand" />
                    Your Details
                  </CardTitle>
                  <CardDescription>
                    Please provide your contact information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text mb-2">
                          Full Name *
                        </label>
                        <Input
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text mb-2">
                          Phone Number *
                        </label>
                        <Input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="Enter your phone number"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="Enter your email address"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Special Requests or Notes
                      </label>
                      <Textarea
                        value={formData.notes}
                        onChange={(e) => handleInputChange('notes', e.target.value)}
                        placeholder="Any special requests or notes for your appointment..."
                        rows={3}
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary-brand hover:bg-primary-brand/90 text-white"
                    >
                      Confirm Booking
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-text">
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedService && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-text">Service</h4>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden">
                        <img
                          src={selectedService.image}
                          alt={selectedService.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium text-text">{selectedService.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {selectedService.duration} min • ${selectedService.price}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedDate && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-text">Date</h4>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                    </div>
                  </div>
                )}

                {selectedTime && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-text">Time</h4>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {selectedTime}
                    </div>
                  </div>
                )}

                {selectedService && (
                  <div className="border-t border-primary-light/20 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-text">Total</span>
                      <span className="text-xl font-bold text-primary-brand">
                        ${selectedService.price}
                      </span>
                    </div>
                  </div>
                )}

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>123 Beauty Lane, Wellness District</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

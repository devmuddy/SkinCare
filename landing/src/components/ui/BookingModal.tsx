'use client';

import { useState, useEffect } from 'react';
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
  X,
  Check,
  Sparkles,
  Heart,
  Star
} from 'lucide-react';
import { format, addDays, isToday, isTomorrow, startOfDay } from 'date-fns';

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

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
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

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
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
    if (isOpen) {
      // Reset form when modal opens
      setSelectedService(null);
      setSelectedDate(null);
      setSelectedTime(null);
      setCurrentStep(1);
      setFormData({ name: '', email: '', phone: '', notes: '' });
    }
  }, [isOpen]);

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
    setCurrentStep(5); // Go to confirmation step
  };

  const handleConfirmBooking = () => {
    // Handle final booking submission
    console.log('Booking confirmed:', {
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      customer: formData
    });
    
    // Show success message
    alert('Booking confirmed! We will contact you shortly.');
    onClose();
  };

  const getDateLabel = (date: Date) => {
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM d');
  };

  const getDayOfWeek = (date: Date) => {
    return format(date, 'EEEE');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-6xl max-h-[95vh] sm:max-h-[90vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-primary-light/20 px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-primary-brand to-accent-brand rounded-lg sm:rounded-xl flex items-center justify-center">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-text">Book Your Appointment</h2>
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">LuxeSkin Spa & Wellness</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-muted-foreground hover:text-text p-2"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-primary-light/20">
          <div className="flex items-center justify-center space-x-1 sm:space-x-2">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium ${
                  currentStep >= step 
                    ? 'bg-primary-brand text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {currentStep > step ? <Check className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4" /> : step}
                </div>
                {step < 5 && (
                  <div className={`w-4 sm:w-6 lg:w-12 h-0.5 ${
                    currentStep > step ? 'bg-primary-brand' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-2 sm:mt-3 space-x-4 sm:space-x-8 lg:space-x-12 text-xs sm:text-sm">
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
            <span className={currentStep >= 5 ? 'text-primary-brand font-medium' : 'text-gray-500'}>
              Confirm
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 pb-8">
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-text mb-2">Choose Your Service</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">Select the perfect treatment for your skincare needs</p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => handleServiceSelect(service)}
                      className="p-3 sm:p-4 border border-primary-light/20 rounded-lg sm:rounded-xl hover:border-primary-brand hover:bg-primary-light/5 transition-all duration-200 cursor-pointer group"
                    >
                      <div className="flex gap-3 sm:gap-4">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={service.image}
                            alt={service.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-base sm:text-lg font-semibold text-text group-hover:text-primary-brand transition-colors">
                            {service.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-muted-foreground mb-2">
                            {service.description}
                          </p>
                          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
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
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-text mb-2">Select Date</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">Choose your preferred appointment date</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 sm:gap-3">
                  {availableDates.slice(0, 16).map((date) => (
                    <button
                      key={date.toISOString()}
                      onClick={() => handleDateSelect(date)}
                      className="p-2 sm:p-3 border border-primary-light/20 rounded-lg hover:border-primary-brand hover:bg-primary-light/5 transition-all duration-200 text-center group"
                    >
                      <div className="text-xs sm:text-sm font-medium text-text group-hover:text-primary-brand">
                        {getDateLabel(date)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {getDayOfWeek(date)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-text mb-2">Select Time</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">Choose your preferred appointment time</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => slot.available && handleTimeSelect(slot.time)}
                      disabled={!slot.available}
                      className={`p-2 sm:p-3 border rounded-lg transition-all duration-200 text-center ${
                        slot.available
                          ? 'border-primary-light/20 hover:border-primary-brand hover:bg-primary-light/5 text-text'
                          : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-medium">{slot.time}</div>
                      {!slot.available && (
                        <div className="text-xs">Booked</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-text mb-2">Your Details</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">Please provide your contact information</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text mb-1 sm:mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Enter your full name"
                        required
                        className="text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text mb-1 sm:mb-2">
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="Enter your phone number"
                        required
                        className="text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1 sm:mb-2">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1 sm:mb-2">
                      Special Requests or Notes
                    </label>
                    <Textarea
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      placeholder="Any special requests or notes for your appointment..."
                      rows={3}
                      className="text-sm"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-3 sm:pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(3)}
                      className="flex-1 order-2 sm:order-1"
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 bg-primary-brand hover:bg-primary-brand/90 text-white order-1 sm:order-2"
                    >
                      Continue
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-4 sm:space-y-6">
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-text mb-2">Confirm Your Booking</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">Please review your appointment details before confirming</p>
                </div>

                <div className="bg-gradient-to-br from-primary-light/10 to-accent-light/10 rounded-2xl p-4 sm:p-6 border border-primary-light/20">
                  <h4 className="text-lg sm:text-xl font-bold text-text mb-3 sm:mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary-brand" />
                    Booking Summary
                  </h4>
                  
                  <div className="space-y-3 sm:space-y-4">
                    {selectedService && (
                      <div className="flex items-center gap-3 sm:gap-4 p-3 bg-white/60 rounded-xl">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={selectedService.image}
                            alt={selectedService.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h5 className="text-base sm:text-lg font-bold text-text mb-1">{selectedService.name}</h5>
                          <p className="text-xs sm:text-sm text-muted-foreground mb-2">{selectedService.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="w-4 h-4" />
                              {selectedService.duration} minutes
                            </div>
                            <div className="text-primary-brand font-bold text-lg">
                              ${selectedService.price}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedDate && (
                        <div className="p-3 bg-white/60 rounded-xl">
                          <h6 className="font-semibold text-text mb-1 flex items-center gap-2 text-sm">
                            <Calendar className="w-4 h-4 text-primary-brand" />
                            Appointment Date
                          </h6>
                          <p className="text-sm text-muted-foreground">
                            {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                          </p>
                        </div>
                      )}

                      {selectedTime && (
                        <div className="p-3 bg-white/60 rounded-xl">
                          <h6 className="font-semibold text-text mb-1 flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-primary-brand" />
                            Appointment Time
                          </h6>
                          <p className="text-sm text-muted-foreground">{selectedTime}</p>
                        </div>
                      )}
                    </div>

                    <div className="p-3 bg-white/60 rounded-xl">
                      <h6 className="font-semibold text-text mb-2 flex items-center gap-2 text-sm">
                        <User className="w-4 h-4 text-primary-brand" />
                        Your Information
                      </h6>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-muted-foreground">Name:</span>
                          <span className="ml-2 font-medium text-text">{formData.name}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Phone:</span>
                          <span className="ml-2 font-medium text-text">{formData.phone}</span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-muted-foreground">Email:</span>
                          <span className="ml-2 font-medium text-text">{formData.email}</span>
                        </div>
                        {formData.notes && (
                          <div className="sm:col-span-2">
                            <span className="text-muted-foreground">Notes:</span>
                            <p className="mt-1 text-text">{formData.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1 p-3 bg-white/60 rounded-xl">
                        <h6 className="font-semibold text-text mb-1 flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-primary-brand" />
                          Location
                        </h6>
                        <p className="text-sm text-muted-foreground">123 Beauty Lane, Wellness District</p>
                        <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                      </div>
                      
                      {selectedService && (
                        <div className="p-3 bg-gradient-to-br from-primary-brand/10 to-accent-brand/10 rounded-xl border border-primary-brand/20">
                          <h6 className="font-semibold text-text mb-1 text-sm">Total Amount</h6>
                          <div className="text-xl sm:text-2xl font-bold text-primary-brand">
                            ${selectedService.price}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Payment due at appointment</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(4)}
                    className="flex-1 order-2 sm:order-1"
                  >
                    Back to Edit
                  </Button>
                  <Button
                    type="button"
                    onClick={handleConfirmBooking}
                    className="flex-1 bg-primary-brand hover:bg-primary-brand/90 text-white order-1 sm:order-2 text-base sm:text-lg font-semibold py-3 sm:py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Book Now
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Types and interfaces for Beauty World Salon application structure.
 */

export type ServiceCategory = 'skin' | 'hair' | 'grooming' | 'makeup';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  price: number; // Stated in Rupees (PKR / INR) - appropriate for India (Dumka, Jharkhand)
  duration: string;
  isPopular?: boolean;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  serviceReceived: string;
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface BookingDetails {
  customerName: string;
  customerPhone: string;
  appointmentDate: string;
  appointmentTime: string;
  selectedServiceIds: string[];
  specialInstructions?: string;
}

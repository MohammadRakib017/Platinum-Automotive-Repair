export interface Service {
  name: string;
  category: 'General' | 'Diagnostic' | 'Maintenance' | 'Brakes' | 'Tires' | 'Engine & Electrical' | 'Heating & A/C' | 'System Specific';
  description: string;
}

export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  notes?: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  serviceNeeded: string;
  description: string;
  status: 'Pending' | 'Responded';
  createdAt: string;
}

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  serviceReceived: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

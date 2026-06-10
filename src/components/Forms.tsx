import { useState, ChangeEvent, FormEvent } from 'react';
import { Calendar, Clock, CheckCircle2, AlertTriangle, ChevronRight, Sliders, FileText, Send, PhoneCall } from 'lucide-react';
import { SERVICES } from '../data';

// --- APPOINTMENT BOOKING FORM ---
interface AppointmentFormProps {
  onSuccess: (data: any) => void;
  defaultService?: string;
}

export function AppointmentForm({ onSuccess, defaultService = "" }: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: defaultService || 'General Auto Repair',
    date: '',
    time: '08:00 AM',
    vehicleYear: '',
    vehicleMake: '',
    vehicleModel: '',
    notes: ''
  });

  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Filter service names
  const serviceOptions = SERVICES.map(s => s.name).sort();

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const validateStep1 = () => {
    if (!formData.name.trim()) return 'Please enter your beautiful name.';
    if (!formData.email.trim() || !formData.email.includes('@')) return 'Please provide a valid email address.';
    if (!formData.phone.trim()) return 'A phone number is required so we can contact you.';
    return '';
  };

  const validateStep2 = () => {
    if (!formData.vehicleYear || !formData.vehicleMake.trim() || !formData.vehicleModel.trim()) {
      return 'Please complete all vehicle info elements.';
    }
    const yearNum = parseInt(formData.vehicleYear);
    if (isNaN(yearNum) || yearNum < 1920 || yearNum > 2027) {
      return 'Please enter a valid vehicle year (e.g., 2018).';
    }
    return '';
  };

  const validateStep3 = () => {
    if (!formData.date) return 'Please choose a preferred maintenance date.';
    if (!formData.time) return 'Please choose an arrival slot.';
    return '';
  };

  const handleNextStep = () => {
    let err = '';
    if (step === 1) err = validateStep1();
    if (step === 2) err = validateStep2();

    if (err) {
      setError(err);
    } else {
      setStep(prev => prev + 1);
      setError('');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const finalErr = validateStep3();
    if (finalErr) {
      setError(finalErr);
      return;
    }

    setIsSubmitted(true);
    // Persist in localStorage for simulation
    const existing = JSON.parse(localStorage.getItem('platinum_appointments') || '[]');
    const newAppointment = {
      id: 'PT-' + Math.floor(100000 + Math.random() * 900000),
      ...formData,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('platinum_appointments', JSON.stringify([newAppointment, ...existing]));
    
    setTimeout(() => {
      onSuccess(newAppointment);
    }, 400);
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#161616] border border-neutral-800 rounded-lg p-8 text-center flex flex-col items-center justify-center min-h-[450px]">
        <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
          <CheckCircle2 size={36} className="animate-bounce" />
        </div>
        <h3 className="font-display font-bold text-2xl text-white mb-2">Request Submitted Successfully</h3>
        <p className="text-neutral-400 max-w-sm text-sm mb-6 leading-relaxed">
          Thank you, <strong className="text-white">{formData.name}</strong>. Our service coordinators will call you at <strong className="text-white">{formData.phone}</strong> shortly to finalize your custom service slot on <strong className="text-white">{formData.date}</strong>.
        </p>
        <div className="w-full bg-neutral-900 border border-neutral-800 rounded-md p-4 text-left text-xs text-neutral-400 space-y-2.5 max-w-md">
          <div className="flex justify-between border-b border-neutral-800/80 pb-2">
            <span className="font-semibold uppercase text-neutral-500">Service Assigned</span>
            <span className="text-white font-medium">{formData.service}</span>
          </div>
          <div className="flex justify-between border-b border-neutral-800/80 pb-2">
            <span className="font-semibold uppercase text-neutral-500">Vehicle Profile</span>
            <span className="text-[#D9D9D9]">{formData.vehicleYear} {formData.vehicleMake} {formData.vehicleModel}</span>
          </div>
          <div className="flex justify-between border-b border-neutral-800/80 pb-2">
            <span className="font-semibold uppercase text-neutral-500">Requested Arrival</span>
            <span className="text-white">{formData.date} at {formData.time}</span>
          </div>
          <div className="flex justify-between pt-1">
            <span className="font-semibold uppercase text-neutral-500">Shop Status</span>
            <span className="text-emerald-400 font-semibold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Awaiting Call
            </span>
          </div>
        </div>
        
        <button 
          onClick={() => {
            setFormData({
              name: '',
              email: '',
              phone: '',
              service: 'General Auto Repair',
              date: '',
              time: '08:00 AM',
              vehicleYear: '',
              vehicleMake: '',
              vehicleModel: '',
              notes: ''
            });
            setStep(1);
            setIsSubmitted(false);
          }}
          className="mt-8 text-xs text-[#D9D9D9] hover:text-white underline cursor-pointer"
        >
          Request Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div id="appointment-form-inner" className="bg-[#161616] border border-neutral-800 rounded-xl p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
      {/* Steps Indicator */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-neutral-800/80">
        <div className="flex items-center gap-2">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${step >= 1 ? 'bg-white text-black font-bold' : 'bg-neutral-800 text-neutral-500'}`}>1</span>
          <span className="text-xs font-medium text-neutral-300 hidden sm:inline">Contact</span>
        </div>
        <div className="w-8 h-[1px] bg-neutral-800" />
        <div className="flex items-center gap-2">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${step >= 2 ? 'bg-white text-black font-bold' : 'bg-neutral-800 text-neutral-500'}`}>2</span>
          <span className="text-xs font-medium text-neutral-300 hidden sm:inline">Vehicle</span>
        </div>
        <div className="w-8 h-[1px] bg-neutral-800" />
        <div className="flex items-center gap-2">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${step >= 3 ? 'bg-white text-black font-bold' : 'bg-neutral-800 text-neutral-500'}`}>3</span>
          <span className="text-xs font-medium text-neutral-300 hidden sm:inline">Service & Time</span>
        </div>
      </div>

      {error && (
        <div className="mb-5 bg-red-950/30 border border-red-900 rounded-md p-3.5 flex items-start gap-2.5 text-xs text-red-300">
          <AlertTriangle size={16} className="text-red-400 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <h4 className="font-display font-semibold text-white text-lg">Contact Information</h4>
            <p className="text-xs text-neutral-400 leading-relaxed mb-4">
              Enter your vital communication coordinates below. Your privacy is paramount; we only use this information to organize and verify your automotive repair appointment.
            </p>
            <div className="space-y-1">
              <label htmlFor="appt-name" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Full Name</label>
              <input
                id="appt-name"
                name="name"
                type="text"
                placeholder="e.g. Robert Henderson"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-md px-4 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none"
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="appt-email" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Email Address</label>
                <input
                  id="appt-email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-md px-4 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none"
                  required
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="appt-phone" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Phone Number</label>
                <input
                  id="appt-phone"
                  name="phone"
                  type="tel"
                  placeholder="e.g. +1 (905) 555-0199"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-md px-4 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none"
                  required
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleNextStep}
              className="w-full mt-4 bg-white text-black py-3 rounded-md hover:bg-[#D9D9D9] active:bg-white transition-all font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
            >
              Next: Vehicle Profile <ChevronRight size={14} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <h4 className="font-display font-semibold text-white text-lg">Vehicle Information</h4>
            <p className="text-xs text-neutral-400 leading-relaxed mb-4">
              Providing highly precise vehicle details ensures our mechanics pre-order the correct diagnostic systems and replacement filters in advance of your slot.
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="col-span-1 space-y-1">
                <label htmlFor="appt-year" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Year</label>
                <input
                  id="appt-year"
                  name="vehicleYear"
                  type="number"
                  placeholder="2018"
                  min="1950"
                  max="2027"
                  value={formData.vehicleYear}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-md px-3 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none"
                  required
                />
              </div>
              <div className="col-span-1 space-y-1">
                <label htmlFor="appt-make" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Make</label>
                <input
                  id="appt-make"
                  name="vehicleMake"
                  type="text"
                  placeholder="e.g. Honda"
                  value={formData.vehicleMake}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-md px-3 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none"
                  required
                />
              </div>
              <div className="col-span-1 space-y-1">
                <label htmlFor="appt-model" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Model</label>
                <input
                  id="appt-model"
                  name="vehicleModel"
                  type="text"
                  placeholder="e.g. Civic"
                  value={formData.vehicleModel}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-md px-3 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none"
                  required
                />
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white py-3 rounded-md hover:bg-neutral-800 transition-all font-semibold text-xs uppercase tracking-widest"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                className="w-2/3 bg-white text-black py-3 rounded-md hover:bg-[#D9D9D9] active:bg-white transition-all font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                Next: Choose Service <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <h4 className="font-display font-semibold text-white text-lg">Services & Requested Schedule</h4>
            <div className="space-y-1">
              <label htmlFor="appt-service" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Select Main Service</label>
              <select
                id="appt-service"
                name="service"
                value={formData.service}
                onChange={handleInputChange}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-md px-4 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none"
              >
                {serviceOptions.map((service, index) => (
                  <option key={index} value={service} className="bg-[#111111]">
                    {service}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="appt-date" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Preferred Date</label>
                <div className="relative">
                  <input
                    id="appt-date"
                    name="date"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-md pl-4 pr-10 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none"
                    required
                  />
                  <Calendar size={16} className="absolute right-3.5 top-3.5 text-neutral-500 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-1">
                <label htmlFor="appt-time" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Preferred Time Slot</label>
                <div className="relative">
                  <select
                    id="appt-time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-md pl-4 pr-10 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none"
                  >
                    <option value="08:00 AM">08:00 AM (Early Intake)</option>
                    <option value="10:00 AM">10:00 AM (Mid-Morning)</option>
                    <option value="12:00 PM">12:00 PM (Noon Drop-Off)</option>
                    <option value="02:00 PM">02:00 PM (Mid-Afternoon)</option>
                    <option value="04:00 PM">04:00 PM (Late Shift)</option>
                  </select>
                  <Clock size={16} className="absolute right-3.5 top-3.5 text-neutral-500 pointer-events-none" />
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <label htmlFor="appt-notes" className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">Additional Repair Notes (Optional)</label>
              <textarea
                id="appt-notes"
                name="notes"
                rows={3}
                placeholder="Mention any rattling, squeaking noises, leaks, code numbers, or specific requests..."
                value={formData.notes}
                onChange={handleInputChange}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-md px-4 py-2.5 text-sm text-white focus:border-[#D9D9D9] focus:ring-1 focus:ring-[#D9D9D9] transition-all outline-none resize-none"
              />
            </div>
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white py-3 rounded-md hover:bg-neutral-800 transition-all font-semibold text-xs uppercase tracking-widest"
              >
                Back
              </button>
              <button
                type="submit"
                className="w-2/3 bg-white text-black py-3 rounded-md hover:bg-[#D9D9D9] active:bg-white transition-all font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                Submit Request <Send size={13} />
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}


// --- ESTIMATE REQUEST FORM ---
interface QuoteFormProps {
  onSuccess: (data: any) => void;
}

export function QuoteForm({ onSuccess }: QuoteFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleYear: '',
    vehicleMake: '',
    vehicleModel: '',
    serviceNeeded: 'Brake Inspection & Repair',
    description: ''
  });

  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Filter service names
  const serviceOptions = SERVICES.map(s => s.name).sort();

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError('Please fill in all core contact fields.');
      return;
    }
    if (!formData.vehicleYear || !formData.vehicleMake.trim() || !formData.vehicleModel.trim()) {
      setError('Please provide full vehicle characteristics for an accurate quote.');
      return;
    }
    if (!formData.description.trim()) {
      setError('Please describe the mechanical symptoms or required parts.');
      return;
    }

    setIsSubmitted(true);
    const existing = JSON.parse(localStorage.getItem('platinum_quotes') || '[]');
    const newQuote = {
      id: 'QT-' + Math.floor(100000 + Math.random() * 900000),
      ...formData,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('platinum_quotes', JSON.stringify([newQuote, ...existing]));

    setTimeout(() => {
      onSuccess(newQuote);
    }, 400);
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#161616] border border-neutral-800 rounded-lg p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-[#D9D9D9] mb-5">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="font-display font-bold text-xl text-white mb-2">Quote Request Logged</h3>
        <p className="text-neutral-400 max-w-sm text-sm mb-6 leading-relaxed">
          Thanks for reaching out, <strong className="text-white">{formData.name}</strong>. Our certified estimators are looking over our parts inventories and will contact you via <strong className="text-white">{formData.email}</strong> with a detailed price breakdown.
        </p>
        <div className="bg-neutral-900/60 border border-neutral-800 text-left rounded p-4 text-xs text-neutral-400 w-full max-w-sm space-y-1.5">
          <div className="flex justify-between">
            <span>Core Fault:</span>
            <span className="text-white font-medium">{formData.serviceNeeded}</span>
          </div>
          <div className="flex justify-between">
            <span>Machine Profile:</span>
            <span className="text-[#D9D9D9] font-medium">{formData.vehicleYear} {formData.vehicleMake}</span>
          </div>
          <div className="flex justify-between">
            <span>Turnaround Target:</span>
            <span className="text-emerald-400 font-semibold uppercase tracking-wider">Within 3-4 Hours</span>
          </div>
        </div>
        <button 
          onClick={() => {
            setFormData({
              name: '',
              email: '',
              phone: '',
              vehicleYear: '',
              vehicleMake: '',
              vehicleModel: '',
              serviceNeeded: 'Brake Inspection & Repair',
              description: ''
            });
            setIsSubmitted(false);
          }}
          className="mt-6 text-xs text-neutral-500 hover:text-white underline cursor-pointer"
        >
          Reset Estimate parameters
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-[#161616] border border-neutral-800 rounded-xl p-6 md:p-8">
      <h4 className="font-display font-semibold text-white text-lg border-b border-neutral-800/80 pb-3 block">Get A Free Accurate Quote</h4>
      <p className="text-xs text-neutral-400 leading-relaxed">
        Submit full details below for parts sourcing and flat-rate pricing. Let us know the exact symptoms and you will receive a transparent, competitive written estimate.
      </p>

      {error && (
        <div className="bg-red-950/20 border border-red-900 rounded p-2.5 text-xs text-red-300">
          {error}
        </div>
      )}

      {/* Grid Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="space-y-1">
          <label htmlFor="quote-name" className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Full Name</label>
          <input
            id="quote-name"
            name="name"
            type="text"
            placeholder="Robert Henderson"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:border-neutral-500 outline-none"
            required
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="quote-email" className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Email</label>
          <input
            id="quote-email"
            name="email"
            type="email"
            placeholder="robert@example.com"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:border-neutral-500 outline-none"
            required
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="quote-phone" className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Phone Number</label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            placeholder="(905) 555-0199"
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:border-neutral-500 outline-none"
            required
          />
        </div>
      </div>

      {/* Grid Vehicle */}
      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1">
          <label htmlFor="quote-year" className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Year</label>
          <input
            id="quote-year"
            name="vehicleYear"
            type="number"
            placeholder="2018"
            value={formData.vehicleYear}
            onChange={handleInputChange}
            className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:border-neutral-500 outline-none"
            required
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="quote-make" className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Make</label>
          <input
            id="quote-make"
            name="vehicleMake"
            type="text"
            placeholder="Honda"
            value={formData.vehicleMake}
            onChange={handleInputChange}
            className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:border-neutral-500 outline-none"
            required
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="quote-model" className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Model</label>
          <input
            id="quote-model"
            name="vehicleModel"
            type="text"
            placeholder="Civic"
            value={formData.vehicleModel}
            onChange={handleInputChange}
            className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:border-neutral-500 outline-none"
            required
          />
        </div>
      </div>

      <div className="space-y-1">
        <label htmlFor="quote-service" className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Estimated Service Needed</label>
        <select
          id="quote-service"
          name="serviceNeeded"
          value={formData.serviceNeeded}
          onChange={handleInputChange}
          className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:border-neutral-500 outline-none"
        >
          {serviceOptions.map((service, index) => (
            <option key={index} value={service} className="bg-[#111111]">
              {service}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label htmlFor="quote-desc" className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Symptoms & Repair Specifications</label>
        <textarea
          id="quote-desc"
          name="description"
          rows={3}
          placeholder="Describe your maintenance request or symptoms (e.g., brakes squeaking when stopping, code P0420 on dashboard)..."
          value={formData.description}
          onChange={handleInputChange}
          className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:border-neutral-500 outline-none resize-none"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-neutral-100 hover:bg-[#D9D9D9] text-black font-bold py-3 px-4 rounded text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5"
      >
        <Sliders size={14} />
        Generate Quote Estimate
      </button>
    </form>
  );
}


// --- GENERAL CONTACT US FORM ---
interface ContactFormProps {
  onSuccess: () => void;
}

export function ContactForm({ onSuccess }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsSubmitted(true);
    // Simulate API call
    setTimeout(() => {
      onSuccess();
    }, 400);
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#141414] border border-neutral-800/80 rounded-lg p-6 text-center flex flex-col items-center justify-center min-h-[350px]">
        <div className="w-12 h-12 rounded-full bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 animate-pulse">
          <CheckCircle2 size={24} />
        </div>
        <h3 className="font-display font-medium text-lg text-white mb-2">Message Sent</h3>
        <p className="text-neutral-400 max-w-sm text-xs mb-6 leading-relaxed">
          Your message has been safely logged. The service desk at Platinum Automotive Repair will review your core specifications and reply via mail shortly.
        </p>
        <button 
          onClick={() => {
            setFormData({ name: '', email: '', phone: '', message: '' });
            setIsSubmitted(false);
          }}
          className="text-xs text-neutral-500 hover:text-white underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-950/20 border border-red-900 rounded p-2 text-xs text-red-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label htmlFor="contact-name" className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">Your Name *</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full bg-neutral-900 border border-neutral-800 rounded px-4 py-2.5 text-sm text-white focus:border-neutral-500 outline-none"
            required
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="contact-email" className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">Your Email *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full bg-neutral-900 border border-neutral-800 rounded px-4 py-2.5 text-sm text-white focus:border-neutral-500 outline-none"
            required
          />
        </div>
      </div>

      <div className="space-y-1">
        <label htmlFor="contact-phone" className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">Phone Number (Optional)</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          placeholder="e.g. +1 (905) 555-0199"
          value={formData.phone}
          onChange={handleInputChange}
          className="w-full bg-[#1b1b1b] border border-neutral-800 rounded px-4 py-2.5 text-sm text-white focus:border-neutral-500 outline-none"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="contact-message" className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">Write Message *</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="How can Platinum Automotive serve you today? Ask us any vehicle question..."
          value={formData.message}
          onChange={handleInputChange}
          className="w-full bg-neutral-900 border border-neutral-800 rounded px-4 py-2.5 text-sm text-white focus:border-neutral-500 outline-none resize-none"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-white hover:bg-[#D9D9D9] text-black font-semibold py-3 px-4 rounded text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
      >
        <Send size={13} />
        Send Message
      </button>
    </form>
  );
}

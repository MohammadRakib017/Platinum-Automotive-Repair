import { useState, useEffect } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Facebook, ChevronRight, Star, 
  Wrench, ShieldCheck, Gauge, ShieldAlert, Disc, Wind, 
  Check, ArrowRight, Compass, Users, Award, Shield, FileText, Search, ChevronDown, CheckCircle2
} from 'lucide-react';
import Header from './components/Header';
import { AppointmentForm, QuoteForm, ContactForm } from './components/Forms';
import { SERVICES, TESTIMONIALS, FAQS } from './data';
import { Service } from './types';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeFormTab, setActiveFormTab] = useState<'appointment' | 'quote' | 'message'>('appointment');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string>('General Auto Repair');

  // Animated counters simulation
  const [counters, setCounters] = useState({
    vehicles: 14800,
    customers: 8200,
    years: 1,
    maintenance: 23600
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCounters(prev => ({
        vehicles: Math.min(15200, prev.vehicles + 31),
        customers: Math.min(8400, prev.customers + 15),
        years: Math.min(15, prev.years + 1),
        maintenance: Math.min(24000, prev.maintenance + 35)
      }));
    }, 40);
    return () => clearInterval(interval);
  }, []);

  // Filter 42 services based on search & category
  const filteredServices = SERVICES.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Unique categories mapping
  const serviceCategories = ['All', 'Diagnostic', 'Maintenance', 'Brakes', 'Tires', 'Engine & Electrical', 'Heating & A/C', 'System Specific', 'General'];

  const handleBookingRedirect = (serviceName: string) => {
    setSelectedServiceForBooking(serviceName);
    setActiveFormTab('appointment');
    const formElement = document.getElementById('conversion-hub');
    if (formElement) {
      const headerOffset = 90;
      const elementPosition = formElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#FFFFFF] font-sans antialiased selection:bg-white selection:text-black grid-pattern">
      <Header />

      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16 md:py-24">
        {/* Real premium workshop image with custom modern overlays */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transform translate-z-0 brightness-[0.35]"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=1600&auto=format&fit=crop')",
          }}
          aria-hidden="true"
        />
        {/* Radial dark vignette & deep line metrics */}
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#0F0F0F]/80 to-[#0F0F0F]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0F0F0F] to-transparent" />
        
        {/* Luxury geometric detail */}
        <div className="absolute top-1/4 left-5 w-48 h-[1px] bg-neutral-800/80 hidden lg:block" />
        <div className="absolute bottom-1/4 right-5 w-48 h-[1px] bg-neutral-800/80 hidden lg:block" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center z-10">
          {/* Label */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-none bg-black/65 border border-white/10 text-xs tracking-[0.3em] text-[#D9D9D9] uppercase font-bold animate-pulse">
            <ShieldCheck size={14} className="text-[#D9D9D9]" />
            <span>Niagara Region's Premiere Facility</span>
          </div>

          <div className="accent-line mx-auto mb-6"></div>

          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] uppercase leading-[0.95] mb-8 text-white max-w-4xl mx-auto">
            NIAGARA'S<br />
            <span className="text-stroke block my-2">TRUSTED AUTO</span>
            EXPERTS
          </h1>

          <p className="font-sans text-neutral-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Professional Automotive Repairs, Diagnostics & Maintenance Services For All Makes And Models. Expect pristine craftsmanship and total transparency in the heart of Niagara Falls.
          </p>

          {/* Call-to-Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <a 
              href="tel:+19053548999" 
              className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 px-8 bg-transparent border border-white text-white hover:bg-white hover:text-black hover:border-white text-xs font-black uppercase tracking-[0.2em] transition-all duration-300"
            >
              <Phone size={15} />
              Call Now
            </a>
            <button 
              onClick={() => {
                setActiveFormTab('appointment');
                document.getElementById('conversion-hub')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="w-full sm:w-auto h-12 inline-flex items-center justify-center px-8 bg-white hover:bg-[#D9D9D9] text-black text-xs font-black uppercase tracking-[0.2em] transition-all duration-300"
            >
              Request Service
            </button>
            <button 
              onClick={() => {
                setActiveFormTab('quote');
                document.getElementById('conversion-hub')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="w-full sm:w-auto h-12 inline-flex items-center justify-center px-8 bg-transparent border border-white/50 hover:border-white text-neutral-300 hover:text-white text-xs font-black uppercase tracking-[0.2em] transition-all duration-300"
            >
              Get A Quote
            </button>
          </div>

          {/* Fast Trust Indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/10 max-w-4xl mx-auto">
            <div className="text-center">
              <span className="block text-[#D9D9D9] font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Located At</span>
              <span className="text-white text-xs font-semibold">7361 Pin Oak Dr, Niagara Falls</span>
            </div>
            <div className="text-center">
              <span className="block text-[#D9D9D9] font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Bookings</span>
              <span className="text-white text-xs font-semibold">Online & Phone Slots</span>
            </div>
            <div className="text-center">
              <span className="block text-[#D9D9D9] font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Workmanship</span>
              <span className="text-white text-xs font-semibold">Mechanical Safety Seal</span>
            </div>
            <div className="text-center">
              <span className="block text-[#D9D9D9] font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Diagnosis</span>
              <span className="text-white text-xs font-semibold">OEM-Level Computer Scan</span>
            </div>
          </div>
        </div>
      </section>


      {/* ABOUT US SECTION */}
      <section id="about" className="py-20 md:py-28 border-t border-white/5 bg-[#0F0F0F] relative">
        <div className="absolute inset-0 bg-[#0F0F0F]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual Side Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative group rounded-none overflow-hidden border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1617886322168-72b886573c3c?q=80&w=800&auto=format&fit=crop" 
                  alt="Platinum Automotive Repair shop diagnostics" 
                  className="w-full h-[320px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-mono tracking-widest text-[#D9D9D9] uppercase font-bold">Diagnostics Bay</span>
                  <span className="text-white font-semibold text-xs py-1 px-2.5 rounded bg-black/80 border border-white/10">Unit 1 Pin Oak</span>
                </div>
              </div>

              {/* Mini visual summary */}
              <div className="glass rounded-none p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-none bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Award size={20} className="text-[#D9D9D9]" />
                </div>
                <div>
                  <h4 className="text-white font-black text-xs uppercase tracking-wider">Primacy in Craftsmanship</h4>
                  <p className="text-neutral-400 text-xs mt-1 leading-relaxed">Using high-tier replacement filters and factory fluids matching OEM standards strictly.</p>
                </div>
              </div>
            </div>

            {/* Content Side Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#D9D9D9] uppercase block">Platinum Standard</span>
              
              <div className="accent-line mb-2"></div>
              
              <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase leading-none">
                Experience. Quality.<br />
                <span className="text-stroke">Reliability.</span>
              </h3>
              
              <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  At <strong className="text-white font-bold">Platinum Automotive Repair</strong>, we stand as Niagara Falls' premier repair facility committed to delivering premium automotive maintenance solutions and honest diagnostics with meticulous care.
                </p>
                <p className="font-light">
                  Whether handling general auto repairs, synthetic oil changes, complex wheel alignments, suspension systems, steering, or in-depth engine code resolution, our experienced technicians treat every vehicle with total precision. We believe in high-integrity scheduling, clear estimates, and premium replacement components.
                </p>
              </div>

              {/* 6 Feature Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check size={12} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-white uppercase tracking-wider">Certified Technicians</h5>
                    <p className="text-neutral-400 text-xs mt-0.5">Master mechanics skilled across import & domestic standards.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check size={12} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-white uppercase tracking-wider">Honest Pricing</h5>
                    <p className="text-neutral-400 text-xs mt-0.5">Flat-rate quotes with zero hidden surprises or pushy sell-offs.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check size={12} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-white uppercase tracking-wider">Advanced Diagnostics</h5>
                    <p className="text-neutral-400 text-xs mt-0.5">OEM-grade analytical scan equipment to resolve system faults.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check size={12} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-white uppercase tracking-wider">Quality Parts</h5>
                    <p className="text-neutral-400 text-xs mt-0.5">Only premium lubricants and original durability parts.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check size={12} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-white uppercase tracking-wider">Fast Turnaround</h5>
                    <p className="text-neutral-400 text-xs mt-0.5">Prompt, highly efficient bays to get you safely on your way.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check size={12} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-white uppercase tracking-wider">Hospitality Focus</h5>
                    <p className="text-neutral-400 text-xs mt-0.5">Top rated hospitality with direct, friendly reporting pipelines.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* SERVICES SECTION */}
      <section id="services" className="py-20 md:py-28 bg-[#0F0F0F] relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#D9D9D9] uppercase block mb-3">Mechanical Profiles</span>
            
            <div className="accent-line mx-auto mb-4"></div>

            <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-4 uppercase">
              Our Automotive <span className="text-stroke">Capabilities</span>
            </h3>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
              We specialize in 42 critical automotive diagnoses, replacements, and alignments to keep your foreign, domestic, or light commercial fleet running in pristine condition.
            </p>
          </div>

          {/* Interactive Search Index & Category Sliders */}
          <div className="mb-10 space-y-6">
            
            {/* Search Input */}
            <div className="relative max-w-md mx-auto">
              <input 
                type="text" 
                placeholder="Search all 42 services (e.g. Brake, Transmission)..." 
                value={searchQuery}
                aria-label="Search all 42 services"
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-none pl-11 pr-4 py-3 text-sm text-neutral-200 placeholder-neutral-500 focus:border-white focus:ring-1 focus:ring-white outline-none transition-all font-mono"
              />
              <Search size={16} className="absolute left-4 top-3.5 text-neutral-500 pointer-events-none" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-3.5 text-xs text-neutral-500 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter Pills (Scroller) */}
            <div className="flex flex-wrap justify-center items-center gap-2 max-w-4xl mx-auto">
              {serviceCategories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-none text-[10px] font-black tracking-[0.15em] uppercase border transition-all cursor-pointer ${
                    selectedCategory === cat 
                      ? 'bg-white text-black border-white font-extrabold' 
                      : 'bg-white/5 text-neutral-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {cat === 'All' ? 'All 42 Services' : cat}
                </button>
              ))}
            </div>

          </div>

          {/* Services Dynamic Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.length > 0 ? (
              filteredServices.map((service, idx) => {
                // Category Specific styling helper
                let iconElement = <Wrench size={18} className="text-[#D9D9D9]" />;
                if (service.category === 'Diagnostic') iconElement = <Gauge size={18} className="text-[#D9D9D9]" />;
                if (service.category === 'Maintenance') iconElement = <Wrench size={18} className="text-[#D9D9D9]" />;
                if (service.category === 'Brakes') iconElement = <ShieldAlert size={18} className="text-[#D9D9D9]" />;
                if (service.category === 'Tires') iconElement = <Disc size={18} className="text-[#D9D9D9]" />;
                if (service.category === 'Engine & Electrical') iconElement = <Gauge size={18} className="text-[#D9D9D9]" />;
                if (service.category === 'Heating & A/C') iconElement = <Wind size={18} className="text-[#D9D9D9]" />;

                return (
                  <div 
                    key={idx}
                    className="glass rounded-none p-6 hover:border-white transition-all duration-300 flex flex-col justify-between group h-full relative"
                  >
                    <div>
                      {/* Card meta */}
                      <div className="flex justify-between items-center mb-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-none text-[10px] font-black tracking-wider uppercase bg-white/5 border border-white/10 text-neutral-400">
                          {service.category}
                        </span>
                        <div className="w-8 h-8 rounded-none bg-white/5 border border-white/10 flex items-center justify-center">
                          {iconElement}
                        </div>
                      </div>

                      <h4 className="font-display font-black text-base text-white tracking-wider uppercase group-hover:text-white mb-2">
                        {service.name}
                      </h4>
                      <p className="text-neutral-400 text-xs leading-relaxed font-light mb-6">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-white/5">
                      <span className="text-[10px] text-neutral-500 font-mono">Status: Available</span>
                      <button 
                        onClick={() => handleBookingRedirect(service.name)}
                        className="text-[11px] font-bold uppercase tracking-wider text-[#D9D9D9] group-hover:text-white group-hover:translate-x-1 transition-all flex items-center gap-1"
                      >
                        Book This <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-16 text-center bg-white/5 rounded-none border border-dashed border-white/15">
                <p className="text-neutral-500 text-sm">No services matching "{searchQuery}" could be found. Search again or call us at (905) 354-8999.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                  className="mt-4 text-xs font-semibold uppercase tracking-widest text-white underline"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

        </div>
      </section>


      {/* WHY CHOOSE US & ANIMATED COUNTERS */}
      <section id="why-choose-us" className="py-20 md:py-28 bg-[#0F0F0F] border-t border-neutral-900/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#D9D9D9] uppercase block mb-3">Outstanding Trust</span>
            
            <div className="accent-line mx-auto mb-4"></div>

            <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-4 uppercase">
              Why NiagaraFalls Chooses <span className="text-stroke">Platinum</span>
            </h3>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
              We focus on uncompromising quality, state-of-the-art repair tools, and straight-dealing customer relations. Read our key trust card benchmarks.
            </p>
          </div>

          {/* Trust Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {/* Card 1 */}
            <div className="glass rounded-none p-6 relative group">
              <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white mb-4">
                <Users size={18} />
              </div>
              <h4 className="font-display font-black text-xs uppercase tracking-[0.2em] text-white mb-2">Skilled Technicians</h4>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Our technicians are fully certified on modern foreign, domestic, and imported vehicles with recurrent training matrices.
              </p>
            </div>

            {/* Card 2 */}
            <div className="glass rounded-none p-6 relative group">
              <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white mb-4">
                <Wrench size={18} />
              </div>
              <h4 className="font-display font-black text-xs uppercase tracking-[0.2em] text-white mb-2">Advanced Equipment</h4>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Utilizing state-of-the-art computer scanning scopes, laser aligners, and diagnostic monitors to isolate problems accurately.
              </p>
            </div>

            {/* Card 3 */}
            <div className="glass rounded-none p-6 relative group">
              <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white mb-4">
                <ShieldCheck size={18} />
              </div>
              <h4 className="font-display font-black text-xs uppercase tracking-[0.2em] text-white mb-2">Reliable Repairs</h4>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Every component swap and physical repair matches original factory clearances to ensure absolute long-lasting system durability.
              </p>
            </div>

            {/* Card 4 */}
            <div className="glass rounded-none p-6 relative group">
              <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white mb-4">
                <Mail size={18} />
              </div>
              <h4 className="font-display font-black text-xs uppercase tracking-[0.2em] text-white mb-2">Transparent Reports</h4>
              <p className="text-[#A3A3A3] text-xs leading-relaxed font-light">
                We walk you through every computer scan and pricing item beforehand. No works are ever performed without your direct okay.
              </p>
            </div>

            {/* Card 5 */}
            <div className="glass rounded-none p-6 relative group">
              <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white mb-4">
                <FileText size={18} />
              </div>
              <h4 className="font-display font-black text-xs uppercase tracking-[0.2em] text-white mb-2">Competitive Pricing</h4>
              <p className="text-[#A3A3A3] text-xs leading-relaxed font-light">
                Flat repair rate frameworks offering highly competitive prices compared to exorbitant dealership billing matrices.
              </p>
            </div>

            {/* Card 6 */}
            <div className="glass rounded-none p-6 relative group">
              <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white mb-4">
                <Compass size={18} />
              </div>
              <h4 className="font-display font-black text-xs uppercase tracking-[0.2em] text-white mb-2">Local Reputation</h4>
              <p className="text-[#A3A3A3] text-xs leading-relaxed font-light">
                Deeply integrated into the Niagara Falls and Niagara Region community as an honest, family-recommended mechanic destination.
              </p>
            </div>
          </div>

          {/* Animated Statistics Counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-white/10 glass rounded-none p-8">
            <div className="text-center">
              <span className="block font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-[-0.03em] mb-2 uppercase">
                {counters.vehicles.toLocaleString()}+
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#D9D9D9]">Vehicles Serviced</span>
            </div>
            <div className="text-center">
              <span className="block font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-[-0.03em] mb-2 uppercase">
                {counters.customers.toLocaleString()}+
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#D9D9D9]">Happy Customers</span>
            </div>
            <div className="text-center">
              <span className="block font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-[-0.03em] mb-2 uppercase">
                {counters.years}+
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#D9D9D9]">Years of Experience</span>
            </div>
            <div className="text-center">
              <span className="block font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-[-0.03em] mb-2 uppercase">
                {counters.maintenance.toLocaleString()}+
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#D9D9D9]">Maintenance Units</span>
            </div>
          </div>

        </div>
      </section>


      {/* SERVICE AREAS SECTION */}
      <section className="py-16 bg-[#0F0F0F] border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="glass rounded-none p-8 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-left space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs text-neutral-400 font-mono uppercase">
                <MapPin size={14} className="text-[#D9D9D9]" />
                <span>Regional Target Markets</span>
              </div>
              <h3 className="font-display font-black tracking-wider text-xl uppercase text-white">Serving Our Niagara Communities</h3>
              <p className="text-neutral-400 text-xs leading-relaxed max-w-xl font-light">
                Platinum Automotive Repair guarantees fast towing pipelines, priority emergency slots, and convenient key drop-off schemes across all major Niagara Region municipalities:
              </p>
            </div>

            {/* List of areas styled in grid-chips */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 w-full md:w-auto shrink-0">
              {['Niagara Falls', 'St. Catharines', 'Welland', 'Thorold', 'Fort Erie', 'Niagara-on-the-Lake', 'Niagara Region'].map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-white/5 border border-white/10 rounded-none py-2.5 px-4 text-[10px] font-black tracking-widest font-mono text-[#D9D9D9] text-center uppercase"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-20 md:py-28 bg-[#0F0F0F] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#D9D9D9] uppercase block mb-3">Client Reviews</span>
            
            <div className="accent-line mx-auto mb-4"></div>

            <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-4 uppercase">
              Word of <span className="text-stroke">Mouth</span>
            </h3>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
              We prioritize total honest diagnostics and pristine mechanical repairs. Read these detailed reviews left by our verified Niagara customers.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review, idx) => (
              <div 
                key={idx} 
                className="glass rounded-none p-6 flex flex-col justify-between hover:border-white/35 transition-all duration-300"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-4" aria-label="5 out of 5 stars rating">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="#D9D9D9" className="text-[#D9D9D9]" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-6 font-light italic">
                    "{review.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                  <div>
                    <h5 className="text-white font-black text-xs uppercase tracking-wider">{review.name}</h5>
                    <span className="text-[10px] text-neutral-500 font-mono">{review.location}</span>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded-none text-[8px] font-black font-mono tracking-widest uppercase bg-white/5 border border-white/10 text-neutral-400">
                      {review.serviceReceived}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* FAQ SECTION */}
      <section id="faq" className="py-20 bg-[#0F0F0F] border-t border-white/5 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#D9D9D9] uppercase block mb-3">Common Inquiries</span>
            
            <div className="accent-line mx-auto mb-4"></div>

            <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-4 uppercase">
              Answers from <span className="text-stroke">the Shop</span>
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed font-light">
              We believe in total transparency. Explore frequently asked questions regarding our scheduling, fluid maintenance, and light commercial capabilities.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isActive = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="glass rounded-none overflow-hidden transition-all duration-300"
                  id={`faq-${idx}`}
                >
                  <button
                    onClick={() => setActiveFaq(isActive ? null : idx)}
                    className="w-full px-5 py-4 text-left flex justify-between items-center text-white focus:outline-none focus:text-[#D9D9D9]"
                    aria-expanded={isActive}
                    aria-controls={`faq-answer-${idx}`}
                  >
                    <span className="font-display font-black text-xs uppercase tracking-[0.1em] sm:text-sm leading-tight">
                      {faq.question}
                    </span>
                    <ChevronDown 
                      size={18} 
                      className={`text-neutral-400 transform transition-transform duration-300 shrink-0 ${isActive ? 'rotate-180 text-white' : ''}`} 
                    />
                  </button>
                  
                  <div 
                    id={`faq-answer-${idx}`}
                    className={`transition-all duration-300 ease-in-out ${
                      isActive ? 'max-h-[300px] border-t border-white/5 py-4 px-5 opacity-100' : 'max-h-0 pointer-events-none opacity-0'
                    }`}
                  >
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* CONVERSION & RESPONSE INNER CENTER */}
      <section id="appointment" className="py-20 md:py-28 bg-[#0F0F0F] border-t border-white/5 relative">
        <div id="conversion-hub" className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Informative Grid Column */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#D9D9D9] uppercase block">Response Center</span>
              
              <div className="accent-line mb-3"></div>

              <h3 className="font-display font-black text-2xl text-white tracking-tight uppercase leading-tight">
                Submit Vehicle <br />
                <span className="text-stroke">Service Request</span>
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed font-light">
                Let Platinum Automotive resolve your vehicle requirements prompt and easy. Choose from our unified inquiry pathways:
              </p>

              {/* Inquiry Action Pill Switchers */}
              <div className="flex flex-col gap-2 pt-2">
                <button 
                  onClick={() => setActiveFormTab('appointment')}
                  className={`w-full py-3.5 px-4 rounded-none text-xs uppercase tracking-[0.15em] font-black border text-left flex justify-between items-center transition-all cursor-pointer ${
                    activeFormTab === 'appointment'
                      ? 'bg-white text-black border-white'
                      : 'bg-white/5 text-neutral-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span>1. Schedule Appointment</span>
                  <span className="text-[10px] font-mono">Active</span>
                </button>
                <button 
                  onClick={() => setActiveFormTab('quote')}
                  className={`w-full py-3.5 px-4 rounded-none text-xs uppercase tracking-[0.15em] font-black border text-left flex justify-between items-center transition-all cursor-pointer ${
                    activeFormTab === 'quote'
                      ? 'bg-white text-black border-white'
                      : 'bg-white/5 text-neutral-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span>2. Get Custom Quote</span>
                  <span className="text-[10px] font-mono">Estimating</span>
                </button>
                <button 
                  onClick={() => setActiveFormTab('message')}
                  className={`w-full py-3.5 px-4 rounded-none text-xs uppercase tracking-[0.15em] font-black border text-left flex justify-between items-center transition-all cursor-pointer ${
                    activeFormTab === 'message'
                      ? 'bg-white text-black border-white'
                      : 'bg-white/5 text-neutral-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span>3. Send Quick Question</span>
                  <span className="text-[10px] font-mono">Inbox</span>
                </button>
              </div>

              {/* Verified Contact Details Cards */}
              <div className="pt-6 border-t border-white/10 space-y-4">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-none bg-white/5 flex items-center justify-center border border-white/10 text-white mt-0.5">
                    <Phone size={12} />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-black text-neutral-500 tracking-[0.15em]">Call Directly</span>
                    <a href="tel:+19053548999" className="text-white hover:underline text-sm font-bold font-mono">+1 (905) 354-8999</a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-none bg-white/5 flex items-center justify-center border border-white/10 text-white mt-0.5">
                    <Mail size={12} />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-black text-neutral-500 tracking-[0.15em]">Mail Us</span>
                    <a href="mailto:platinumautomotiverepair@outlook.com" className="text-white hover:underline text-xs font-bold font-mono block break-all">platinumautomotiverepair@outlook.com</a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-none bg-white/5 flex items-center justify-center border border-white/10 text-white mt-0.5">
                    <MapPin size={12} />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-black text-neutral-500 tracking-[0.15em]">Visit Facility</span>
                    <span className="text-[#D9D9D9] text-xs font-medium">7361 Pin Oak Dr Unit 1, Niagara Falls, ON</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Element Column */}
            <div className="lg:col-span-8">
              {activeFormTab === 'appointment' && (
                <AppointmentForm 
                  defaultService={selectedServiceForBooking}
                  onSuccess={(data) => {
                    console.log("Appointment stored!", data);
                  }} 
                />
              )}
              {activeFormTab === 'quote' && (
                <QuoteForm 
                  onSuccess={(data) => {
                    console.log("Quote inquiry stored!", data);
                  }} 
                />
              )}
              {activeFormTab === 'message' && (
                <ContactForm 
                  onSuccess={() => {
                    console.log("Message submitted successfully!");
                  }} 
                />
              )}
            </div>

          </div>
        </div>
      </section>


      {/* LOCATION, MAP, & SHOP HOURS */}
      <section className="py-20 bg-[#0F0F0F] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Shop Hours */}
            <div className="lg:col-span-5 glass rounded-none p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#D9D9D9] uppercase block">Operations</span>
                
                <div className="accent-line mb-3"></div>

                <h3 className="font-display font-black text-2xl text-white uppercase tracking-wider">Facility Hours</h3>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">
                  Our Unit 1 service bays are open Monday to Friday, staffed by our certified service engineers. Early key drop-off envelopes can be secured in our safety mail slots if dropping off prior to 8:00 AM.
                </p>

                {/* Hours Table */}
                <div className="space-y-2 pt-4">
                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <span className="text-[#D9D9D9] font-bold uppercase tracking-wider">Monday</span>
                    <span className="text-white font-mono font-bold">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <span className="text-[#D9D9D9] font-bold uppercase tracking-wider">Tuesday</span>
                    <span className="text-white font-mono font-bold">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <span className="text-[#D9D9D9] font-bold uppercase tracking-wider">Wednesday</span>
                    <span className="text-white font-mono font-bold">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <span className="text-[#D9D9D9] font-bold uppercase tracking-wider">Thursday</span>
                    <span className="text-white font-mono font-bold">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                    <span className="text-[#D9D9D9] font-bold uppercase tracking-wider">Friday</span>
                    <span className="text-white font-mono font-bold">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-xs py-1.5 text-neutral-500">
                    <span className="font-bold uppercase tracking-wider">Saturday & Sunday</span>
                    <span className="uppercase text-[10px] font-black tracking-widest text-[#D9D9D9] underline decoration-white/20">Closed</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Facebook Direct Link */}
              <div className="pt-6 border-t border-white/10 mt-6 md:mt-2">
                <a 
                  href="https://www.facebook.com/profile.php?id=100088574655708" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 h-12 bg-transparent border border-white text-white hover:bg-white hover:text-black hover:border-white text-xs font-black uppercase tracking-[0.2em] transition-all duration-300"
                >
                  <Facebook size={15} />
                  Follow Us On Facebook
                </a>
              </div>
            </div>

            {/* Embedded map block */}
            <div className="lg:col-span-7 glass rounded-none overflow-hidden min-h-[350px] p-2 flex flex-col justify-between">
              {/* Maps Title overlay details */}
              <div className="p-3 bg-[#0F0F0F] flex justify-between items-center text-[10px] font-mono uppercase tracking-wider border-b border-white/5 text-neutral-400">
                <span className="font-black text-[#D9D9D9]">Shop location Map: Unit 1</span>
                <span>Niagara Falls, ON</span>
              </div>
              
              {/* Maps Iframe */}
              <div className="relative w-full h-[320px] sm:h-full bg-[#0F0F0F] flex-grow">
                <iframe 
                  title="Platinum Automotive Repair Address Location Map"
                  src="https://maps.google.com/maps?q=7361%20Pin%20Oak%20Dr%20Unit%201,%20Niagara%20Falls,%20ON%20L2H%201X5&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                  className="w-full h-full border-0 brightness-[0.7] contrast-125"
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Map footer directions link */}
              <div className="p-3 bg-[#0F0F0F] border-t border-white/5 text-center">
                <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=7361+Pin+Oak+Dr+Unit+1,+Niagara+Falls,+ON+L2H+1X5" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center justify-center gap-1.5 font-mono uppercase tracking-wider text-[10px]"
                >
                  <Compass size={13} />
                  Open in Google Maps for Navigation
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-[#0A0A0A] border-t border-white/5 text-xs text-neutral-400 pt-16 pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
            
            {/* Column 1 Logo details */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-none bg-white/5 border border-white/10 flex items-center justify-center">
                  <span className="text-white font-display font-black text-sm tracking-tighter uppercase font-mono">PT</span>
                </div>
                <div>
                  <h4 className="font-display font-black text-sm tracking-widest text-white uppercase">PLATINUM</h4>
                  <span className="text-[9px] tracking-[0.2em] text-[#D9D9D9] uppercase block font-semibold">Automotive Repair</span>
                </div>
              </div>
              <p className="text-neutral-500 leading-relaxed font-light text-xs max-w-sm">
                Niagara Falls' trusted automotive specialists for diagnostics, mechanical repairs, brake pads, steering, and preventive service. Experience top-tier Canadian automotive craftsmanship.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="https://www.facebook.com/profile.php?id=100088574655708" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-[#D9D9D9] hover:text-white hover:border-white transition-colors"
                  aria-label="Find Platinum Automotive Repair on Facebook"
                >
                  <Facebook size={14} />
                </a>
                <a 
                  href="mailto:platinumautomotiverepair@outlook.com"
                  className="w-9 h-9 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-[#D9D9D9] hover:text-white hover:border-white transition-colors"
                  aria-label="Send direct email to Platinum Automotive Repair staff"
                >
                  <Mail size={14} />
                </a>
              </div>
            </div>

            {/* Column 2 Navigation Links */}
            <div className="lg:col-span-2 space-y-4">
              <h5 className="font-display font-black text-xs uppercase tracking-widest text-white">Quick Navigation</h5>
              <ul className="space-y-2.5 text-neutral-500">
                <li><button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">About Us</button></li>
                <li><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">Auto Services</button></li>
                <li><button onClick={() => document.getElementById('why-choose-us')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">Why Choose Us</button></li>
                <li><button onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">Testimonials</button></li>
                <li><button onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">FAQ Accordion</button></li>
                <li><button onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">Book Slot</button></li>
              </ul>
            </div>

            {/* Column 3 Service Highlights */}
            <div className="lg:col-span-3 space-y-4">
              <h5 className="font-display font-black text-xs uppercase tracking-widest text-white">Core Capabilities</h5>
              <ul className="space-y-2 text-neutral-500">
                <li><button onClick={() => handleBookingRedirect('Brake Inspection & Repair')} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">Brake Inspection</button></li>
                <li><button onClick={() => handleBookingRedirect('Engine Diagnostics')} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">Computer Diagnostics</button></li>
                <li><button onClick={() => handleBookingRedirect('Synthetic Oil Changes')} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">Synthetic Oil Change</button></li>
                <li><button onClick={() => handleBookingRedirect('Wheel Alignment')} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">Laser Alignment</button></li>
                <li><button onClick={() => handleBookingRedirect('Suspension Repair')} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">Suspension repairs</button></li>
                <li><button onClick={() => handleBookingRedirect('Air Conditioning (A/C) Service')} className="hover:text-white transition-colors cursor-pointer text-left font-mono text-[10px] uppercase tracking-wider">HVAC & Climate Fix</button></li>
              </ul>
            </div>

            {/* Column 4 Service Areas list */}
            <div className="lg:col-span-3 space-y-4 text-left">
              <h5 className="font-display font-black text-xs uppercase tracking-widest text-white">Niagara Region Coverage</h5>
              <p className="text-neutral-500 leading-relaxed font-light text-xs mb-3">
                Guaranteeing priority scheduling diagnostics for residential and commercial drivers within the general Ontario Niagara Peninsula:
              </p>
              <div className="flex flex-wrap gap-1.5 text-[10px]">
                {['Niagara Falls', 'St. Catharines', 'Welland', 'Thorold', 'Fort Erie', 'Niagara-on-the-Lake'].map((area, idx) => (
                  <span key={idx} className="bg-white/5 border border-white/10 rounded-none px-2 py-0.5 text-neutral-400 font-mono text-[9px]">
                    {area}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Business particulars row */}
          <div className="pt-8 border-t border-white/5 text-center space-y-1.5 md:space-y-0 md:flex md:justify-between md:items-center text-neutral-600 text-[10px] font-mono uppercase">
            <div>
              &copy; {new Date().getFullYear()} Platinum Automotive Repair. All Rights Certified.
            </div>
            <div>
              7361 Pin Oak Dr Unit 1, Niagara Falls | Phone: +1 (905) 354-8999
            </div>
            <div>
              SEO Optimized Ontario Diagnostics.
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY CONVERSION PHONE BAR */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 bg-black/95 backdrop-blur-md border-t border-white/10 py-3.5 px-4 z-40 flex gap-3 shadow-[0_-10px_25px_rgba(0,0,0,0.5)]">
        <a 
          href="tel:+19053548999" 
          className="flex-1 flex justify-center items-center gap-1.5 bg-transparent text-white font-black text-xs uppercase tracking-[0.14em] h-11 border border-white rounded-none"
        >
          <Phone size={14} />
          Call Now
        </a>
        <button 
          onClick={() => {
            setActiveFormTab('appointment');
            document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex-1 flex justify-center items-center bg-white text-black font-black text-xs uppercase tracking-[0.14em] h-11 rounded-none cursor-pointer"
        >
          Book Appointment
        </button>
      </div>

    </div>
  );
}

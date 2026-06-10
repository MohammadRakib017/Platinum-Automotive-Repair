import { Service, Testimonial, FAQItem } from './types';

export const SERVICES: Service[] = [
  // Category: Diagnostics & Inspections
  {
    name: "General Auto Repair",
    category: "General",
    description: "Full-service mechanical repairs for all passenger vehicles, SUVs, and light trucks, solving everything from simple rattles to complex mechanical issues."
  },
  {
    name: "Safety Inspections",
    category: "Diagnostic",
    description: "Official, comprehensive inspections to ensure your vehicle complies with Ontario safety standards and is completely roadworthy."
  },
  {
    name: "Vehicle Inspections",
    category: "Diagnostic",
    description: "Detailed pre-purchase, multi-point, or seasonal inspections to identify potential issues and ensure peace of mind on the road."
  },
  {
    name: "Engine Diagnostics",
    category: "Diagnostic",
    description: "State-of-the-art computer diagnostic scanning to retrieve trouble codes and accurately pinpoint issues in your engine's control module."
  },
  {
    name: "Check Engine Light Diagnostics",
    category: "Diagnostic",
    description: "Expert troubleshooting of check engine lights, diagnosing the exact sensor, emission, or mechanical failure behind the dashboard warning."
  },
  {
    name: "Driveability Diagnostics",
    category: "Diagnostic",
    description: "In-depth testing and scan diagnostics for performance issues including rough idling, hesitation, stalling, or poor acceleration."
  },
  {
    name: "Mechanical Repairs (All Makes & Models)",
    category: "General",
    description: "Expert physical and mechanical troubleshooting covering gasoline, hybrid, domestic, import, and European vehicle architectures."
  },

  // Category: Routine Maintenance & Oil
  {
    name: "Preventive Vehicle Maintenance",
    category: "Maintenance",
    description: "Carefully designed scheduling of standard checks, fluid replacement, and filter swaps to prolong your vehicle's lifespan and retain resale value."
  },
  {
    name: "Oil Changes",
    category: "Maintenance",
    description: "Fast, professional conventional-blend engine oil replacement combined with a complimentary visual multi-point safety inspection."
  },
  {
    name: "Synthetic Oil Changes",
    category: "Maintenance",
    description: "Premium full-synthetic oil and high-efficiency filter replacement to deliver maximum protection for high-performance and modern engines."
  },
  {
    name: "Lube, Oil & Filter Service",
    category: "Maintenance",
    description: "Comprehensive chassis lubrication along with premium oil change and filter replacement for optimal drivability and noise reduction."
  },
  {
    name: "Tune-Ups",
    category: "Maintenance",
    description: "Comprehensive performance tune-up including spark plug replacement, fuel system cleaning, air filter changes, and timing optimization."
  },
  {
    name: "Fluid Flush Services",
    category: "Maintenance",
    description: "Deep flushing and replacement of vital automotive fluids including power steering, brake, cooling system, and differential fluids."
  },
  {
    name: "Seasonal Vehicle Maintenance",
    category: "Maintenance",
    description: "Targeted winter prep and summer-ready tune-ups designed specifically for Niagara's harsh seasonal freeze-and-thaw cycles."
  },
  {
    name: "Preventive Maintenance Programs",
    category: "Maintenance",
    description: "Customized vehicle maintenance profiles tailored directly to your vehicle's factory standards and individual driving styles."
  },

  // Category: Brakes, Tires & Alignment
  {
    name: "Brake Inspection & Repair",
    category: "Brakes",
    description: "Comprehensive inspection of rotors, calipers, pads, and lines, with precision machining or replacement for absolute stopping power."
  },
  {
    name: "Brake Pad Replacement",
    category: "Brakes",
    description: "Professional replacement of worn brake pads with premium ceramic or semi-metallic alternatives designed for noise-free, low-dust braking."
  },
  {
    name: "Wheel Alignment",
    category: "Tires",
    description: "Advanced laser wheel alignment to correct steering pull, minimize tire wear, and restore factory-specified tracking orientation."
  },
  {
    name: "Tire Services",
    category: "Tires",
    description: "Full-service tire solutions including seasonal tire swaps (winter & summer), leak flat repairs, bead cleaning, and TPM sensor service."
  },
  {
    name: "Tire Rotation",
    category: "Tires",
    description: "Strategic relocation of tires across axles to ensure uniform tread wear, extend tire lifespan, and maintain optimal road grip."
  },
  {
    name: "Tire Balancing",
    category: "Tires",
    description: "High-precision computer tire balancing to eliminate high-speed steering wheel vibrations and prevent suspension deterioration."
  },

  // Category: Engine & Transmission
  {
    name: "Engine Repair",
    category: "General",
    description: "Complete small and large engine repairs, from valve cover gaskets and head gaskets to full internal engine rebuilding or replacement."
  },
  {
    name: "Transmission Service",
    category: "System Specific",
    description: "Crucial preventive transmission care including fluid draining, pan cleaning, filter replacements, and seal inspection for smooth shifting."
  },
  {
    name: "Transmission Repair",
    category: "System Specific",
    description: "Expert diagnosis and repair of manual and automatic gearbox faults, clutch repairs, torque converters, and complete rebuilds."
  },
  {
    name: "Fuel System Service",
    category: "Maintenance",
    description: "Thorough cleaning of fuel injectors, throttle bodies, and combustion chambers to restore fuel economy and power."
  },
  {
    name: "Cooling System Repair",
    category: "System Specific",
    description: "Comprehensive cooling loop integrity tests to eliminate leaks, preventing engine head warping, blocks, and overheating."
  },
  {
    name: "Radiator Service",
    category: "System Specific",
    description: "Repair, pressure testing, core flushing, and replacement of vehicle radiators to maintain proper engine thermal regulation."
  },
  {
    name: "Water Pump Replacement",
    category: "System Specific",
    description: "Replacement of worn water pumps with OEM-spec components to secure continuous coolant circulation and protect the timing path."
  },

  // Category: Steering, Suspension & Exhaust
  {
    name: "Suspension Repair",
    category: "System Specific",
    description: "Replacement of worn struts, shock absorbers, control arms, and coil springs to restore a smooth ride and precise cornering."
  },
  {
    name: "Steering System Repair",
    category: "System Specific",
    description: "Expert repair of rack and pinions, outer tie rods, power steering pumps, and hoses for secure, responsive steering control."
  },
  {
    name: "Exhaust System Repair",
    category: "System Specific",
    description: "Professional exhaust pipe welding, hanger replacement, and structural troubleshooting to ensure quiet and emissions-compliant running."
  },
  {
    name: "Muffler Repair",
    category: "System Specific",
    description: "Replacement or repair of damaged, rusted, or loud mufflers to reduce noise levels back to factory specifications."
  },

  // Category: Electrical, Heating & A/C
  {
    name: "Electrical System Repair",
    category: "Engine & Electrical",
    description: "Advanced tracing of wiring shorts, parasitic draws, starter concerns, ignition switches, and key vehicle power distribution systems."
  },
  {
    name: "Battery Testing & Replacement",
    category: "Engine & Electrical",
    description: "Digital battery health analysis with prompt replacement of failing batteries using high-cranking, long-duration premium units."
  },
  {
    name: "Alternator Repair",
    category: "Engine & Electrical",
    description: "Expert testing and heavy-duty alternator replacement to restore reliable charging voltage to your car's battery and electrical systems."
  },
  {
    name: "Starter Repair",
    category: "Engine & Electrical",
    description: "Diagnostic verification of engine start failures with professional starter motor replacements to ensure crisp ignition keys."
  },
  {
    name: "Air Conditioning (A/C) Service",
    category: "Heating & A/C",
    description: "Complete A/C inspection, system evacuating, precision refrigerant recharging (R134a/R1234yf), component swaps, and leak checks."
  },
  {
    name: "Heating System Repair",
    category: "Heating & A/C",
    description: "Diagnosis and restoration of cabin heat, including heater core flushing, thermostat replacements, and climate system blend doors."
  },

  // Category: Custom & Fleet
  {
    name: "Fleet Maintenance",
    category: "Maintenance",
    description: "Structured preventive and priority repair programs customized for local contractors, delivery, utility, and municipal business vehicles."
  },
  {
    name: "Domestic Vehicle Repair",
    category: "General",
    description: "OEM-compliant mechanical repairs, components, and service schedules specialty-tailored for Ford, GM, Chrysler, Dodge, and RAM."
  },
  {
    name: "Import Vehicle Repair",
    category: "General",
    description: "Specially calibrated diagnostic tools and high-grade Japanese, Korean, and European repair parts for Honda, Toyota, Hyundai, Kia, BMW, etc."
  },
  {
    name: "Light Truck Repair",
    category: "General",
    description: "Heavy-duty chassis lifts, axle repairs, brake upgrades, and mechanical service engineered particularly for pick-ups and utility trucks."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Robert Henderson",
    location: "Niagara Falls, ON",
    rating: 5,
    date: "2026-04-12",
    text: "Absolutely the best tire and seasonal brake service I've ever had in Niagara Falls! Platinum Automotive Repair diagnosed an annoying grinding sound that another shop missed. Highly professional staff, honest quote, and they got my light truck back on the road in no time. Highly recommend!",
    serviceReceived: "Brake Inspection & Repair"
  },
  {
    name: "Sarah Miller",
    location: "St. Catharines, ON",
    rating: 5,
    date: "2026-05-02",
    text: "I was extremely stressed when my Check Engine Light turned on. The team at Platinum was super transparent and friendly. They ran a complete digital scan, explained the issue clearly without any pushy sales tactics, and updated me on the pricing before doing any work. Fast, reliable, and incredibly honest pricing!",
    serviceReceived: "Check Engine Light Diagnostics"
  },
  {
    name: "Jason Tremblay",
    location: "Welland, ON",
    rating: 5,
    date: "2026-05-18",
    text: "Import vehicle repairs done right. My Honda Civic was pulling to the right and shifting roughly. The mechanics at Platinum did a master laser alignment and transmission fluid flush. The car drives like it's brand new. Fair rates, top-tier workmanship, and exceptional customer communication.",
    serviceReceived: "Wheel Alignment & Transmission Service"
  },
  {
    name: "Elena Petrova",
    location: "Niagara Falls, ON",
    rating: 5,
    date: "2026-05-29",
    text: "Excellent service! I went in for a full synthetic oil change and a general safety inspection before a long road trip. The technician did a superb, thorough check and even noticed my battery was close to dying—which they tested and replaced quickly with high-grade parts. Helpful, kind, and excellent workmanship.",
    serviceReceived: "Synthetic Oil Change & Battery Testing"
  },
  {
    name: "David Vance",
    location: "Thorold, ON",
    rating: 5,
    date: "2026-06-03",
    text: "We run a fleet of commercial vans across the Niagara Region, and downtime is expensive. Platinum Automotive is our go-to shop for monthly fleet maintenance. They treat us with priority scheduling, transparent reporting, and incredibly competitive billing. Absolute lifesavers for our contracting business.",
    serviceReceived: "Fleet Maintenance Services"
  },
  {
    name: "Marcus Reynolds",
    location: "Fort Erie, ON",
    rating: 5,
    date: "2026-06-08",
    text: "Had a major suspension squeak and A/C was blowing hot air. Platinum Automotive did a pressure-leak test, recharged the refrigerant, and replaced two front control arm struts. The climate system is freezing cold now and the ride is completely silent! Truly premium services in Niagara.",
    serviceReceived: "Suspension Repair & Air Conditioning Service"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How often should I change my oil?",
    answer: "For optimal engine health, we recommend changing conventional oil every 5,000 kilometers (or 3 months), and full-synthetic oil every 8,000 to 12,000 kilometers (or 6 months). Always check your vehicle owner's manual or speak with our certified technicians to match your specific driving habits and seasonal demands in Niagara."
  },
  {
    question: "Do you service all vehicle makes and models?",
    answer: "Yes, Platinum Automotive Repair is a fully equipped, full-service workshop. We specialize in both domestic (Ford, GM, Ram, Dodge, Chrysler) and imported brands (Toyota, Honda, Hyundai, Kia, Subaru, Mazda), as well as light commercial trucks and fleet vehicles."
  },
  {
    question: "Do you offer brake inspections?",
    answer: "Absolutely. We offer complete visual and physical brake system inspections. Our technicians evaluate brake pads, rotors, drums, calipers, hoses, and brake fluid health to ensure your stopping performance is safe and reliable in all road conditions."
  },
  {
    question: "Can I schedule maintenance online?",
    answer: "Yes! You can request a service appointment or get a free quote directly through our modern online request forms above. Once submitted, our service coordinator will contact you via phone or email within booking hours to confirm your scheduled slot."
  },
  {
    question: "Do you perform vehicle inspections?",
    answer: "Yes. We perform official Safety Inspections, pre-purchase used vehicle inspections, and multi-point seasonal inspections to help you identify underlying wear-and-tear or critical safety issues before they turn into costly road breakdowns."
  },
  {
    question: "Do you repair transmission problems?",
    answer: "Yes, our certified specialists perform transmission troubleshooting, fluid flush maintenance, component diagnostics, seal replacements, and complete transmission rebuilds or swaps for both automatic and manual models."
  },
  {
    question: "Do you service fleet vehicles?",
    answer: "Yes, we offer specialized fleet maintenance programs for local Niagara contractors, delivery companies, utility providers, and municipal operators. We provide custom billing, high-priority turnaround times, and documented service logging."
  }
];

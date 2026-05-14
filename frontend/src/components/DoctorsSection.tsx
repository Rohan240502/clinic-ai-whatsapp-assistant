"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Calendar, MessageCircle, MapPin, Clock,
  ShieldCheck, User, ArrowRight, Star, X, Phone, FileText
} from 'lucide-react';
import FadeIn from './FadeIn';

interface Doctor {
  name: string;
  qual: string;
  exp: string;
  area: string;
  fee: string;
  nextSlot: string;
  langs: string;
  spec: string;
  rating: string;
  about: string;
  services: string[];
  slots: { day: string; times: string[] }[];
}

const DOCTORS_DATA: Doctor[] = [
  { 
    name: "Dr. A C Chawla", qual: "MD Dermatology", exp: "15+ Years Experience", area: "Dadar, Mumbai", fee: "₹1500", nextSlot: "Today 6:30 PM", langs: "English, Hindi, Marathi",
    spec: "Dermatologist / Cosmetologist", rating: "4.8/5",
    about: "Dr A C Chawla is a board-certified dermatologist specializing in acne treatment, pigmentation, hair loss, and skin allergies with over 15 years of clinical excellence.",
    services: ["Acne Treatment", "Hair Fall Treatment", "Pigmentation", "Skin Allergy", "Laser Treatment", "Anti Aging"],
    slots: [ { day: "Today", times: ["6:30 PM", "7:00 PM", "7:30 PM"] }, { day: "Tomorrow", times: ["10:00 AM", "10:30 AM"] } ]
  },
  { 
    name: "Dr. Riya Sen", qual: "MBBS, DDVL", exp: "8+ Years Experience", area: "Bandra West, Mumbai", fee: "₹1200", nextSlot: "Tomorrow 10:00 AM", langs: "English, Hindi",
    spec: "Clinical Dermatologist", rating: "4.7/5",
    about: "Dr Riya Sen focuses on holistic skin health, combining medical dermatology with advanced aesthetic procedures to deliver natural-looking results.",
    services: ["Chemical Peels", "Acne Scarring", "Laser Hair Removal", "Skin Brightening", "Botox"],
    slots: [ { day: "Tomorrow", times: ["10:00 AM", "11:30 AM", "2:00 PM"] }, { day: "Thursday", times: ["4:00 PM", "5:30 PM"] } ]
  },
  { 
    name: "Dr. Vikram Sharma", qual: "MD Dermatology", exp: "20+ Years Experience", area: "Andheri West, Mumbai", fee: "₹2000", nextSlot: "Today 4:00 PM", langs: "English, Hindi",
    spec: "Chief Dermatologist", rating: "4.9/5",
    about: "Dr Vikram Sharma is an award-winning senior dermatologist with a special interest in complex clinical dermatology, vitiligo, and advanced anti-aging protocols.",
    services: ["Vitiligo Treatment", "Psoriasis", "Advanced Anti Aging", "Skin Cancer Screening", "Derma Fillers"],
    slots: [ { day: "Today", times: ["4:00 PM", "5:15 PM"] }, { day: "Tomorrow", times: ["11:00 AM", "12:30 PM"] } ]
  },
  { 
    name: "Dr. Sneha Patil", qual: "MBBS, DVD", exp: "12+ Years Experience", area: "Borivali, Mumbai", fee: "₹1000", nextSlot: "Tomorrow 5:15 PM", langs: "English, Marathi",
    spec: "Cosmetic Dermatologist", rating: "4.6/5",
    about: "Dr Sneha Patil is known for her patient-centric approach and expertise in treating chronic skin conditions and pediatric dermatology.",
    services: ["Pediatric Dermatology", "Eczema", "Wart Removal", "Fungal Infections"],
    slots: [ { day: "Tomorrow", times: ["5:15 PM", "6:00 PM"] }, { day: "Friday", times: ["10:00 AM", "1:00 PM"] } ]
  },
  { 
    name: "Dr. Rohan Desai", qual: "MD, DNB (Derm)", exp: "10+ Years Experience", area: "Juhu, Mumbai", fee: "₹1800", nextSlot: "Today 8:00 PM", langs: "English, Gujarati",
    spec: "Aesthetic Dermatologist", rating: "4.8/5",
    about: "Dr Rohan Desai specializes in advanced aesthetics and lasers, frequently attending global conferences to bring the latest cosmetic technologies to his patients.",
    services: ["Tattoo Removal", "Laser Resurfacing", "PRP Therapy", "Hair Transplant Consultation"],
    slots: [ { day: "Today", times: ["8:00 PM"] }, { day: "Tomorrow", times: ["3:00 PM", "4:30 PM", "6:00 PM"] } ]
  },
  { 
    name: "Dr. Anjali Mehta", qual: "MD Dermatology", exp: "14+ Years Experience", area: "Powai, Mumbai", fee: "₹1500", nextSlot: "Wed 11:30 AM", langs: "English, Hindi",
    spec: "Dermatologist & Trichologist", rating: "4.9/5",
    about: "Dr Anjali Mehta is a highly sought-after trichologist and dermatologist, expert in formulating custom regimens for severe hair loss and scalp disorders.",
    services: ["Hair Loss Treatment", "Scalp Psoriasis", "Dandruff Treatment", "Alopecia", "Acne Treatment"],
    slots: [ { day: "Wednesday", times: ["11:30 AM", "1:00 PM", "2:30 PM"] }, { day: "Thursday", times: ["10:30 AM", "12:00 PM"] } ]
  },
  { 
    name: "Dr. Kunal Kapoor", qual: "MBBS, DDVL", exp: "9+ Years Experience", area: "Malad, Mumbai", fee: "₹1100", nextSlot: "Today 7:00 PM", langs: "English, Hindi",
    spec: "Dermatologist", rating: "4.5/5",
    about: "Dr Kunal Kapoor provides accessible, high-quality dermatological care focusing on fast diagnosis and effective, evidence-based treatments.",
    services: ["Skin Allergy", "Rashes", "Acne", "Pigmentation", "Skin Tags"],
    slots: [ { day: "Today", times: ["7:00 PM", "7:45 PM"] }, { day: "Tomorrow", times: ["12:00 PM", "1:30 PM"] } ]
  },
  { 
    name: "Dr. Priya Kadam", qual: "MD Dermatology", exp: "16+ Years Experience", area: "Goregaon, Mumbai", fee: "₹1400", nextSlot: "Tomorrow 2:00 PM", langs: "English, Marathi",
    spec: "Clinical & Cosmetic Dermatologist", rating: "4.8/5",
    about: "Dr Priya Kadam blends traditional clinical practices with modern cosmetic solutions to provide comprehensive skincare tailored to Indian skin types.",
    services: ["Melasma", "Acne Treatment", "Anti Aging", "Skin Peels", "Laser Toning"],
    slots: [ { day: "Tomorrow", times: ["2:00 PM", "3:30 PM", "5:00 PM"] }, { day: "Friday", times: ["11:00 AM", "12:30 PM"] } ]
  }
];

export default function DoctorsSection({ whatsappNumber }: { whatsappNumber: string }) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const getWaLink = (msg: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

  return (
    <>
      {/* 4. Doctor Section */}
      <section id="doctors" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#FFF8F6] rounded-[3rem] my-12 shadow-sm border border-[#F3F4F6]">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#111827]">Meet Our Experts</h2>
            <p className="text-lg text-[#6B7280]">Trusted dermatologists across Mumbai</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DOCTORS_DATA.map((doc, idx) => (
            <FadeIn key={idx} delay={idx * 50} direction="up">
              <div className="bg-[#FFFFFF] border border-[#F3F4F6] hover:border-[#FFCCD5] rounded-[20px] overflow-hidden shadow-sm hover:shadow-md transition-all relative group flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#FBCFE8] group-hover:bg-gradient-to-r group-hover:from-[#FF2D55] group-hover:to-[#FF7A59] transition-all"></div>
                
                <div className="p-6 flex-grow">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-[#F9FAFB] rounded-full flex items-center justify-center shrink-0 border border-[#F3F4F6]">
                      <User className="w-8 h-8 text-[#D1D5DB]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#111827]">{doc.name}</h3>
                      <p className="text-[#FF2D55] font-medium text-sm">{doc.qual}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start text-sm text-[#6B7280]">
                      <ShieldCheck className="w-4 h-4 mr-2 mt-0.5 text-[#FF4D6D] shrink-0"/> 
                      <span>{doc.exp}</span>
                    </div>
                    <div className="flex items-start text-sm text-[#6B7280]">
                      <MapPin className="w-4 h-4 mr-2 mt-0.5 text-[#FF4D6D] shrink-0"/> 
                      <span>{doc.area}</span>
                    </div>
                    <div className="flex items-start text-sm text-[#6B7280]">
                      <Calendar className="w-4 h-4 mr-2 mt-0.5 text-[#FF4D6D] shrink-0"/> 
                      <span>Next Slot: <span className="font-medium text-[#111827]">{doc.nextSlot}</span></span>
                    </div>
                    <div className="flex items-start text-sm text-[#6B7280]">
                      <MessageCircle className="w-4 h-4 mr-2 mt-0.5 text-[#FF4D6D] shrink-0"/> 
                      <span>{doc.langs}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center border-t border-[#F3F4F6] pt-4 mb-6">
                    <span className="text-[#6B7280] text-sm">Consultation Fee</span>
                    <span className="text-lg font-bold text-[#111827]">{doc.fee}</span>
                  </div>
                </div>

                <div className="p-6 pt-0 mt-auto space-y-3">
                  <Link href={getWaLink(`Hi, I want to book with ${doc.name}`)} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-3 bg-gradient-to-r from-[#FF2D55] to-[#FF7A59] text-white font-bold rounded-xl transition-all hover:opacity-90">
                    Book on WhatsApp
                  </Link>
                  <button onClick={() => setSelectedDoctor(doc)} className="block w-full text-center py-3 bg-white hover:bg-[#F9FAFB] text-[#111827] font-bold rounded-xl transition-colors border border-[#E5E7EB]">
                    View Profile
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/doctors" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-[#111827] bg-white border border-[#E5E7EB] rounded-xl hover:bg-[#F9FAFB] hover:border-[#D1D5DB] transition-all shadow-sm">
            View All Doctors <ArrowRight className="w-5 h-5 ml-2 text-[#6B7280]" />
          </Link>
        </div>
      </section>

      {/* Doctor Profile Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
          {/* Click outside to close */}
          <div className="absolute inset-0" onClick={() => setSelectedDoctor(null)}></div>
          
          <div className="bg-[#FFFFFF] w-full max-w-2xl max-h-[90vh] rounded-[24px] shadow-2xl border border-[#F3F4F6] overflow-y-auto relative z-10 animate-in fade-in zoom-in duration-200">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedDoctor(null)}
              className="absolute top-6 right-6 p-2 bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-full text-[#6B7280] transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              {/* Top Section */}
              <div className="flex flex-col sm:flex-row gap-6 mb-8 border-b border-[#F3F4F6] pb-8">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#F9FAFB] rounded-full flex items-center justify-center shrink-0 border border-[#F3F4F6]">
                  <User className="w-12 h-12 sm:w-16 sm:h-16 text-[#D1D5DB]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-1">{selectedDoctor.name}</h2>
                  <p className="text-[#FF2D55] font-bold mb-3">{selectedDoctor.qual}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-sm text-[#6B7280]">
                    <div className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2 text-[#FF4D6D]"/> {selectedDoctor.spec}</div>
                    <div className="flex items-center"><Clock className="w-4 h-4 mr-2 text-[#FF4D6D]"/> {selectedDoctor.exp}</div>
                    <div className="flex items-center"><Star className="w-4 h-4 mr-2 text-amber-400 fill-current"/> {selectedDoctor.rating} Rating</div>
                    <div className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-[#FF4D6D]"/> {selectedDoctor.area}</div>
                    <div className="flex items-center"><MessageCircle className="w-4 h-4 mr-2 text-[#FF4D6D]"/> {selectedDoctor.langs}</div>
                  </div>
                  
                  <div className="mt-4 inline-block bg-[#FFF5F7] text-[#FF2D55] px-4 py-2 rounded-lg font-bold border border-[#FBCFE8]">
                    Consultation Fee: {selectedDoctor.fee}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                <Link href={getWaLink(`Hi, I want to book with ${selectedDoctor.name}`)} target="_blank" rel="noopener noreferrer" className="col-span-1 sm:col-span-2 flex items-center justify-center py-3 bg-gradient-to-r from-[#FF2D55] to-[#FF7A59] text-white font-bold rounded-xl transition-all hover:opacity-90">
                  <MessageCircle className="w-5 h-5 mr-2" /> Book on WhatsApp
                </Link>
                <Link href={`tel:${whatsappNumber}`} className="flex items-center justify-center py-3 bg-white hover:bg-[#F9FAFB] text-[#111827] font-bold rounded-xl transition-colors border border-[#E5E7EB]">
                  <Phone className="w-4 h-4 mr-2" /> Call Clinic
                </Link>
              </div>

              {/* About Doctor */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-[#111827] mb-3">About Doctor</h3>
                <p className="text-[#6B7280] leading-relaxed">{selectedDoctor.about}</p>
              </div>

              {/* Services Offered */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-[#111827] mb-3">Services Offered</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedDoctor.services.map((service, i) => (
                    <span key={i} className="px-3 py-1.5 bg-[#F9FAFB] border border-[#F3F4F6] text-[#6B7280] text-sm rounded-lg font-medium">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Next Available Slots */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-[#111827] mb-4">Next Available Slots</h3>
                <div className="space-y-4">
                  {selectedDoctor.slots.map((slotGroup, i) => (
                    <div key={i}>
                      <p className="text-sm font-bold text-[#6B7280] mb-2 uppercase tracking-wide">{slotGroup.day}</p>
                      <div className="flex flex-wrap gap-2">
                        {slotGroup.times.map((time, j) => (
                          <Link 
                            key={j} 
                            href={getWaLink(`Hi, I want to book an appointment with ${selectedDoctor.name} for ${slotGroup.day} at ${time}`)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-white border border-[#E5E7EB] hover:border-[#FF2D55] hover:text-[#FF2D55] text-[#111827] text-sm rounded-xl font-medium transition-colors cursor-pointer"
                          >
                            {time}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinic Details */}
              <div className="mb-8 bg-[#F9FAFB] p-6 rounded-2xl border border-[#F3F4F6]">
                <h3 className="text-lg font-bold text-[#111827] mb-4">Clinic Details</h3>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <p className="font-bold text-[#111827]">SkinCare Mumbai Clinic</p>
                    <p className="text-sm text-[#6B7280] mt-1">{selectedDoctor.area}</p>
                    <p className="text-sm text-[#6B7280] mt-1">Mon–Sat: 10 AM – 8 PM</p>
                  </div>
                  <div>
                    <a href="#contact" onClick={() => setSelectedDoctor(null)} className="inline-flex items-center justify-center px-4 py-2 bg-white border border-[#E5E7EB] text-[#111827] text-sm rounded-lg font-bold hover:bg-[#F3F4F6] transition-colors">
                      <MapPin className="w-4 h-4 mr-2 text-[#FF4D6D]" /> Get Directions
                    </a>
                  </div>
                </div>
              </div>

              {/* Patient Reviews */}
              <div className="mb-10">
                <h3 className="text-lg font-bold text-[#111827] mb-4">Patient Reviews</h3>
                <div className="space-y-4">
                  <div className="bg-[#FFFFFF] border border-[#F3F4F6] p-4 rounded-xl shadow-sm">
                    <div className="flex text-amber-400 mb-2">
                      <Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/>
                    </div>
                    <p className="text-[#6B7280] text-sm italic">"Very smooth consultation. Treatment was excellent."</p>
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#F3F4F6] p-4 rounded-xl shadow-sm">
                    <div className="flex text-amber-400 mb-2">
                      <Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/>
                    </div>
                    <p className="text-[#6B7280] text-sm italic">"Doctor explained the treatment clearly and answered all questions."</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Sticky CTA */}
            <div className="sticky bottom-0 w-full bg-white border-t border-[#F3F4F6] p-4 sm:p-6 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
              <Link href={getWaLink(`Hi, I want to book an appointment with ${selectedDoctor.name}`)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full py-4 bg-gradient-to-r from-[#FF2D55] to-[#FF7A59] text-white font-bold rounded-xl transition-all hover:opacity-90 shadow-lg">
                 Book Appointment on WhatsApp <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
            
          </div>
        </div>
      )}
    </>
  );
}

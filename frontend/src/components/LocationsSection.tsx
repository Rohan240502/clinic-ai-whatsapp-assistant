"use client";

import React, { useState } from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import FadeIn from './FadeIn';

const LOCATIONS = [
  {
    id: "bandra",
    name: "Bandra West",
    address: "101, Horizon Towers, Linking Road\nBandra West, Mumbai 400050",
    parking: "Free Valet Parking Available",
    timings: "Monday - Saturday: 10:00 AM - 8:00 PM\nSunday: Closed",
    contact: "+91 99675 69967",
    mapQuery: "Linking Road Bandra West Mumbai"
  },
  {
    id: "andheri",
    name: "Andheri West",
    address: "45, Infinity Mall Road, Lokhandwala Complex\nAndheri West, Mumbai 400053",
    parking: "Mall Parking Available",
    timings: "Monday - Sunday: 11:00 AM - 9:00 PM",
    contact: "+91 99675 69967",
    mapQuery: "Lokhandwala Complex Andheri West Mumbai"
  },
  {
    id: "dadar",
    name: "Dadar East",
    address: "12, Shivaji Park Road\nDadar East, Mumbai 400014",
    parking: "Street Parking Available",
    timings: "Monday - Saturday: 9:00 AM - 7:00 PM\nSunday: Closed",
    contact: "+91 99675 69967",
    mapQuery: "Shivaji Park Dadar Mumbai"
  }
];

export default function LocationsSection() {
  const [activeTab, setActiveTab] = useState(LOCATIONS[0].id);
  const activeLocation = LOCATIONS.find(loc => loc.id === activeTab) || LOCATIONS[0];

  return (
    <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#FDF2F8] rounded-[3rem] my-12 border border-[#F3F4F6]">
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <h2 className="text-3xl font-bold text-[#111827] mb-6 md:mb-0">Visit Our Clinics</h2>
          <div className="flex space-x-1 sm:space-x-2 bg-white p-1.5 rounded-full border border-[#F3F4F6] shadow-sm overflow-x-auto max-w-full">
            {LOCATIONS.map(loc => (
              <button
                key={loc.id}
                onClick={() => setActiveTab(loc.id)}
                className={`whitespace-nowrap px-4 sm:px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-200 ${
                  activeTab === loc.id 
                    ? "bg-[#FF2D55] text-white shadow-md" 
                    : "bg-transparent text-[#6B7280] hover:bg-[#FFF5F7] hover:text-[#FF2D55]"
                }`}
              >
                {loc.name}
              </button>
            ))}
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <FadeIn direction="left" key={`info-${activeLocation.id}`}>
          <div className="space-y-4">
            <div className="flex bg-[#FFFFFF] p-6 rounded-2xl border border-[#F3F4F6] transition-all hover:border-[#FFCCD5]">
              <MapPin className="w-6 h-6 text-[#FF4D6D] mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg mb-1 text-[#111827]">Address</h4>
                <p className="text-[#6B7280] leading-relaxed whitespace-pre-line">{activeLocation.address}</p>
                <p className="text-sm font-bold text-[#FF2D55] mt-2">{activeLocation.parking}</p>
              </div>
            </div>
            <div className="flex bg-[#FFFFFF] p-6 rounded-2xl border border-[#F3F4F6] transition-all hover:border-[#FFCCD5]">
              <Clock className="w-6 h-6 text-[#FF4D6D] mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg mb-1 text-[#111827]">Clinic Timings</h4>
                <p className="text-[#6B7280] whitespace-pre-line">{activeLocation.timings}</p>
              </div>
            </div>
            <div className="flex bg-[#FFFFFF] p-6 rounded-2xl border border-[#F3F4F6] transition-all hover:border-[#FFCCD5]">
              <Phone className="w-6 h-6 text-[#FF4D6D] mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg mb-1 text-[#111827]">Contact</h4>
                <p className="text-[#6B7280] font-medium">{activeLocation.contact}</p>
              </div>
            </div>
          </div>
        </FadeIn>
        
        <FadeIn direction="right" delay={200} key={`map-${activeLocation.id}`}>
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#F3F4F6] min-h-[300px] h-full shadow-inner overflow-hidden relative">
            <iframe 
              src={`https://maps.google.com/maps?q=${encodeURIComponent(activeLocation.mapQuery)}&t=&z=15&ie=UTF8&iwloc=B&output=embed`}
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '350px' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title={`${activeLocation.name} Clinic Location`}
            ></iframe>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
